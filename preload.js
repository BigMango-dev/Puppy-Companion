const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopApi', {
  setIgnoreMouse: (ignore) => ipcRenderer.send('set-ignore-mouse', !!ignore),
  getDisplayLayout: () => ipcRenderer.invoke('get-display-layout'),
  onDisplayLayout: (cb) => ipcRenderer.on('display-layout', (_ev, displays) => cb(displays)),
  onSetAnimalsVisible: (cb) => ipcRenderer.on('set-animals-visible', (_ev, vis) => cb(!!vis)),
  onToggleAnimals: (cb) => ipcRenderer.on('toggle-animals', () => cb())
});
