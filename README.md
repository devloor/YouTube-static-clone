# 🎬 YouTube Static Clone

A pixel-perfect static frontend clone of YouTube, built with pure HTML, CSS, and JavaScript. Features a responsive layout with dark/light theme support.

**Live demo:** https://devloor.github.io/YouTube-static-clone/

## 🖼️ Preview

![YouTube Static Clone homepage](assets/youtube-clone-home.png)

## ✨ Features

- **Home Feed** — Video grid with thumbnails, channel avatars, and metadata
- **Video Player Page** — Full video layout with actions, description, comments, and suggestions sidebar
- **Shorts Page** — Vertical short-form video cards
- **Subscriptions Page** — Subscription feed layout
- **Library Page** — Personal library with playlists and history
- **Dark / Light Mode** — Theme toggle with persistence via `localStorage`
- **Responsive Design** — Adapts to desktop, tablet, and mobile screens
- **Collapsible Sidebar** — Full and mini sidebar with mobile overlay

## 🛠️ Tech Stack

| Technology     | Purpose                                 |
| -------------- | --------------------------------------- |
| HTML5          | Page structure & semantic markup        |
| CSS3           | Styling, layout (Flexbox/Grid), theming |
| JavaScript     | Theme toggle, sidebar interactions      |
| Google Fonts   | Roboto font family                      |
| Material Icons | UI iconography                          |

## 📁 Project Structure

```
youtube-clone/
├── index.html          # Home page
├── video.html          # Video player page
├── shorts.html         # Shorts page
├── subscriptions.html  # Subscriptions page
├── library.html        # Library page
├── style.css           # All styles
├── script.js           # Interactivity (theme, sidebar)
└── README.md
```

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone git@github.com:devloor/YouTube-static-clone.git
   cd YouTube-static-clone
   ```

2. **Open in browser**
   ```bash
   # Simply open index.html in your browser, or use a live server:
   npx serve .
   ```

No build tools or dependencies required — it's pure HTML/CSS/JS!

## 📄 License

This project is for educational purposes only. YouTube is a trademark of Google LLC.
