const { app, BrowserWindow, shell } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Cổng cố định để dữ liệu localStorage và Redirect URI Discord không đổi
const PORT = 4173;
const HOME = `http://localhost:${PORT}/`;
let win;

function createWindow() {
  win = new BrowserWindow({ title: 'July', width: 1280, height: 800, autoHideMenuBar: true, backgroundColor: '#09090b' });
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
    const server = http.createServer((req, res) => {
      // Ứng dụng chỉ có một trang
      fs.readFile(path.join(__dirname, '..', 'www', 'index.html'), (err, data) => {
        res.writeHead(err ? 500 : 200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(err ? 'Error' : data);
      });
    });
    server.on('error', () => app.quit());
    server.listen(PORT, 'localhost', createWindow);
  });
  app.on('window-all-closed', () => app.quit());
}
