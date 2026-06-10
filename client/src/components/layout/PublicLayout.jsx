import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white text-xs sm:text-sm font-medium py-2 px-4 text-center z-50 relative" style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span className="inline-block mr-2">✨</span>
      Now Serving All of Toronto & GTA — Call Us for a Free Quote!
    </div>
  )
}

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0B1120' }}>
      <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
        <AnnouncementBar />
        <Navbar />
      </div>
      <main className="flex-1" style={{ paddingTop: '112px' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
