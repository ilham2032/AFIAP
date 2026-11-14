import { Route, Routes } from 'react-router'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import Team from './pages/Team'
import Reviews from './pages/Reviews'
import Partners from './pages/Partners'
import BecomePartner from './pages/BecomePartner'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfUse from './pages/TermsOfUse'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import NotFound from './pages/NotFound'
import { useTheme } from './hooks/useTheme'
import News from './pages/News'
import Join from './pages/Join'

const App = () => {
  const { theme } = useTheme()

  return (
    <div
      data-theme={theme}
      className="app-shell flex min-h-screen flex-col bg-white text-blue-950"
      style={{ colorScheme: theme }}
    >
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/join" element={<Join />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:slug" element={<News />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/team" element={<Team />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/become-a-partner" element={<BecomePartner />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
