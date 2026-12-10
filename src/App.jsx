import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import About from './pages/About.jsx'
import Refer from './pages/Refer.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Careers from './pages/Careers.jsx'
import CareerDetail from './pages/CareerDetail.jsx'
import Legal from './pages/Legal.jsx'
import GetStarted from './pages/GetStarted.jsx'
import Faq from './pages/Faq.jsx'
import FaqTopic from './pages/FaqTopic.jsx'
import CookieConsent from './components/CookieConsent.jsx'
import QrCard from './components/QrCard.jsx'

// Router links don't scroll on their own: a new page starts at the top, and a
// link with a #section lands on that section once the page has rendered.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    let tries = 0
    const find = () => {
      const el = document.getElementById(hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else if (tries++ < 20) setTimeout(find, 50)
    }
    find()
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/refer" element={<Refer />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:ref" element={<CareerDetail />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/get-started" element={<GetStarted />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/faq/:id" element={<FaqTopic />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <QrCard />
      <CookieConsent />
    </>
  )
}
