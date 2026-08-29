import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Categories from './pages/Categories'
import Request from './pages/Request'
import Pros from './pages/Pros'
import ProProfile from './pages/ProProfile'
import BecomeAPro from './pages/BecomeAPro'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function Shell({ transparent = false, children }) {
  return (
    <>
      <Navbar transparent={transparent} />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Shell><Home /></Shell>} />
        <Route path="/categories" element={<Shell><Categories /></Shell>} />
        <Route path="/pros" element={<Shell><Pros /></Shell>} />
        <Route path="/pros/:id" element={<Shell><ProProfile /></Shell>} />
        <Route path="/become-a-pro" element={<Shell transparent><BecomeAPro /></Shell>} />
        {/* Wizard sem navbar e sem footer: um caminho so, zero ruido. */}
        <Route path="/request" element={<Request />} />
      </Routes>
    </>
  )
}
