# 📝 Notes App

A simple JavaScript-based web application that allows users to create, view, and delete notes. It uses the browser's `localStorage` to save notes and keep them available after page reloads.

## 🌐 Live Demo

[Visit Notes App](https://appnotesproject.netlify.app/)

## ✨ Features

- Add and delete notes through an interactive editor
- Empty input validation with temporary error feedback
- Duplicate prevention using `Set`
- Dynamic DOM rendering and event delegation

## Known Limitations
- Delete matches text case-insensitively rather than by unique ID, which can cause collisions on similar notes
- No `try/catch` around `JSON.parse` for corrupted `localStorage` entries

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser `localStorage` API

## 📂 Project Structure

```text
notes-app/
│
├── index.html
├── script.js
├── style.css
```

## 🚀 Getting Started

1. Clone this repository:

   ```bash
   git clone [https://github.com/raoahmad-dev/notes-app.git](https://github.com/raoahmad-dev/notes-app.git)
   ```

2. Navigate into the project folder:

   ```bash
   cd notes-app
   ```

3. Open `index.html` in your browser.

## 🎯 Purpose

This project was built to practice JavaScript, DOM manipulation, event handling, and working with `localStorage`.

---

**Developed by Rao Ahmad Raza** 🚀