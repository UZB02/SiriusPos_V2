const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  print: (payload) => ipcRenderer.invoke('printer:print', payload),
  printRaw: (payload) => ipcRenderer.invoke('printer:printRaw', payload),
  testTspl: (payload) => ipcRenderer.invoke('printer:testTspl', payload),
  listPrinters: () => ipcRenderer.invoke('printer:list'),
  onUpdateAvailable: (callback) => ipcRenderer.on('update-available', (_event, info) => callback(info)),
  onUpdateDownloaded: (callback) => ipcRenderer.on('update-downloaded', (_event, info) => callback(info)),
  checkForUpdates: () => ipcRenderer.invoke('updater:check'),
  installUpdate: () => ipcRenderer.invoke('updater:install'),
})
