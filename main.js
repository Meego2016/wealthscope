const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const { createAppServer } = require('./server');

const DATA_DIR = app.getPath('userData');
const DATA_FILE = path.join(DATA_DIR, 'wealthscope-data.json');
const DRAFT_FILE = path.join(DATA_DIR, 'wealthscope-draft.json');

let mainWindow = null;
let server = null;

function ensureDataFiles() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) { /* directory may already exist */ }

  if (!fs.existsSync(DATA_FILE)) {
    const seed = path.join(__dirname, 'wealthscope-data.json');
    try {
      fs.copyFileSync(seed, DATA_FILE);
    } catch (e) {
      fs.writeFileSync(DATA_FILE, JSON.stringify({ accounts: [], cashflow: [], goals: [], transactions: [] }, null, 2));
    }
  }
  if (!fs.existsSync(DRAFT_FILE)) {
    try {
      fs.copyFileSync(path.join(__dirname, 'wealthscope-draft.json'), DRAFT_FILE);
    } catch (e) {
      fs.writeFileSync(DRAFT_FILE, '{}');
    }
  }
}

function startServer() {
  return new Promise((resolve, reject) => {
    const s = createAppServer({ root: __dirname, dataDir: DATA_DIR });
    s.once('error', reject);
    // 端口 0 = 系统分配，避免与网页版或其他程序冲突
    s.listen(0, '127.0.0.1', () => resolve(s));
  });
}

function buildMenu() {
  const template = [
    {
      label: '文件',
      submenu: [
        { label: '打开数据文件夹', click: () => shell.openPath(DATA_DIR) },
        { type: 'separator' },
        { role: 'quit', label: '退出' }
      ]
    },
    {
      label: '视图',
      submenu: [
        { role: 'reload', label: '重新加载' },
        { role: 'toggleDevTools', label: '开发者工具' }
      ]
    },
    {
      label: '帮助',
      submenu: [
        {
          label: '关于 WealthScope',
          click: () => dialog.showMessageBox(mainWindow, {
            type: 'info',
            title: '关于',
            message: 'WealthScope · 个人资产全景',
            detail: '桌面版 v' + app.getVersion() + '\n数据保存在：' + DATA_DIR
          })
        }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createWindow(url) {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 980,
    minHeight: 640,
    title: 'WealthScope · 个人资产全景',
    backgroundColor: '#f4f6fb',
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      spellcheck: false
    }
  });

  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('closed', () => { mainWindow = null; });
  mainWindow.loadURL(url);
}

async function start() {
  ensureDataFiles();
  try {
    server = await startServer();
  } catch (e) {
    dialog.showErrorBox('启动失败', '本地数据服务无法启动：' + e.message);
    app.quit();
    return;
  }
  buildMenu();
  const port = server.address().port;
  createWindow('http://127.0.0.1:' + port + '/');
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(start);

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0 && server) {
      createWindow('http://127.0.0.1:' + server.address().port + '/');
    }
  });

  app.on('before-quit', () => {
    if (server) server.close();
  });
}
