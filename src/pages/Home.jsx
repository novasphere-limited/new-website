import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../components/home/Hero.jsx'
import FeatureCarousel from '../components/home/FeatureCarousel.jsx'
import WhyChoose from '../components/home/WhyChoose.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import Faq from '../components/home/Faq.jsx'
import DownloadApp from '../components/home/DownloadApp.jsx'
import heroPattern from '../assets/home/hero-pattern.png'
import contoursLeft from '../assets/home/hero-contours-left.svg'
import contoursRight from '../assets/home/hero-contours-right.svg'
import heroEllipse from '../assets/home/hero-ellipse.svg'
import heroRings from '../assets/home/hero-rings.svg'
import star2 from '../assets/home/star-2.svg'

// Decoration laid out on the 1440px design canvas. Below xl the sections reflow,
// so only the hero backdrop is kept there.
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
      <div className="absolute left-[-67px] top-[1731px] hidden size-[384px] rounded-full bg-brand opacity-30 blur-[120px] xl:block" />
      <div className="absolute left-[1088px] top-[4218px] hidden size-[536px] rounded-full bg-brand opacity-30 blur-[120px] xl:block" />
      <div className="absolute left-[760.14px] top-[1651px] hidden size-[106.28px] xl:block">
        <div className="absolute inset-[0_2.45%_9.55%_2.45%]">
          <img alt="" src={star2} className="block size-full max-w-none" />
        </div>
      </div>

      <img alt="" src={heroPattern} className="absolute left-0 top-0 h-[818px] w-[1440px] max-w-none" />
      <div className="absolute left-[-1153px] top-[-709px] h-[1004.67px] w-[1300.48px]">
        <div className="absolute inset-[-65.56%_-52.35%_-58.31%_-48.19%]">
          <img alt="" src={contoursLeft} className="block size-full max-w-none" />
        </div>
      </div>
      <div className="absolute left-[567.95px] top-[774.85px] hidden h-[1024.37px] w-[1315.64px] xl:block">
        <div className="absolute inset-[-65.56%_-52.35%_-58.31%_-48.19%]">
          <img alt="" src={contoursRight} className="block size-full max-w-none" />
        </div>
      </div>
      <div className="absolute left-[1353.34px] top-[256.64px] h-[320.37px] w-[376.34px]">
        <div className="absolute inset-[-238.09%_-128.27%]">
          <img alt="" src={heroEllipse} className="block size-full max-w-none" />
        </div>
      </div>
      <img alt="" src={heroRings} className="absolute left-[887px] top-[34px] size-[732px] max-w-none" />
    </div>
  )
}

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-page">
      <Backdrop />
      <div className="relative">
        <div className="px-[16px] lg:pt-[24px] xl:px-[120px]">
          <Navbar />
        </div>
        <Hero />
        <main className="flex flex-col items-center">
          <FeatureCarousel />
          <div className="h-[56px] xl:h-[80px]" />
          <WhyChoose />
          <div className="flex w-full flex-col items-center gap-[64px] pt-[64px] xl:gap-[96px] xl:pt-[96px]">
            <Testimonials />
            <Faq />
            <DownloadApp />
          </div>
        </main>
        <div className="pt-[64px] xl:pt-[96px]">
          <Footer />
        </div>
      </div>
    </div>
  )
}
