import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import QrCard from './QrCard.jsx'
import heroPattern from '../assets/home/hero-pattern.png'
import contoursLeft from '../assets/home/hero-contours-left.svg'

// The backdrop every inner page shares in the design: the star field, the
// green contour glow in the top-left corner and two soft glow blobs.
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
      <img alt="" src={heroPattern} className="absolute left-0 top-0 h-[818px] w-[1440px] max-w-none" />
      <div className="absolute left-[-1153px] top-[-709px] h-[1004.67px] w-[1300.48px]">
        <div className="absolute inset-[-65.56%_-52.35%_-58.31%_-48.19%]">
          <img alt="" src={contoursLeft} className="block size-full max-w-none" />
        </div>
      </div>
      <div className="absolute left-[1049px] top-[448px] hidden size-[536px] rounded-full bg-brand opacity-30 blur-[120px] xl:block" />
      <div className="absolute left-[-75px] top-[1141px] hidden size-[384px] rounded-full bg-brand opacity-30 blur-[120px] xl:block" />
    </div>
  )
}

export default function PageShell({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-page">
      <Backdrop />
      <div className="relative">
        <div className="px-[16px] lg:pt-[24px] xl:px-[120px]">
          <Navbar />
        </div>
        <QrCard className="absolute right-[20px] top-[580px] z-30" />
        <main>{children}</main>
        <div className="pt-[64px] xl:pt-[96px]">
          <Footer />
        </div>
      </div>
    </div>
  )
}
