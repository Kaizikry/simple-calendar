# 🗓️ Khai Calendar

A minimal, always-on-top desktop calendar widget built with **Electron.js**.  
Displays the current day and month in a clean, custom-designed UI — inspired by a Figma design with a decorative frame aesthetic.

---

Design File

Figma design file for this project: https://www.figma.com/design/2boMluET8uU0YaNxt4HmuI/Calander?node-id=0-1&t=fuPG45ItirhvNYFW-1


## ✨ Features

- 📅 Displays the **current day and month** automatically
- 🪟 **Frameless & transparent** window — blends into your desktop
- 🎨 Custom **Figma-designed** frame assets (outer frame + inner calendar frame)
- 🖱️ **Draggable** window using `-webkit-app-region: drag`
- 🔒 **Fixed size**, non-resizable and non-maximizable
- 🔤 Custom pixel font (**Pixeboy**) for a retro calendar feel

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Electron.js](https://www.electronjs.org/) | Desktop app shell |
| HTML5 | App structure |
| CSS3 | Styling & layout |
| Vanilla JavaScript | Date logic |
| Figma | UI/UX design |

---

## 📁 Project Structure

```
khai-calendar/
├── assets/
│   ├── Outer_frame_pic.png     # Background wallpaper/outer decoration
│   ├── outer_frame.png         # Blue rounded outer frame of the app
│   └── frame_design.png        # Pink/red inner calendar frame
├── index.html                  # App HTML structure
├── style.css                   # All styling
├── script.js                   # Date logic
├── main.js                     # Electron main process
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Kaizikry/khai-calendar.git
cd khai-calendar

# 2. Install dependencies
npm install

# 3. Run the app
npm start
```
