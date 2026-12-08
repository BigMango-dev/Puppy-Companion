const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopApi', {
  setIgnoreMouse: (ignore) => ipcRenderer.send('set-ignore-mouse', !!ignore)
});
