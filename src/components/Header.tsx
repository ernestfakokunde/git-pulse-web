import { Link, useLocation } from 'react-router-dom'
import gitpulse from '../assets/gitpulse.png'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '#' },
  { label: 'Pricing', to: '#' },
  { label: 'Contact Us', to: '#' },
  { label: 'Waitlist', to: '/waitlist' },
]

export default function Header() {
  const location = useLocation()

  return (
    <header className="relative mx-auto flex w-full max-w-[1280px] shrink-0 items-center justify-between px-6 py-5 md:px-10 md:py-6">
      <Link to="/" className="flex items-center gap-2.5">
        <img src={gitpulse} alt="GitPulse" className="w-[50px]" />
        <span className="text-lg font-bold tracking-tight text-[#092a1c] md:text-xl">GitPulse</span>
      </Link>

      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
        {navLinks.map((link) => {
          const isActive = link.to !== '#' && location.pathname === link.to

          return link.to === '#' ? (
            <a
              key={link.label}
              href="#"
              className="text-[15px] font-medium tracking-[-0.01em] text-[#4B5563] transition-colors hover:text-[#092a1c]"
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.label}
              to={link.to}
              className={`text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                isActive ? 'text-[#0f432e]' : 'text-[#4B5563] hover:text-[#2a5442]'
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>

      <Link
        to="/waitlist"
        className="rounded-full bg-[#0f4f34] px-6 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-[#0f452e]"
      >
        Get started
      </Link>
    </header>
  )
}
