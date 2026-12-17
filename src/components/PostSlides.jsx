import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'

const ARROW_CLASS =
  'flex h-9 w-9 cursor-pointer items-center justify-center border border-line text-muted transition-colors hover:border-rose hover:text-rose disabled:pointer-events-none disabled:opacity-30'

// A document inside a post: swipe, scroll or use the arrows to flip pages
function PostSlides({ title, slides, pdf }) {
  const { lang } = useLanguage()
  const trackRef = useRef(null)
  const [page, setPage] = useState(0)

  // Set while an arrow click is scrolling, so quick clicks each count
  const targetRef = useRef(null)

  function goTo(index) {
    const track = trackRef.current
    targetRef.current = index
    setPage(index)
    track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' })
  }

  function handleScroll(event) {
    const { scrollLeft, clientWidth } = event.currentTarget
    const position = scrollLeft / clientWidth

    if (targetRef.current !== null) {
      if (Math.abs(position - targetRef.current) < 0.02) targetRef.current = null
      return
    }
    setPage(Math.round(position))
  }

  function releaseTarget() {
    targetRef.current = null
  }

  return (
    <div className="border-y border-line">
      <div>
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onPointerDown={releaseTarget}
          onWheel={releaseTarget}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, index) => (
            <img
              key={slide}
              src={slide}
              alt={`${title} – ${index + 1}/${slides.length}`}
              loading="lazy"
              draggable={false}
              className="aspect-video w-full shrink-0 snap-center bg-placeholder object-contain"
            />
          ))}
        </div>
      </div>

      <div className="h-0.5 bg-line">
        <div
          className="h-full bg-rose transition-[width] duration-300"
          style={{ width: `${((page + 1) / slides.length) * 100}%` }}
        />
      </div>

      <div className="flex items-center justify-between px-4 py-3 text-xs text-muted sm:px-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(page - 1)}
            disabled={page === 0}
            aria-label={lang === 'pt' ? 'Slide anterior' : 'Previous slide'}
            className={ARROW_CLASS}
          >
            <ChevronLeft size={16} strokeWidth={1.75} />
          </button>
          <span className="min-w-10 text-center tabular-nums">
            {page + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(page + 1)}
            disabled={page === slides.length - 1}
            aria-label={lang === 'pt' ? 'Próximo slide' : 'Next slide'}
            className={ARROW_CLASS}
          >
            <ChevronRight size={16} strokeWidth={1.75} />
          </button>
        </div>
        <a
          href={pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 transition-colors hover:text-rose"
        >
          <FileText size={14} strokeWidth={1.75} />
          {lang === 'pt' ? 'Abrir PDF' : 'Open PDF'}
        </a>
      </div>
    </div>
  )
}

export default PostSlides
