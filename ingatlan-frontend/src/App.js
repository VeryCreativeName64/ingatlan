import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import IngatlanLista from './components/public/IngatlanLista';
import AdminLista from './components/admin/AdminLista';
import Szerkeszto from './components/admin/Szerkeszto';
import Reszletek from './components/public/Reszletek';
import './App.css';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand navbar-light bg-light shadow-sm mb-4">
        <div className="container">
          <div className="navbar-nav">
            
            <Link className="nav-link text-primary" to="/">Ingatlanok</Link>
            <Link className="nav-link text-primary" to="/admin">Admin</Link>
          </div>
        </div>
      </nav>

      <Routes>
        
        <Route path="/" element={<IngatlanLista />} />
        <Route path="/szerkeszt/:id" element={<Szerkeszto />} />
        <Route path="/ingatlan/:id" element={<Reszletek />} />
        <Route path="/admin" element={<AdminLista />} />
      </Routes>
    </Router>
  );
}

export default App;