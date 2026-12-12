# 📝 Notes App

A simple JavaScript-based web application that allows users to create, view, and delete notes. It uses the browser's `localStorage` to save notes and keep them available after page reloads.

## 🌐 Live Demo

[Visit Notes App](https://appnotesproject.netlify.app/)

## ✨ Features

- **Add Notes:** Create new notes through an interactive note editor.
- **Empty Input Validation:** Display a temporary error message and highlight the input field when an empty note is submitted.
- **Duplicate Prevention:** Use JavaScript `Set` to prevent exact duplicate notes from being saved.
- **Persistent Storage (`localStorage`):** Save notes in the browser and retain them across page reloads.
- **Dynamic Rendering:** Generate and display saved notes dynamically using JavaScript DOM manipulation.
- **Delete Notes:** Remove notes using event delegation and array filtering.
- **Case-Insensitive Deletion:** Compare note text without considering letter case when deleting notes.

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