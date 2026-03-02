# Desktop calender widget

A lightweight, desktop calendar widget built with **Electron.js**. Stay organized and inspired with daily motivational quotes!

## 📋 Overview

My Calendar App is a minimal, elegant desktop application that displays:
- **Current date** - Large, easy-to-read day display
- **Monthly calendar** - Interactive calendar grid with current day highlighted
- **Motivational quotes** - Random daily quotes for inspiration
- **System tray integration** - Minimize to system tray and access from anywhere

Perfect for keeping track of dates without cluttering your desktop!

## ✨ Features

- 🗓️ **Live Calendar View** - Shows the current month with the today's date highlighted
- 💬 **Daily Quotes** - Displays random motivational quotes to keep you inspired
- 📌 **System Tray Icon** - Minimize to the system tray for quick access
- 🎨 **Minimal Design** - Clean, distraction-free interface
- 🖥️ **Desktop Widget** - Positioned on the right side of your screen
- ⚙️ **Transparent Window** - Frameless, transparent design for a modern look
- 🔧 **Standalone Application** - No additional dependencies required

## 🚀 Getting Started

### Prerequisites

- **Node.js** v14 or higher
- **npm** or yarn package manager

### Installation

1. **Clone or download this project:**
   ```bash
   cd my-calander-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the application:**
   ```bash
   npm start
   ```

The calendar app will launch as a desktop widget on the right side of your screen.

## 📦 Building for Distribution

To create a standalone executable:

```bash
npm run build
```

This will generate an installer (`.exe`) in the `dist/` directory using electron-builder with NSIS.

## 📁 Project Structure

```
my-calander-app/
├── main.js           # Electron main process - window & tray configuration
├── index.html        # HTML structure with calendar layout
├── script.js         # Calendar generation and date logic
├── quote.js          # Motivational quotes array and display logic
├── styles.css        # Styling for calendar appearance
├── compress.js       # Image compression utility
├── package.json      # Project configuration and dependencies
├── assets/           # App icons and images
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## 🔧 Configuration

### Window Settings (main.js)

The app window is configured as a frameless, transparent widget:
- **Position**: Right side of screen (fixed)
- **Size**: 600x800 pixels
- **Always on top**: No (allows other windows to be on top)
- **Taskbar**: Hidden (system tray only)
- **Resizable**: No

### System Tray Menu

- **Show Calendar** - Brings the calendar window to focus
- **Quit** - Closes the application completely

### Motivational Quotes (quote.js)

Currently includes 10 built-in quotes. To add more:

1. Open `quote.js`
2. Add your quote to the `quotes` array:
   ```javascript
   const quotes = [
     "Your quote here",
     "Another quote here",
     // ... more quotes
   ];
   ```

## 📝 Development

### Scripts

- `npm start` - Launch the app in development mode
- `npm run build` - Build the Windows installer

### Technologies Used

- **Electron** v25.0.0 - Desktop app framework
- **electron-builder** v24.6.4 - Packaging and distribution
- **sharp** v0.34.5 - Image processing/compression
- **HTML5 & CSS3** - Frontend
- **Vanilla JavaScript** - No frameworks needed

## 🎨 Customization

### Styling

Edit `styles.css` to customize colors, fonts, and layout:
- Calendar grid appearance
- Quote styling
- Background colors
- Font sizes and families

### Tray Icon

Replace the icon file at `assets/p13.png` with your own custom icon (PNG format recommended).

## 🐛 Troubleshooting

**App won't start:**
- Ensure Node.js and npm are installed
- Run `npm install` again
- Check for permission issues

**Quotes not showing:**
- Verify `quote.js` is in the project root
- Check browser console (Ctrl+Shift+I) for JavaScript errors

**Window appears off-screen:**
- Restart the application
- Check your screen resolution settings

## 📦 Dependencies

```json
{
  "electron": "^25.0.0",
  "electron-builder": "^24.6.4",
  "sharp": "^0.34.5"
}
```

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 💡 Future Ideas

- [ ] Add event/task management
- [ ] Customizable quote categories
- [ ] Dark/Light theme toggle
- [ ] Calendar navigation (previous/next months)
- [ ] Persistent notes for each day
- [ ] Settings/preferences UI
- [ ] Multi-language support

## 📧 Support

For issues, questions, or suggestions, please create an issue in the project repository.

---

**Made with ❤️ using Electron.js**
