const { app, BrowserWindow, ipcMain, screen, Tray, Menu, nativeImage } = require('electron');
const path = require('path');

let win = null;
let tray = null;

// Prevent multiple instances
if (!app.requestSingleInstanceLock()) {
  app.quit();
}

function positionWindow() {
  if (!win) return;
  const { x, y, width, height } = screen.getPrimaryDisplay().workArea;
  win.setBounds({ x, y, width, height });
}

function createWindow() {
  const { x, y, width, height } = screen.getPrimaryDisplay().workArea;
  win = new BrowserWindow({
    x,
    y,
    width,
    height,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    movable: false,
    hasShadow: false,
    backgroundColor: '#00000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.setAlwaysOnTop(true, 'screen-saver');
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  win.setIgnoreMouseEvents(true, { forward: true });
  win.loadFile(path.join(__dirname, 'index.html'));

  win.on('closed', () => { win = null; });
}

function createTray() {
  const iconPath = path.join(__dirname, 'icon.png');
  const trayIcon = nativeImage.createFromPath(iconPath).resize({ width: 16, height: 16 });
  tray = new Tray(trayIcon);
  tray.setToolTip('Puppy Companion');

  const rebuildMenu = () => {
    const loginSettings = app.getLoginItemSettings();
    const isVisible = win ? win.isVisible() : false;
    const contextMenu = Menu.buildFromTemplate([
      {
        label: isVisible ? 'Hide Puppy' : 'Show Puppy',
        click: () => {
          if (!win) return;
          if (win.isVisible()) win.hide();
          else { win.show(); win.setAlwaysOnTop(true, 'screen-saver'); }
          rebuildMenu();
        }
      },
      {
        label: 'Start with Windows',
        type: 'checkbox',
        checked: !!loginSettings.openAtLogin,
        click: (item) => {
          app.setLoginItemSettings({ openAtLogin: item.checked });
          rebuildMenu();
        }
      },
      { type: 'separator' },
      { label: 'Quit Puppy Companion', click: () => app.quit() }
    ]);
    tray.setContextMenu(contextMenu);
  };

  rebuildMenu();
  tray.on('click', () => {
    if (!win) return;
    if (win.isVisible()) win.hide();
    else { win.show(); win.setAlwaysOnTop(true, 'screen-saver'); }
    rebuildMenu();
  });
}

ipcMain.on('set-ignore-mouse', (_ev, ignore) => {
  if (win && !win.isDestroyed()) {
    win.setIgnoreMouseEvents(!!ignore, { forward: true });
  }
});

app.whenReady().then(() => {
  createWindow();
  createTray();
  screen.on('display-metrics-changed', positionWindow);
});

app.on('window-all-closed', () => {
  app.quit();
});
