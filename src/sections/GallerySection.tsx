import {useCallback, useEffect, useRef, useState} from "react"
import {gallery1, gallery2, gallery3, gallery4} from "../assets"

const GALLERY_PHOTOS = [
  {src: gallery1, alt: "Cheldi & Ng. Ema 1"},
  {src: gallery2, alt: "Cheldi & Ng. Ema 2"},
  {src: gallery3, alt: "Cheldi & Ng. Ema 3"},
  {src: gallery4, alt: "Cheldi & Ng. Ema 4"},
]

const TOTAL = GALLERY_PHOTOS.length

const SLIDES = [
  {...GALLERY_PHOTOS[TOTAL - 1], realIndex: TOTAL - 1, key: "clone-last"},
  ...GALLERY_PHOTOS.map((photo, index) => ({
    ...photo,
    realIndex: index,
    key: `real-${index}`,
  })),
  {...GALLERY_PHOTOS[0], realIndex: 0, key: "clone-first"},
]

const GallerySection = () => {
  const sliderRef = useRef<HTMLDivElement>(null)
  const domIndexRef = useRef(1)
  const scrollTimerRef = useRef<number | null>(null)
  const isJumpingRef = useRef(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const getLeftForDomIndex = (domIndex: number) => {
    const container = sliderRef.current
    if (!container) return 0
    const targetCard = container.children[domIndex] as HTMLElement | undefined
    if (!targetCard) return 0
    return (
      targetCard.offsetLeft -
      (container.clientWidth - targetCard.clientWidth) / 2
    )
  }

  const scrollToDomIndex = useCallback(
    (domIndex: number, behavior: ScrollBehavior = "smooth") => {
      const container = sliderRef.current
      if (!container) return
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, domIndex))
      const left = getLeftForDomIndex(clamped)
      domIndexRef.current = clamped
      setActiveIndex(SLIDES[clamped].realIndex)

      if (behavior === "auto") {
        isJumpingRef.current = true
        container.style.scrollSnapType = "none"
        container.scrollTo({left, behavior: "auto"})
        requestAnimationFrame(() => {
          if (sliderRef.current) {
            sliderRef.current.style.scrollSnapType = ""
          }
          isJumpingRef.current = false
        })
      } else {
        container.scrollTo({left, behavior: "smooth"})
      }
    },
    [],
  )

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      scrollToDomIndex(1, "auto")
    })
    return () => {
      cancelAnimationFrame(id)
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current)
      }
    }
  }, [scrollToDomIndex])

  const handleScroll = () => {
    if (isJumpingRef.current) return
    const container = sliderRef.current
    if (!container) return

    const center = container.scrollLeft + container.clientWidth / 2
    let closestDom = 1
    let minDistance = Infinity

    Array.from(container.children).forEach((child, index) => {
      const el = child as HTMLElement
      const childCenter = el.offsetLeft + el.clientWidth / 2
      const distance = Math.abs(center - childCenter)
      if (distance < minDistance) {
        minDistance = distance
        closestDom = index
      }
    })

    domIndexRef.current = closestDom
    const nextReal = SLIDES[closestDom].realIndex
    if (nextReal !== activeIndex) {
      setActiveIndex(nextReal)
    }

    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current)
    }
    scrollTimerRef.current = window.setTimeout(() => {
      if (domIndexRef.current === 0) {
        scrollToDomIndex(TOTAL, "auto")
      } else if (domIndexRef.current === SLIDES.length - 1) {
        scrollToDomIndex(1, "auto")
      }
    }, 150)
  }

  const handlePrev = () => {
    const nextDom = domIndexRef.current <= 0 ? TOTAL : domIndexRef.current - 1
    scrollToDomIndex(nextDom, "smooth")
  }

  const handleNext = () => {
    const nextDom =
      domIndexRef.current >= SLIDES.length - 1 ? 1 : domIndexRef.current + 1
    scrollToDomIndex(nextDom, "smooth")
  }

  return (
    <div className="w-full bg-white pt-10 pb-2 relative">
      <div className="relative w-full">
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          style={{scrollBehavior: "auto"}}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 px-[6%] py-2"
        >
          {SLIDES.map((slide, domIndex) => {
            const isActive = slide.realIndex === activeIndex
            return (
              <button
                key={slide.key}
                type="button"
                onClick={() => {
                  if (isActive) {
                    setLightboxIndex(slide.realIndex)
                  } else {
                    scrollToDomIndex(domIndex, "smooth")
                  }
                }}
                className={`w-[88%] flex-shrink-0 snap-center overflow-hidden rounded-[22px] bg-base-pink/30 shadow-md transition-all duration-300 outline-none focus:outline-none ${
                  isActive ? "scale-100 opacity-100" : "scale-[0.94] opacity-80"
                }`}
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          aria-label="Foto sebelumnya"
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 text-base-orange shadow-md flex items-center justify-center border border-base-orange/20 active:scale-95 transition"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          aria-label="Foto selanjutnya"
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 text-base-orange shadow-md flex items-center justify-center border border-base-orange/20 active:scale-95 transition"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 mt-4">
        {GALLERY_PHOTOS.map((photo, index) => (
          <button
            key={photo.alt}
            type="button"
            aria-label={`Lihat foto ${index + 1}`}
            onClick={() => scrollToDomIndex(index + 1, "smooth")}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-6 bg-base-orange"
                : "w-2 bg-base-orange/30"
            }`}
          />
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center text-lg"
          >
            &times;
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full flex flex-col items-center gap-3"
          >
            <img
              src={GALLERY_PHOTOS[lightboxIndex].src}
              alt={GALLERY_PHOTOS[lightboxIndex].alt}
              className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <div className="flex items-center gap-4 text-white text-xs">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev !== null ? (prev - 1 + TOTAL) % TOTAL : null,
                  )
                }
                className="px-3 py-1 rounded-full bg-white/15"
              >
                &lsaquo; Prev
              </button>
              <span>
                {lightboxIndex + 1} / {TOTAL}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev !== null ? (prev + 1) % TOTAL : null,
                  )
                }
                className="px-3 py-1 rounded-full bg-white/15"
              >
                Next &rsaquo;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GallerySection
