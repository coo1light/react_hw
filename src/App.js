import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import the Navbar
import Navbar from './components/Navbar';

// Import pages
import Home from './pages/Home';
import NotHome from './pages/NotHome';

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/nothome" element={<NotHome />} />
      </Routes>
    </div>
  );
}

export default App;
