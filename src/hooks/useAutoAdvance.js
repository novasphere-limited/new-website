import { useEffect, useRef, useState } from 'react'

// Calls `advance` every `delay` ms. Pauses while the pointer is over the
// slider, while it has focus or is being touched, while the tab is hidden, and
// never runs for people who asked for reduced motion. Spread the returned
// handlers on the slider's wrapper.
export default function useAutoAdvance(advance, delay = 4500) {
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
  return {
    onMouseEnter: pause,
    onMouseLeave: resume,
    onFocus: pause,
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
