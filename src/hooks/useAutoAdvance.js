import { useEffect, useRef, useState } from 'react'

// Calls `advance` every `delay` ms. Pauses while a mouse is over the slider,
// while it has keyboard focus or is being touched, while the tab is hidden, and
// never runs for people who asked for reduced motion. Spread the returned
// handlers on the slider's wrapper.
export default function useAutoAdvance(advance, delay = 3000) {
  const [paused, setPaused] = useState(false)
  const saved = useRef(advance)
  saved.current = advance

  useEffect(() => {
    if (paused) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (!document.hidden) saved.current()
    }, delay)
    return () => clearInterval(id)
  }, [paused, delay])

  const pause = () => setPaused(true)
  const resume = () => setPaused(false)
  // Phones fake a mouseenter on tap with no mouseleave after it, and tapping a
  // dot focuses it, so only a real mouse or keyboard focus counts here.
  return {
    onPointerEnter: (e) => e.pointerType === 'mouse' && pause(),
    onPointerLeave: (e) => e.pointerType === 'mouse' && resume(),
    onFocus: (e) => e.target.matches?.(':focus-visible') && pause(),
    onBlur: resume,
    onTouchStart: pause,
    onTouchEnd: resume,
  }
}

// One step forward along a horizontal scroll track, back to the start after the last card.
export function scrollTrackForward(el, step) {
  if (!el) return
  if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' })
  else el.scrollBy({ left: step, behavior: 'smooth' })
}
