import { ipcMain } from 'electron'
import electronUpdater from 'electron-updater'

const { autoUpdater } = electronUpdater

export function registerUpdaterHandlers(mainWindow) {
  autoUpdater.autoDownload = false

  autoUpdater.on('update-available', (info) => {
    mainWindow?.webContents.send('update-available', info)
  })

  autoUpdater.on('update-downloaded', (info) => {
    mainWindow?.webContents.send('update-downloaded', info)
  })

  autoUpdater.on('error', (error) => {
    mainWindow?.webContents.send('update-error', { message: error?.message })
  })

  ipcMain.handle('updater:check', () => autoUpdater.checkForUpdates())
  ipcMain.handle('updater:install', () => {
    autoUpdater.downloadUpdate().then(() => autoUpdater.quitAndInstall())
  })

  autoUpdater.checkForUpdates().catch(() => {})
}
