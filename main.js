const { app, BrowserWindow, Tray, Menu, screen } = require('electron');
const path = require('path');

let win = null;
let tray = null;
let isQuitting = false;

function createWindow() {
  const { width } = screen.getPrimaryDisplay().workAreaSize;

  win = new BrowserWindow({
    width: 600,
    height: 800,
    x: width - 620,   // right side
    y: 50,
    frame: false,
    transparent: true,
    resizable: false,
    skipTaskbar: true,   // ❌ no taskbar icon
    focusable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');

  // 🟢 Desktop-level widget (not floating window)
  win.setAlwaysOnTop(false, 'screen-saver');

  // ❌ Close button / taskbar close → HIDE only
  win.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault();
      win.hide();
    }
  });
}

app.whenReady().then(() => {
  createWindow();

  // 🔔 System Tray
  tray = new Tray(path.join(__dirname, 'assets', 'p13.png'));

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show Calendar',
      click: () => {
        win.show();
      }
    },
    {
      label: 'Hide Calendar',
      click: () => {
        win.hide();
      }
    },
    {
      label: 'Quit',
      click: () => {
        isQuitting = true;   // ✅ allow real quit
        app.quit();
      }
    }
  ]);

  tray.setToolTip('My Calendar App');
  tray.setContextMenu(contextMenu);

  // Tray left-click toggle
  tray.on('click', () => {
    win.isVisible() ? win.hide() : win.show();
  });

  // 🔁 Auto-start on Windows boot
  app.setLoginItemSettings({
    openAtLogin: true,
    path: process.execPath
  });
});

// ❌ Never quit app when window hides
app.on('window-all-closed', (event) => {
  event.preventDefault();
});

// Track real quit
app.on('before-quit', () => {
  isQuitting = true;
});
