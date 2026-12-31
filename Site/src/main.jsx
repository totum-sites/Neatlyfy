import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import './index.css'
import { ensureSeeded } from './lib/erpSeed'
import { canHydrate } from './lib/routes'

// Runs before the first render, on every page load — cheap (one localStorage
// read) after the first visit, and guarantees /pro/* has data no matter
// which of the 6 ERP routes the user lands on first. A useEffect inside
// ProDashboard would race: App and ProDashboard mount in the same initial
// commit, so an effect-based seed wouldn't be in localStorage yet the first
// time ProDashboard's own render reads it.
ensureSeeded()

const container = document.getElementById('root')
const app = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)

if (canHydrate(container.dataset.path, window.location.pathname)) {
  ReactDOM.hydrateRoot(container, app)
} else {
  // app.html, or a host that answered with another page's file. The HTML's own
  // tags would end up duplicated by the ones React adds.
  document.head.querySelectorAll('meta[data-prerender], link[data-prerender]').forEach((tag) => tag.remove())
  // The title stays until React adds its own, so the tab never shows the URL.
  const title = document.head.querySelector('title')
  new MutationObserver((_, observer) => {
    if (document.head.querySelectorAll('title').length < 2) return
    title.remove()
    observer.disconnect()
  }).observe(document.head, { childList: true })
  container.textContent = ''
  ReactDOM.createRoot(container).render(app)
}
