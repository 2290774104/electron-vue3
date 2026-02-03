import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// app.setLocale('zh-CN')

const createWindow = () => {
  console.log(__dirname, '创建窗口');

  const win = new BrowserWindow({
    width: 800,
    height: 600,
    fullscreen: true,
    webPreferences: {
      contextIsolation: false, // 是否开启隔离上下文
      nodeIntegration: true, // 渲染进程使用Node API
      preload: path.join(__dirname, './preload.js'), // 需要引用js文件
    },
    autoHideMenuBar: true, // 自动隐藏菜单
  });

  win.webContents.openDevTools();

  // 如果打包了，渲染index.html
  if (app.isPackaged) {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  } else {
    let url = 'http://localhost:5173'; // 本地启动的vue项目路径
    win.loadURL(url);
  }
};

app.whenReady().then(() => {
  createWindow(); // 创建窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// 关闭窗口
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// 接收渲染进程发送的消息
ipcMain.on('', (event, arg) => {
  console.log(arg); // 打印渲染进程发送的消息
  event.sender.send('asynchronous-reply', 'pong'); // 回复渲染进程
});
