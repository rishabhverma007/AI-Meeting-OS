"""
OCR & Screen Understanding Pipeline.

Extracts visible text from:
- Screenshots / screen captures
- PDF documents
- PowerPoint slides
- Excel spreadsheets
- VS Code / browser windows
- Images

Uses PaddleOCR with OpenCV preprocessing.
"""

from typing import Optional
from pathlib import Path
import tempfile
from loguru import logger


class OCRProcessor:
    """Extract text from images, documents, and screen captures."""

    def __init__(self):
        self._ocr = None
        self._initialized = False

    async def initialize(self):
        """Lazy-load PaddleOCR."""
        if self._initialized:
            return
        try:
            from paddleocr import PaddleOCR
            self._ocr = PaddleOCR(use_angle_cls=True, lang='en', show_log=False)
            self._initialized = True
            logger.info("PaddleOCR initialized")
        except Exception as e:
            logger.warning(f"PaddleOCR not available: {e}. Using Tesseract fallback.")
            self._initialized = False

    async def extract_from_image(self, image_path: str) -> str:
        """Extract text from an image file."""
        await self.initialize()

        if self._ocr:
            result = self._ocr.ocr(image_path, cls=True)
            text_parts = []
            for line_group in result:
                if line_group:
                    for line in line_group:
                        text_parts.append(line[1][0])
            return "\n".join(text_parts)

        # Fallback to pytesseract
        try:
            import pytesseract
            from PIL import Image
            text = pytesseract.image_to_string(Image.open(image_path))
            return text
        except Exception as e:
            logger.error(f"OCR extraction failed: {e}")
            return ""

    async def extract_from_screen(self, screenshot: bytes) -> str:
        """Extract text from a screen capture (bytes)."""
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as f:
            f.write(screenshot)
            tmp_path = f.name

        try:
            text = await self.extract_from_image(tmp_path)
            return text
        finally:
            Path(tmp_path).unlink(missing_ok=True)

    async def extract_from_pdf(self, pdf_path: str) -> str:
        """Extract text from a PDF document."""
        import fitz  # PyMuPDF
        doc = fitz.open(pdf_path)
        text_parts = []
        for page in doc:
            text_parts.append(page.get_text())

            # Also OCR images on the page
            images = page.get_images()
            for img_idx, img in enumerate(images):
                xref = img[0]
                base_image = doc.extract_image(xref)
                image_bytes = base_image["image"]
                with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as f:
                    f.write(image_bytes)
                    tmp_path = f.name
                try:
                    img_text = await self.extract_from_image(tmp_path)
                    if img_text.strip():
                        text_parts.append(f"[Image {img_idx + 1}]: {img_text}")
                finally:
                    Path(tmp_path).unlink(missing_ok=True)

        doc.close()
        return "\n".join(text_parts)

    async def extract_from_pptx(self, pptx_path: str) -> str:
        """Extract text from PowerPoint slides."""
        from pptx import Presentation
        prs = Presentation(pptx_path)
        text_parts = []
        for i, slide in enumerate(prs.slides, 1):
            text_parts.append(f"--- Slide {i} ---")
            for shape in slide.shapes:
                if hasattr(shape, "text") and shape.text.strip():
                    text_parts.append(shape.text)
                if shape.shape_type == 13:  # Picture
                    # Extract text from image using OCR
                    image = shape.image
                    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as f:
                        f.write(image.blob)
                        tmp_path = f.name
                    try:
                        img_text = await self.extract_from_image(tmp_path)
                        if img_text.strip():
                            text_parts.append(f"[Slide {i} image]: {img_text}")
                    finally:
                        Path(tmp_path).unlink(missing_ok=True)
        return "\n".join(text_parts)

    async def extract_from_docx(self, docx_path: str) -> str:
        """Extract text from a Word document."""
        from docx import Document
        doc = Document(docx_path)
        return "\n".join(p.text for p in doc.paragraphs if p.text.strip())

    async def extract_from_xlsx(self, xlsx_path: str) -> str:
        """Extract text from an Excel spreadsheet."""
        import openpyxl
        wb = openpyxl.load_workbook(xlsx_path, read_only=True, data_only=True)
        text_parts = []
        for sheet_name in wb.sheetnames:
            ws = wb[sheet_name]
            text_parts.append(f"--- Sheet: {sheet_name} ---")
            for row in ws.iter_rows(values_only=True):
                row_text = " | ".join(str(cell) for cell in row if cell is not None)
                if row_text.strip():
                    text_parts.append(row_text)
        wb.close()
        return "\n".join(text_parts)


# Global OCR processor
ocr_processor = OCRProcessor()
