# 🚀 Deployment Guide (GitHub Pages)

This project is deployed using **GitHub Pages**.

---

## 📦 Prerequisites

* Node.js installed
* Project uses Vite + React
* Repository hosted on GitHub

---

## ⚙️ Setup

### 1. Configure Vite Base Path

Update `vite.config.ts`:

```ts
export default defineConfig({
  base: '/rag-chatbot-frontend/',
})
```

---

### 2. Configure React Router

Use **HashRouter** for compatibility with GitHub Pages:

```tsx
import { HashRouter } from "react-router-dom";

<HashRouter>
  <App />
</HashRouter>
```

---

### 3. Install Deployment Dependency

```bash
npm install gh-pages --save-dev
```

---

### 4. Update `package.json`

```json
{
  "homepage": "https://iammaggy.github.io/rag-chatbot-frontend",
  "scripts": {
    "build": "vite build",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

---

## 🚀 Deploy Steps

### 1. Commit and push changes

```bash
git add .
git commit -m "update: changes"
git push origin main
```

---

### 2. Deploy to GitHub Pages

```bash
npm run deploy
```

---

## 🌐 Live URL

```
https://iammaggy.github.io/rag-chatbot-frontend/
```

---

## 🔄 Updating the Website

Whenever you make changes:

```bash
git push origin main
npm run deploy
```

---

## ⚠️ Notes

* `main` branch → source code
* `gh-pages` branch → production build
* Do NOT manually push the `dist/` folder
* Always deploy from project root (e.g., `chatbot-app/`)

---

## 🐛 Troubleshooting

* Blank page → Check `base` path in Vite
* Routes not working → Ensure `HashRouter` is used
* Assets 404 → Verify repo name in config
* Changes not visible → Hard refresh browser

---
