// Page dots under a slider on larger screens (phones get arrows): the current slide is a wide pill, the rest are dots.
export default function SliderDots({ count, active, onSelect, className = '' }) {
  return (
    <div className={`flex justify-center gap-[6px] ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Show slide ${i + 1}`}
          aria-current={i === active}
          onClick={() => onSelect(i)}
          className={`h-[6px] cursor-pointer rounded-full transition-all duration-300 ${i === active ? 'w-[30px] bg-white' : 'w-[6px] bg-white/50'}`}
        />
      ))}
    </div>
  )
}
