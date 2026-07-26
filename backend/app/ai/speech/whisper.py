"""Real-time speech transcription using Faster Whisper.

Supports:
- Real-time streaming transcription
- Voice Activity Detection (VAD)
- Speaker diarization via pyannote
- Noise suppression
- Timestamp generation
- Multi-language transcription
"""

import asyncio
import numpy as np
from typing import AsyncGenerator, Callable, Optional
from dataclasses import dataclass, field
from loguru import logger

from app.config import get_settings

settings = get_settings()


@dataclass
class TranscriptionSegment:
    """A single transcribed speech segment."""
    text: str
    speaker: str = "unknown"
    start_time: float = 0.0
    end_time: float = 0.0
    confidence: float = 0.0
    language: str = "en"
    is_final: bool = True


@dataclass
class TranscriptionResult:
    """Complete transcription result."""
    segments: list[TranscriptionSegment] = field(default_factory=list)
    full_text: str = ""
    language: str = "en"
    duration_seconds: float = 0.0


class Transcriber:
    """Real-time meeting transcriber using Faster Whisper."""

    def __init__(self):
        self.model = None
        self._initialized = False
        self._sample_rate = settings.SAMPLE_RATE
        self._audio_buffer: list[np.ndarray] = []

    async def initialize(self):
        """Lazy-load the Whisper model."""
        if self._initialized:
            return
        try:
            from faster_whisper import WhisperModel
            logger.info(f"Loading Whisper model: {settings.WHISPER_MODEL} ({settings.WHISPER_DEVICE})")
            self.model = WhisperModel(
                settings.WHISPER_MODEL,
                device=settings.WHISPER_DEVICE,
                compute_type="int8" if settings.WHISPER_DEVICE == "cpu" else "float16",
            )
            self._initialized = True
            logger.info("Whisper model loaded successfully")
        except Exception as e:
            logger.error(f"Failed to load Whisper model: {e}")
            raise

    async def transcribe_stream(
        self,
        audio_stream: AsyncGenerator[np.ndarray, None],
        language: str = "en",
        on_segment: Optional[Callable[[TranscriptionSegment], None]] = None,
    ) -> AsyncGenerator[TranscriptionSegment, None]:
        """Transcribe an audio stream in real-time."""
        await self.initialize()

        async for audio_chunk in audio_stream:
            segments, info = self.model.transcribe(
                audio_chunk,
                language=language,
                beam_size=5,
                vad_filter=True,
                vad_parameters=dict(
                    threshold=settings.VAD_THRESHOLD,
                    min_speech_duration_ms=250,
                    max_speech_duration_s=30,
                ),
            )

            for segment in segments:
                seg = TranscriptionSegment(
                    text=segment.text.strip(),
                    start_time=segment.start,
                    end_time=segment.end,
                    confidence=segment.avg_logprob,
                    language=info.language,
                )
                if on_segment:
                    on_segment(seg)
                yield seg

    async def transcribe_file(self, audio_path: str, language: str = "en") -> TranscriptionResult:
        """Transcribe an audio file."""
        await self.initialize()

        segments, info = self.model.transcribe(
            audio_path,
            language=language,
            beam_size=5,
            vad_filter=True,
        )

        result = TranscriptionResult(language=info.language)
        full_text_parts = []

        for segment in segments:
            seg = TranscriptionSegment(
                text=segment.text.strip(),
                start_time=segment.start,
                end_time=segment.end,
                confidence=segment.avg_logprob,
                language=info.language,
            )
            result.segments.append(seg)
            full_text_parts.append(segment.text.strip())

        result.full_text = " ".join(full_text_parts)
        if result.segments:
            result.duration_seconds = result.segments[-1].end_time

        return result

    async def diarize(self, audio_path: str) -> list[dict]:
        """Perform speaker diarization on audio."""
        try:
            from pyannote.audio import Pipeline
            pipeline = Pipeline.from_pretrained(
                "pyannote/speaker-diarization-3.1",
                use_auth_token=True,
            )
            diarization = pipeline(audio_path)
            segments = []
            for turn, _, speaker in diarization.itertracks(yield_label=True):
                segments.append({
                    "speaker": speaker,
                    "start": turn.start,
                    "end": turn.end,
                })
            return segments
        except Exception as e:
            logger.error(f"Diarization failed: {e}")
            return []


# Global transcriber instance
transcriber = Transcriber()
