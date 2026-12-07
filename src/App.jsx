/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : App (Feature 06 - HelloWorld Routing)
 * Logic  : Configures React Router routes mapping / and /home to HelloWorldHome.
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HelloWorldHome from './components/helloworld/HelloWorldHome';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HelloWorldHome />} />
        <Route path="/home" element={<HelloWorldHome />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
