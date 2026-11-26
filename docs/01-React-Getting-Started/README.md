# Feature 01 - React Getting Started

## 1. Overview
This module sets up a Vite + React workspace from scratch and verifies how `index.html`, `src/main.jsx`, `src/App.jsx`, and child components connect during browser rendering.

### Topics Covered
- Project initialization with npm and Vite
- `package.json` configuration (`type: "module"`, scripts, dependencies, devDependencies)
- Vite React plugin setup (`vite.config.js`)
- JSX syntax and JavaScript expression interpolation
- Default exports vs named exports in ES modules
- Event handling and why plain variables do not trigger re-renders
- Component mount and unmount lifecycle via `useEffect` and `React.StrictMode`

## 2. Project Setup Commands
```bash
npm init -y
npm install react react-dom
npm install -D vite @vitejs/plugin-react
```
- `react` provides the component model, JSX runtime, and hooks.
- `react-dom` binds the React element tree to the browser DOM.
- `-D` stores build tooling (`vite` and `@vitejs/plugin-react`) under `devDependencies` because they are only needed during development and bundling.

## 3. Runtime Flow
1. The dev server (`npm run dev`) serves `index.html` at `http://localhost:5173`.
2. `index.html` provides an empty `<div id="root"></div>` mount point and loads `/src/main.jsx` with `type="module"`.
3. `src/main.jsx` creates a React root via `ReactDOM.createRoot(document.getElementById('root'))` and renders `<App />` wrapped in `<React.StrictMode>`.
4. `App.jsx` renders JSX elements along with `Header` and `LifecycleDemo`.

## 4. ES Module Exports Summary
| Export Style | Syntax | Import Syntax |
| :--- | :--- | :--- |
| Default Export | `export default Header;` | `import Header from './components/Header.jsx';` |
| Named Export | `export function Header() {}` | `import { Header } from './components/Header.jsx';` |

## 5. Lifecycle and StrictMode Behavior
`LifecycleDemo.jsx` registers `useEffect(fn, [])`:
- The empty dependency array `[]` runs the setup callback on mount and the returned cleanup function on unmount.
- In development mode, `React.StrictMode` intentionally mounts, cleans up, and re-mounts components once to help surface missing cleanup logic early.

## 6. Running Locally
```bash
npm install
npm run dev
```
