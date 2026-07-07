import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import WaitlistPage from './pages/WaitlistPage'

function App() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div
      className={`min-h-dvh bg-white text-[#111827] ${
        isHome ? 'lg:flex lg:h-dvh lg:flex-col lg:overflow-hidden' : 'flex flex-col'
      }`}
    >
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/waitlist" element={<WaitlistPage />} />
      </Routes>
    </div>
  )
}

export default App
