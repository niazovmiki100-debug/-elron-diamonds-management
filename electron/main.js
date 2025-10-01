
import { app, BrowserWindow, Menu, ipcMain, shell } from 'electron'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { autoUpdater } from 'electron-updater'

const __dirname = dirname(fileURLToPath(import.meta.url))

class AppUpdater {
  constructor() {
    autoUpdater.checkForUpdatesAndNotify()
  }
}

let mainWindow

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: join(__dirname, 'preload.js')
    },
    icon: join(__dirname, 'assets', 'icon.png'),
    title: 'יהלומי אלרון - מערכת ניהול',
    titleBarStyle: 'default',
    show: false
  })

  // Load the app
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:3000')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(join(__dirname, '../frontend/dist/index.html'))
  }

  // Show window when ready to prevent visual flash
  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })

  // Handle external links
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  // Create application menu
  const template = [
    {
      label: 'קובץ',
      submenu: [
        {
          label: 'יציאה',
          accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
          click: () => app.quit()
        }
      ]
    },
    {
      label: 'תצוגה',
      submenu: [
        { role: 'reload', label: 'רענן' },
        { role: 'forceReload', label: 'רענן בכוח' },
        { role: 'toggleDevTools', label: 'כלים למפתחים' },
        { type: 'separator' },
        { role: 'resetZoom', label: 'גודל רגיל' },
        { role: 'zoomIn', label: 'הגדל' },
        { role: 'zoomOut', label: 'הקטן' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: 'מסך מלא' }
      ]
    },
    {
      label: 'חלון',
      submenu: [
        { role: 'minimize', label: 'מזער' },
        { role: 'close', label: 'סגור' }
      ]
    },
    {
      label: 'עזרה',
      submenu: [
        {
          label: 'תיעוד',
          click: async () => {
            await shell.openExternal('https://docs.elrondiamonds.com')
          }
        },
        {
          label: 'אודות',
          click: () => {
            shell.openExternal('https://elrondiamonds.com')
          }
        }
      ]
    }
  ]

  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}

// App event handlers
app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })

  // Initialize auto updater
  if (process.env.NODE_ENV === 'production') {
    new AppUpdater()
  }
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

// IPC handlers
ipcMain.handle('get-app-version', () => {
  return app.getVersion()
})

ipcMain.handle('restart-app', () => {
  app.relaunch()
  app.exit()
})