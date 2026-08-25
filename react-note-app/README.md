# React Note App

A modern, responsive note-taking web application built with **React, TypeScript, and Vite**.

The app allows users to create, edit, search, and delete notes. Notes are automatically saved in the browser using **Local Storage**, and the application includes both **Light Mode and Dark Mode**.

## Features

* Create new notes
* Edit note titles and content
* Delete notes
* Search notes by title or content
* Automatic local storage persistence
* Light Mode
* Dark Mode
* Responsive design
* Character count
* Automatic note selection
* Long-note delete button protection
* Clean and simple user interface

## Tech Stack

* **React**
* **TypeScript**
* **Vite**
* **CSS**
* **Browser Local Storage**
* **ESLint**

## Requirements

Before running the project, make sure you have installed:

* Node.js
* npm
* Git (optional, for version control)

Check your installed versions:

```bash
node -v
npm -v
git --version
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/SubhamDevHub/react-note-app.git
```

### 2. Open the project

```bash
cd react-note-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Vite will start the development server and display a local URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser.

## Build for Production

To create an optimized production build:

```bash
npm run build
```

The production files will be generated inside the:

```text
dist/
```

directory.

## Preview the Production Build

After creating the production build, preview it locally with:

```bash
npm run preview
```

## Linting

Run ESLint to check the project for code-quality issues:

```bash
npm run lint
```

## Project Structure

```text
react-note-app/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── NoteEditor.tsx
│   │   ├── NoteList.tsx
│   │   └── ThemeToggle.tsx
│   │
│   ├── hooks/
│   │   ├── useLocalStorage.ts
│   │   └── useNotes.ts
│   │
│   ├── types/
│   │   └── note.ts
│   │
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## How It Works

The application uses React state and custom hooks to manage notes.

### Note Management

The `useNotes` hook handles:

* Creating notes
* Updating notes
* Deleting notes

### Local Storage

Notes are stored in the browser using:

```text
localStorage
```

This allows notes to remain available after refreshing the page on the same browser and device.

Clearing the browser's Local Storage will remove the saved notes.

### Theme

The application supports:

* Light Mode
* Dark Mode

The selected theme is also saved locally so it remains active after refreshing the page.

## Available Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the development server |
| `npm run build`   | Create a production build    |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Run ESLint                   |

## Future Improvements

* [ ] Rich text and Markdown editing
* [ ] Tags and categories
* [ ] Pin and favorite notes
* [ ] Keyboard shortcuts
* [ ] Note sorting and advanced filtering
* [ ] Import and export notes
* [ ] Cloud synchronization
* [ ] User authentication
* [ ] Backend and database integration
* [ ] Cross-device synchronization
* [ ] Improved accessibility
* [ ] Automated testing
* [ ] Offline-first support
* [ ] Note sharing

## Author

**Subham**

GitHub: [@SubhamDevHub](https://github.com/SubhamDevHub)

## License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.
