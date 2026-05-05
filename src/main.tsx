import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import { Nav } from './components/Nav';
import { CalculatorPage } from './pages/CalculatorPage';
import { SolverPage } from './pages/SolverPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<CalculatorPage />} />
        <Route path="/resolver" element={<SolverPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
