import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { SolverPage } from './SolverPage.tsx'
import { Nav } from './Nav.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/resolver" element={<SolverPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
