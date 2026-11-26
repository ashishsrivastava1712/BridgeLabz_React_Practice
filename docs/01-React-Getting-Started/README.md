# Feature 01 - React Getting Started (Initial Notes)

## Setup Commands
1. `npm init -y` - Generates the base `package.json` manifest.
2. `npm install react react-dom` - Installs the React core library and browser DOM renderer.
3. `npm install -D vite @vitejs/plugin-react` - Installs Vite and the React Fast Refresh plugin as dev dependencies.

## Execution Flow
1. Browser opens `http://localhost:5173` and loads `index.html`.
2. `index.html` exposes `<div id="root"></div>` and loads `/src/main.jsx` as an ES module.
3. `src/main.jsx` calls `ReactDOM.createRoot(...).render(<App />)`.
4. `App.jsx` renders child components (`Header`, `LifecycleDemo`) into the browser DOM.

## Key Observations
- Changing a regular JavaScript variable inside an event handler does not trigger a re-render.
- `useEffect(..., [])` runs on mount and executes its cleanup function on unmount.
- Under `React.StrictMode` in development, React intentionally runs an extra mount/cleanup cycle to verify cleanup safety.
