const { app, BrowserWindow, Menu, shell, ipcMain } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow;
let backendProcess;

// ── Start Express backend ──────────────────────────────────────────────
function startBackend() {
  const serverPath = path.join(__dirname, '..', 'backend', 'server.js');
  backendProcess = spawn(process.execPath, [serverPath], {
    env: { ...process.env, NODE_ENV: 'production', PORT: '5000' },
    stdio: 'inherit',
  });

  backendProcess.on('error', (err) => {
    console.error('Backend failed to start:', err);
  });

  console.log('✅ Backend started (PID:', backendProcess.pid, ')');
}

// ── Wait for backend to be ready ──────────────────────────────────────
function waitForBackend(url, retries = 20) {
  return new Promise((resolve, reject) => {
    const http = require('http');
    let attempts = 0;

    const check = () => {
      attempts++;
      http.get(url, (res) => {
        if (res.statusCode === 200) resolve();
        else retry();
      }).on('error', () => {
        if (attempts >= retries) reject(new Error('Backend did not start in time'));
        else setTimeout(check, 500);
      });
    };

    const retry = () => setTimeout(check, 500);
    check();
  });
}

// ── Create main window ────────────────────────────────────────────────
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    titleBarStyle: 'hiddenInset',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    icon: path.join(__dirname, 'assets', 'icon.png'),
    show: false,
    backgroundColor: '#0b1c3d',
    title: 'Facto Research — ProfitBook',
  });

  // Load splash while waiting for React dev server / build
  const isDev = process.env.NODE_ENV !== 'production';
  const startURL = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, '..', 'frontend', 'build', 'index.html')}`;

  mainWindow.loadURL(startURL);

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    if (isDev) mainWindow.webContents.openDevTools({ mode: 'detach' });
  });

  mainWindow.on('closed', () => { mainWindow = null; });

  // Open external links in system browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  buildMenu();
}

// ── App menu ──────────────────────────────────────────────────────────
function buildMenu() {
  const template = [
    {
      label: 'ProfitBook',
      submenu: [
        { label: 'About ProfitBook', role: 'about' },
        { type: 'separator' },
        { label: 'Quit', accelerator: 'CmdOrCtrl+Q', role: 'quit' },
      ],
    },
    {
      label: 'View',
      submenu: [
        { label: 'Reload', accelerator: 'CmdOrCtrl+R', role: 'reload' },
        { label: 'Toggle DevTools', accelerator: 'F12', role: 'toggleDevTools' },
        { type: 'separator' },
        { label: 'Actual Size', role: 'resetZoom' },
        { label: 'Zoom In', role: 'zoomIn' },
        { label: 'Zoom Out', role: 'zoomOut' },
        { type: 'separator' },
        { label: 'Toggle Fullscreen', role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Window',
      submenu: [
        { label: 'Minimize', role: 'minimize' },
        { label: 'Close', role: 'close' },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// ── Lifecycle ─────────────────────────────────────────────────────────
app.whenReady().then(async () => {
  const isDev = process.env.NODE_ENV !== 'production';

  if (!isDev) {
    startBackend();
    try {
      await waitForBackend('http://localhost:5000/api/health');
    } catch (e) {
      console.error('Backend health check failed:', e.message);
    }
  }

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (backendProcess) backendProcess.kill();
  if (process.platform !== 'darwin') app.quit();
});

app.on('before-quit', () => {
  if (backendProcess) backendProcess.kill();
});

// ── IPC handlers ──────────────────────────────────────────────────────
ipcMain.handle('app-version', () => app.getVersion());
ipcMain.handle('open-external', (_, url) => shell.openExternal(url));
