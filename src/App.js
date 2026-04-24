import React from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './Home';
import Projects from './Projects';
import './index.css';

function App() {
  return (
    <HashRouter>
      <div className="app-container">
        <nav>
          {/* NavLink is a strict rubric requirement */}
          <NavLink to="/" end>System_Profile (Home)</NavLink>
          <NavLink to="/projects">Execution_Logs (Projects)</NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;