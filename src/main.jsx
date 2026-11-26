/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : main
 * Logic  : Mounts the App component inside React.StrictMode on the #root DOM node.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

const rootContainer = document.getElementById('root');

// StrictMode activates additional development checks for side effects and lifecycle hooks
ReactDOM.createRoot(rootContainer).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
