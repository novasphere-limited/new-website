import arrowLeft from '../assets/home/icon-arrow-left.svg'
import arrowRight from '../assets/home/icon-arrow-right.svg'

function ArrowButton({ icon, label, onClick, disabled }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="flex cursor-pointer rounded-[31px] bg-white/10 p-[12px] transition hover:bg-white/20 disabled:cursor-default disabled:opacity-50"
    >
      <span className="flex w-[24.875px] p-[4px]">
        <img alt="" src={icon} className="h-[15.75px] w-[16.875px]" />
      </span>
    </button>
  )
}

export default function CarouselArrows({ onPrev, onNext, prevDisabled, nextDisabled, className = '' }) {
  return (
    <div className={`flex items-center gap-[24px] ${className}`}>
      <ArrowButton icon={arrowLeft} label="Previous" onClick={onPrev} disabled={prevDisabled} />
      <ArrowButton icon={arrowRight} label="Next" onClick={onNext} disabled={nextDisabled} />
    </div>
  )
}
