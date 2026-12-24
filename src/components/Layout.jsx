import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { cleanupCharityStackOverlay } from '../lib/charityStack'

function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (pathname !== '/donate') {
      cleanupCharityStackOverlay()
    }
  }, [pathname])

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-hufc-blue-dark"
      >
        Skip to main content
      </a>
      <Navbar />
      {/* On pages shorter than the screen, the last section stretches down to
          the footer so its background fills the space (no white gap). */}
      <main id="main-content" className="flex flex-1 flex-col *:last:flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
