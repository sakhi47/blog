# 📝 Dev Diary — Personal Blog

A minimal, readable blog website built with pure HTML, CSS, and JavaScript.

## ✨ Features
- Light/Dark mode toggle (saved to localStorage)
- Live search across all posts
- Category filter buttons
- Newsletter signup form
- Individual post page with rich content styling
- Fully responsive

## 🗂️ File Structure
```
blog/
├── index.html   → Blog home (post list)
├── post.html    → Single post page (template)
├── style.css    → All styles
└── script.js    → Theme, search, filter
```

## 🚀 How to Run
Open `index.html` in your browser. No dependencies.

## 🛠️ Customize
- Replace `Dev Diary` with your blog name
- Replace `Your Name` throughout both HTML files
- Add/remove post cards in `index.html`
- Edit `post.html` for each new article
- Update social links in the footer

## ➕ Adding a New Post
1. Duplicate `post.html` → rename to e.g. `css-grid.html`
2. Edit the title, content, date inside
3. Add a new `.post-card` in `index.html` pointing to the new file

## 📁 Deploy to GitHub Pages
1. Push this folder to a GitHub repo
2. Go to **Settings → Pages**
3. Set source to `main` branch
4. Live at `https://yourusername.github.io/blog`

---
Built with ♥ using HTML, CSS & JavaScript
