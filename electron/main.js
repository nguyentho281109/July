const { app, BrowserWindow, shell } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Cổng cố định để dữ liệu localStorage và Redirect URI Discord không đổi
const PORT = 4173;
const HOME = `http://localhost:${PORT}/`;
let win;

function createWindow() {
  win = new BrowserWindow({ title: 'July', width: 1280, height: 800, autoHideMenuBar: true, backgroundColor: '#000', webPreferences: { autoplayPolicy: 'no-user-gesture-required' } });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^(https?|mailto|tel):/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.on('page-title-updated', (e) => e.preventDefault());
  win.loadURL(HOME);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => { if (win) { win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    const root = path.join(__dirname, '..', 'www');
    const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
      '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
    const server = http.createServer((req, res) => {
      let file;
      try { file = path.join(root, decodeURIComponent(new URL(req.url, HOME).pathname)); } catch { file = ''; }
      if (file === path.join(root, path.sep)) file = path.join(root, 'index.html');
      if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
      fs.readFile(file, (err, data) => {
        res.writeHead(err ? 404 : 200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
        res.end(err ? 'Not found' : data);
      });
    });
    server.on('error', () => app.quit());
    server.listen(PORT, 'localhost', createWindow);
  });
  app.on('window-all-closed', () => app.quit());
}
