import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import logo from '../assets/afiap-logo.png'
import { useTheme } from '../hooks/useTheme'

const navItems = [
  { to: '/', end: true, label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/team', label: 'Team' },
  { to: '/services', label: 'Services' },
  { to: '/news', label: 'News' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-base font-semibold transition-colors ${
    isActive ? 'text-blue-800' : 'text-slate-700 hover:text-blue-800'
  }`

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-xl px-4 py-3.5 text-base font-semibold transition ${
    isActive
      ? 'bg-blue-800 text-white shadow-sm'
      : 'bg-[#f4f7fc] text-[#0a1628] hover:bg-blue-50'
  }`

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileAfiapOpen, setMobileAfiapOpen] = useState(false)
  const [desktopAfiapOpen, setDesktopAfiapOpen] = useState(false)
  const desktopAfiapTrigger = useRef<HTMLButtonElement>(null)
  const { theme, toggleTheme } = useTheme()
  const closeMobile = () => {
    setMobileOpen(false)
    setMobileAfiapOpen(false)
  }
  const isDark = theme === 'dark'

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white">
      <div className="mx-auto flex h-[80px] max-w-[1170px] items-center justify-between gap-3 px-4 sm:h-[92px] sm:gap-4 sm:px-5 lg:px-6">
        <Link to="/" onClick={closeMobile} className="flex min-w-0 shrink items-center">
          <img
            src={logo}
            alt="AFIAP — Azerbaijan's First IT Assistance Platform"
            className="h-12 w-auto max-w-[12rem] object-contain object-left sm:h-14 sm:max-w-[15rem] lg:h-16 lg:max-w-[18rem]"
          />
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-6 lg:flex xl:gap-7">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={desktopLinkClass}>
                {item.label}
              </NavLink>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setDesktopAfiapOpen(true)}
              onMouseLeave={(event) => {
                if (!event.currentTarget.contains(document.activeElement)) {
                  setDesktopAfiapOpen(false)
                }
              }}
              onFocusCapture={() => setDesktopAfiapOpen(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setDesktopAfiapOpen(false)
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setDesktopAfiapOpen(false)
                  desktopAfiapTrigger.current?.focus()
                }
              }}
            >
              <button
                ref={desktopAfiapTrigger}
                type="button"
                onClick={() => setDesktopAfiapOpen((open) => !open)}
                className="flex items-center gap-1.5 text-base font-semibold text-slate-700 transition-colors hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                aria-expanded={desktopAfiapOpen}
                aria-controls="desktop-afiap-links"
              >
                AFIAP
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className={`h-4 w-4 transition-transform ${desktopAfiapOpen ? 'rotate-180' : ''}`}
                >
                  <path d="m3 6 5 5 5-5" />
                </svg>
              </button>
              {desktopAfiapOpen && (
                <div id="desktop-afiap-links" className="absolute right-0 top-full z-50 w-64 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white p-2 shadow-xl shadow-slate-900/10">
                  <Link
                    to="/join"
                      onClick={() => setDesktopAfiapOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#f4f7fc] hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-blue-700"
                  >
                    <span className="block text-[#0a1628]">Join with AFIAP</span>
                    <span className="mt-1 block text-xs font-medium text-slate-500">Get involved with our platform</span>
                  </Link>
                  <Link
                    to="/team"
                      onClick={() => setDesktopAfiapOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#f4f7fc] hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-blue-700"
                  >
                    <span className="block text-[#0a1628]">AFIAP Board of Members</span>
                    <span className="mt-1 block text-xs font-medium text-slate-500">Meet our leadership</span>
                  </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#f4f7fc] text-[#0a1628] transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            aria-pressed={isDark}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-[#f4f7fc] text-[#0a1628] transition hover:border-blue-200 hover:bg-blue-50 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              {mobileOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 top-[80px] z-40 sm:top-[92px] lg:hidden">
          <button
            type="button"
            aria-label="Close menu overlay"
            className="absolute inset-0 bg-[#0a1628]/40 backdrop-blur-[1px]"
            onClick={closeMobile}
          />

          <div className="relative max-h-[calc(100vh-80px)] overflow-y-auto border-t border-blue-100 bg-white px-4 py-5 shadow-lg sm:max-h-[calc(100vh-92px)] sm:px-5">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Menu</p>
            </div>

            <nav className="grid gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={closeMobile}
                  className={mobileLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="overflow-hidden rounded-xl bg-[#f4f7fc]">
                <button
                  type="button"
                  onClick={() => setMobileAfiapOpen((open) => !open)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base font-semibold text-[#0a1628] transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-700"
                  aria-expanded={mobileAfiapOpen}
                  aria-controls="mobile-afiap-links"
                >
                  AFIAP
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className={`h-4 w-4 transition-transform ${mobileAfiapOpen ? 'rotate-180' : ''}`}
                  >
                    <path d="m3 6 5 5 5-5" />
                  </svg>
                </button>
                {mobileAfiapOpen && (
                  <div id="mobile-afiap-links" className="grid gap-1 px-2 pb-2">
                    <Link
                      to="/join"
                      onClick={closeMobile}
                      className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-blue-800"
                    >
                      Join with AFIAP
                    </Link>
                    <Link
                      to="/team"
                      onClick={closeMobile}
                      className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-blue-800"
                    >
                      AFIAP Board of Members
                    </Link>
                  </div>
                )}
              </div>
            </nav>

          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
