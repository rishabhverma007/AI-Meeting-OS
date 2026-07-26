const { contextBridge, ipcRenderer } = require("electron");

// Expose protected methods for renderer process
contextBridge.exposeInMainWorld("electronAPI", {
  // Platform info
  platform: process.platform,

  // Window controls
  minimize: () => ipcRenderer.send("window-minimize"),
  maximize: () => ipcRenderer.send("window-maximize"),
  close: () => ipcRenderer.send("window-close"),

  // File dialogs
  openFile: () => ipcRenderer.invoke("dialog-open-file"),
  saveFile: (options) => ipcRenderer.invoke("dialog-save-file", options),

  // Notifications
  showNotification: (title, body) => {
    new Notification(title, { body });
  },

  // App version
  appVersion: process.env.npm_package_version || "0.1.0",
});
