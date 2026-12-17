const { app, BrowserWindow, ipcMain, screen, Tray, Menu, nativeImage, globalShortcut } = require('electron');
const path = require('path');

let win = null;
let tray = null;
let spanAllMonitors = true;
let activeShortcut = 'Alt+Space';
let rebuildTrayMenu = null;

// Prevent multiple instances
if (!app.requestSingleInstanceLock()) {
  app.quit();
}

function getTargetBounds() {
  const displays = screen.getAllDisplays();
  const primary = screen.getPrimaryDisplay();

  if (!spanAllMonitors || displays.length <= 1) {
    const wa = primary.workArea;
    return {
      union: { x: wa.x, y: wa.y, width: wa.width, height: wa.height },
      displays: [{ x: 0, y: 0, width: wa.width, height: wa.height, bottomGap: 0, primary: true }]
    };
  }

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const d of displays) {
    const wa = d.workArea;
    if (wa.x < minX) minX = wa.x;
    if (wa.y < minY) minY = wa.y;
    if (wa.x + wa.width > maxX) maxX = wa.x + wa.width;
    if (wa.y + wa.height > maxY) maxY = wa.y + wa.height;
  }

  const union = {
    x: Math.round(minX),
    y: Math.round(minY),
    width: Math.round(maxX - minX),
    height: Math.round(maxY - minY)
  };

  const relDisplays = displays.map((d) => {
    const wa = d.workArea;
    return {
      x: Math.round(wa.x - minX),
      y: Math.round(wa.y - minY),
      width: Math.round(wa.width),
      height: Math.round(wa.height),
      bottomGap: Math.max(0, Math.round(maxY - (wa.y + wa.height))),
      primary: d.id === primary.id
    };
  });

  return { union, displays: relDisplays };
}

function sendDisplayLayout(displays) {
  if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
    win.webContents.send('display-layout', displays);
  }
}

function positionWindow() {
  if (!win || win.isDestroyed()) return;
  const info = getTargetBounds();
  // Temporarily allow resizing so Windows DWM lets the frameless overlay span all extended monitors
  win.setResizable(true);
  win.setBounds(info.union);
  win.setResizable(false);
  sendDisplayLayout(info.displays);
}

function toggleWindowVisibility() {
  if (!win || win.isDestroyed()) return;
  if (win.isVisible()) {
    win.hide();
  } else {
    positionWindow();
    win.showInactive();
    win.setAlwaysOnTop(true, 'screen-saver');
    if (win.webContents && !win.webContents.isDestroyed()) {
      win.webContents.send('set-animals-visible', true);
    }
  }
  if (rebuildTrayMenu) rebuildTrayMenu();
}

function registerToggleShortcut(preferred) {
  globalShortcut.unregisterAll();
  const candidates = preferred
    ? [preferred, 'Alt+Space', 'Control+Space', 'Alt+Shift+P']
    : ['Alt+Space', 'Control+Space', 'Alt+Shift+P'];
  const tried = new Set();
  for (const accel of candidates) {
    if (tried.has(accel)) continue;
    tried.add(accel);
    try {
      if (globalShortcut.register(accel, toggleWindowVisibility)) {
        activeShortcut = accel;
        if (rebuildTrayMenu) rebuildTrayMenu();
        return true;
      }
    } catch (_e) {}
  }
  activeShortcut = 'None';
  if (rebuildTrayMenu) rebuildTrayMenu();
  return false;
}

function createWindow() {
  const info = getTargetBounds();
  win = new BrowserWindow({
    x: info.union.x,
    y: info.union.y,
    width: info.union.width,
    height: info.union.height,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: true,
    movable: false,
    hasShadow: false,
    enableLargerThanScreen: true,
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

  win.once('ready-to-show', positionWindow);
  win.webContents.on('did-finish-load', () => {
    positionWindow();
    setTimeout(positionWindow, 250);
  });

  win.on('closed', () => { win = null; });
}

function createTray() {
  const iconPath = path.join(__dirname, 'icon.png');
  const trayIcon = nativeImage.createFromPath(iconPath).resize({ width: 16, height: 16 });
  tray = new Tray(trayIcon);
  tray.setToolTip('Puppy Companion');

  rebuildTrayMenu = () => {
    const loginSettings = app.getLoginItemSettings();
    const isVisible = win && !win.isDestroyed() ? win.isVisible() : false;
    const contextMenu = Menu.buildFromTemplate([
      {
        label: (isVisible ? 'Hide Companion' : 'Show Companion') + ' (' + activeShortcut.replace('Control', 'Ctrl') + ')',
        click: toggleWindowVisibility
      },
      {
        label: 'Span Extended Monitors',
        type: 'checkbox',
        checked: spanAllMonitors,
        click: (item) => {
          spanAllMonitors = item.checked;
          positionWindow();
          rebuildTrayMenu();
        }
      },
      {
        label: 'Hide/Show Shortcut',
        submenu: [
          {
            label: 'Alt + Space',
            type: 'radio',
            checked: activeShortcut === 'Alt+Space',
            click: () => registerToggleShortcut('Alt+Space')
          },
          {
            label: 'Ctrl + Space',
            type: 'radio',
            checked: activeShortcut === 'Control+Space',
            click: () => registerToggleShortcut('Control+Space')
          },
          {
            label: 'Alt + Shift + P',
            type: 'radio',
            checked: activeShortcut === 'Alt+Shift+P',
            click: () => registerToggleShortcut('Alt+Shift+P')
          }
        ]
      },
      {
        label: 'Start with Windows',
        type: 'checkbox',
        checked: !!loginSettings.openAtLogin,
        click: (item) => {
          app.setLoginItemSettings({ openAtLogin: item.checked });
          rebuildTrayMenu();
        }
      },
      { type: 'separator' },
      { label: 'Quit Puppy Companion', click: () => app.quit() }
    ]);
    tray.setContextMenu(contextMenu);
  };

  rebuildTrayMenu();
  tray.on('click', toggleWindowVisibility);
}

ipcMain.on('set-ignore-mouse', (_ev, ignore) => {
  if (win && !win.isDestroyed()) {
    win.setIgnoreMouseEvents(!!ignore, { forward: true });
  }
});

ipcMain.handle('get-display-layout', () => {
  return getTargetBounds().displays;
});

app.whenReady().then(() => {
  createWindow();
  createTray();
  registerToggleShortcut('Alt+Space');
  screen.on('display-added', positionWindow);
  screen.on('display-removed', positionWindow);
  screen.on('display-metrics-changed', positionWindow);
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  app.quit();
});
