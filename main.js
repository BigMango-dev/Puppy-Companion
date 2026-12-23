const { app, BrowserWindow, ipcMain, screen, Tray, Menu, nativeImage, globalShortcut } = require('electron');
const fs = require('fs');
const path = require('path');

const isMac = process.platform === 'darwin';
const isWin = process.platform === 'win32';

if (isWin) {
  app.setAppUserModelId('com.puppycompanion.desktop');
}

let win = null;
let tray = null;
// macOS "Displays have separate Spaces" clips single windows spanning monitors, so default to primary display on macOS
let spanAllMonitors = !isMac;
let activeShortcut = isMac ? 'Alt+Shift+P' : 'Alt+Space';
let rebuildTrayMenu = null;
let settleTimer = null;

// Prevent multiple instances
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win && !win.isDestroyed()) {
      positionWindow();
      win.showInactive();
      win.setAlwaysOnTop(true, 'screen-saver');
      if (win.webContents && !win.webContents.isDestroyed()) {
        win.webContents.send('set-animals-visible', true);
      }
    }
  });
}

function getPrefsFile() {
  return path.join(app.getPath('userData'), 'desktop-prefs.json');
}

function loadDesktopPrefs() {
  try {
    const raw = fs.readFileSync(getPrefsFile(), 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return { autoStart: parsed.autoStart !== false };
    }
  } catch (_e) {}
  // Default auto-start ON so Puppy Companion opens and shows automatically with the PC
  return { autoStart: true };
}

function saveDesktopPrefs(prefs) {
  try {
    fs.mkdirSync(app.getPath('userData'), { recursive: true });
    fs.writeFileSync(getPrefsFile(), JSON.stringify(prefs, null, 2), 'utf8');
  } catch (_e) {}
}

function getLoginExecPath() {
  // For electron-builder portable .exe, process.execPath points to a temporary unpacked folder in %TEMP%.
  // Always register the real portable .exe path so updating or moving the file keeps Windows Startup synced.
  if (isWin && process.env.PORTABLE_EXECUTABLE_FILE) {
    return process.env.PORTABLE_EXECUTABLE_FILE;
  }
  return app.getPath('exe');
}

function applyAutoStart(enabled) {
  const prefs = loadDesktopPrefs();
  prefs.autoStart = !!enabled;
  saveDesktopPrefs(prefs);

  // Skip registering node_modules/electron.exe when testing via `npm start`
  if (!app.isPackaged) return;

  const targetPath = getLoginExecPath();
  try {
    if (enabled) {
      if (isMac) {
        app.setLoginItemSettings({ openAtLogin: true, openAsHidden: false });
      } else {
        // Remove any stale temp-folder entry first, then register the real portable .exe path
        if (targetPath !== process.execPath) {
          app.setLoginItemSettings({ openAtLogin: false, path: process.execPath });
        }
        app.setLoginItemSettings({ openAtLogin: true, enabled: true, path: targetPath });
      }
    } else {
      if (isMac) {
        app.setLoginItemSettings({ openAtLogin: false });
      } else {
        app.setLoginItemSettings({ openAtLogin: false, path: targetPath });
        if (targetPath !== process.execPath) {
          app.setLoginItemSettings({ openAtLogin: false, path: process.execPath });
        }
        app.setLoginItemSettings({ openAtLogin: false });
      }
    }
  } catch (_e) {}
}

function syncAutoStartOnBoot() {
  const prefs = loadDesktopPrefs();
  if (prefs.autoStart) {
    applyAutoStart(true);
  }
}

function toPhysRect(targetWin, dipRect) {
  try {
    if (typeof screen.dipToScreenRect === 'function') {
      const r = screen.dipToScreenRect(targetWin || null, {
        x: Math.round(dipRect.x),
        y: Math.round(dipRect.y),
        width: Math.round(dipRect.width),
        height: Math.round(dipRect.height)
      });
      return {
        x: Math.round(r.x),
        y: Math.round(r.y),
        width: Math.max(1, Math.round(r.width)),
        height: Math.max(1, Math.round(r.height))
      };
    }
  } catch (_e) {}
  return {
    x: Math.round(dipRect.x),
    y: Math.round(dipRect.y),
    width: Math.max(1, Math.round(dipRect.width)),
    height: Math.max(1, Math.round(dipRect.height))
  };
}

function toDipRect(targetWin, physRect) {
  try {
    if (typeof screen.screenToDipRect === 'function') {
      const r = screen.screenToDipRect(targetWin || null, {
        x: Math.round(physRect.x),
        y: Math.round(physRect.y),
        width: Math.round(physRect.width),
        height: Math.round(physRect.height)
      });
      return {
        x: Math.round(r.x),
        y: Math.round(r.y),
        width: Math.max(1, Math.round(r.width)),
        height: Math.max(1, Math.round(r.height))
      };
    }
  } catch (_e) {}
  return {
    x: Math.round(physRect.x),
    y: Math.round(physRect.y),
    width: Math.max(1, Math.round(physRect.width)),
    height: Math.max(1, Math.round(physRect.height))
  };
}

function getPhysicalDisplayInfo() {
  const all = screen.getAllDisplays();
  const primary = screen.getPrimaryDisplay();
  const list = (!spanAllMonitors || all.length <= 1) ? [primary] : all;

  const physDisplays = list.map((d) => {
    const pr = toPhysRect(null, d.workArea);
    return {
      x: pr.x,
      y: pr.y,
      width: pr.width,
      height: pr.height,
      scaleFactor: d.scaleFactor || 1,
      primary: d.id === primary.id
    };
  });

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const pd of physDisplays) {
    if (pd.x < minX) minX = pd.x;
    if (pd.y < minY) minY = pd.y;
    if (pd.x + pd.width > maxX) maxX = pd.x + pd.width;
    if (pd.y + pd.height > maxY) maxY = pd.y + pd.height;
  }

  const physUnion = {
    x: Math.round(minX),
    y: Math.round(minY),
    width: Math.max(1, Math.round(maxX - minX)),
    height: Math.max(1, Math.round(maxY - minY))
  };

  return { physUnion, physDisplays };
}

function buildLayoutPayload() {
  const { physUnion, physDisplays } = getPhysicalDisplayInfo();
  let winPhys = physUnion;
  if (win && !win.isDestroyed()) {
    winPhys = toPhysRect(win, win.getBounds());
  }
  return { winPhys, displays: physDisplays };
}

function sendDisplayLayout() {
  if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
    win.webContents.send('display-layout', buildLayoutPayload());
  }
}

function positionWindow() {
  if (!win || win.isDestroyed()) return;
  const { physUnion } = getPhysicalDisplayInfo();
  const dipTarget = toDipRect(win, physUnion);
  win.setBounds(dipTarget);

  if (settleTimer) clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    if (!win || win.isDestroyed()) return;
    // Second pass corrects Windows mixed-DPI WM_DPICHANGED shifts after moving across monitors
    const latest = getPhysicalDisplayInfo().physUnion;
    const actualPhys = toPhysRect(win, win.getBounds());
    const diff =
      Math.abs(actualPhys.x - latest.x) +
      Math.abs(actualPhys.y - latest.y) +
      Math.abs(actualPhys.width - latest.width) +
      Math.abs(actualPhys.height - latest.height);
    if (diff > 4) {
      win.setBounds(toDipRect(win, latest));
    }
    sendDisplayLayout();
    setTimeout(sendDisplayLayout, 120);
  }, 90);

  sendDisplayLayout();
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

function formatShortcutLabel(accel) {
  if (isMac) {
    return accel.replace('Alt', 'Option').replace('Control', 'Ctrl');
  }
  return accel.replace('Control', 'Ctrl');
}

function registerToggleShortcut(preferred) {
  globalShortcut.unregisterAll();
  const defaults = isMac
    ? ['Alt+Shift+P', 'Control+Space', 'Alt+Space']
    : ['Alt+Space', 'Control+Space', 'Alt+Shift+P'];
  const candidates = preferred ? [preferred, ...defaults] : defaults;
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
  const { physUnion } = getPhysicalDisplayInfo();
  const initDip = toDipRect(null, physUnion);
  win = new BrowserWindow({
    x: initDip.x,
    y: initDip.y,
    width: initDip.width,
    height: initDip.height,
    minWidth: 1,
    minHeight: 1,
    show: false,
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

  win.once('ready-to-show', () => {
    positionWindow();
    win.showInactive();
    win.setAlwaysOnTop(true, 'screen-saver');
    if (rebuildTrayMenu) rebuildTrayMenu();
  });
  win.on('resize', sendDisplayLayout);
  win.on('move', sendDisplayLayout);
  win.webContents.on('did-finish-load', () => {
    positionWindow();
    if (win && !win.isDestroyed() && !win.isVisible()) {
      win.showInactive();
      win.setAlwaysOnTop(true, 'screen-saver');
    }
    setTimeout(() => {
      positionWindow();
      // Always unhide pets on fresh app/PC startup so they show immediately
      if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
        win.webContents.send('set-animals-visible', true);
      }
    }, 350);
  });

  win.on('closed', () => { win = null; });
}

function createTray() {
  const iconPath = path.join(__dirname, 'icon.png');
  const iconSize = isMac ? 18 : 16;
  const trayIcon = nativeImage.createFromPath(iconPath).resize({ width: iconSize, height: iconSize });
  tray = new Tray(trayIcon);
  tray.setToolTip('Puppy Companion');

  rebuildTrayMenu = () => {
    const loginPath = getLoginExecPath();
    const loginSettings = isMac
      ? app.getLoginItemSettings()
      : app.getLoginItemSettings({ path: loginPath });
    const autoStartChecked = app.isPackaged ? !!loginSettings.openAtLogin : loadDesktopPrefs().autoStart;
    const isVisible = win && !win.isDestroyed() ? win.isVisible() : false;
    const contextMenu = Menu.buildFromTemplate([
      {
        label: (isVisible ? 'Hide Companion' : 'Show Companion') + ' (' + formatShortcutLabel(activeShortcut) + ')',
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
        label: 'Reset Window Position',
        click: () => positionWindow()
      },
      {
        label: 'Hide/Show Shortcut',
        submenu: [
          {
            label: isMac ? 'Option + Space' : 'Alt + Space',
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
            label: isMac ? 'Option + Shift + P' : 'Alt + Shift + P',
            type: 'radio',
            checked: activeShortcut === 'Alt+Shift+P',
            click: () => registerToggleShortcut('Alt+Shift+P')
          }
        ]
      },
      {
        label: isMac ? 'Start at Login' : 'Start with Windows',
        type: 'checkbox',
        checked: autoStartChecked,
        click: (item) => {
          applyAutoStart(item.checked);
          rebuildTrayMenu();
        }
      },
      { type: 'separator' },
      { label: 'Quit Puppy Companion', click: () => app.quit() }
    ]);
    tray.setContextMenu(contextMenu);
  };

  rebuildTrayMenu();
  // On macOS, clicking a menu bar icon opens the menu automatically
  if (!isMac) {
    tray.on('click', toggleWindowVisibility);
  }
}

ipcMain.on('set-ignore-mouse', (_ev, ignore) => {
  if (win && !win.isDestroyed()) {
    win.setIgnoreMouseEvents(!!ignore, { forward: true });
  }
});

ipcMain.handle('get-display-layout', () => {
  return buildLayoutPayload();
});

app.whenReady().then(() => {
  if (isMac && app.dock) {
    app.dock.hide();
  }
  syncAutoStartOnBoot();
  createWindow();
  createTray();
  registerToggleShortcut(activeShortcut);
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
