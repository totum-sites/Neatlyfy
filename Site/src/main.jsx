import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import './index.css'
import { ensureSeeded } from './lib/erpSeed'

// Runs before the first render, on every page load — cheap (one localStorage
// read) after the first visit, and guarantees /pro/* has data no matter
// which of the 6 ERP routes the user lands on first. A useEffect inside
// ProDashboard would race: App and ProDashboard mount in the same initial
// commit, so an effect-based seed wouldn't be in localStorage yet the first
// time ProDashboard's own render reads it.
ensureSeeded()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)
