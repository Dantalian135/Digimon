import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';


import DigimonSelector from './components/DigimonSelector';
import Cartas from "./components/cartas";
import Clima from './components/Clima';

import './App.css';

function App() {
  return (
    <Router>
      <div className='d-flex'>


        <nav className='flex-column p-3 bg-dark text-light' style={{ height: '100vh', width: '200px' }}>
          <h3 className="text-primary">React</h3>

          <Link to="/" className="nav-link text-light p-2">Inicio</Link>
        

          <Link to="/digimon" className="nav-link text-light p-2">Digimon</Link>


          <Link to="/cartas" className="nav-link text-light p-2">Juego de Cartas</Link>


          <Link to="/clima" className="nav-link text-light p-2">Clima</Link>
        </nav>

        <div className='p-3 flex-grow-1'>
          <Routes>
            <Route path="/" element={<h2>Bienvenido a mi página principal</h2>} />
          
      
            <Route path="/digimon" element={<DigimonSelector />} />

            <Route path="/cartas" element={<Cartas />} />

           
            <Route path="/clima" element={<Clima />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;
