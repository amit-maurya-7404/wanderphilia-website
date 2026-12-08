'use client'

import { useState, useEffect, useRef } from 'react'
import { blogs } from '@/lib/data'
import { BlogCard } from '@/components/blog-card'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function BlogsPreviewSection() {
  const [index, setIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const mobileTrackRef = useRef<HTMLDivElement>(null)

  const cardsPerView = 3
  const maxIndex = Math.max(0, blogs.length - cardsPerView)

  useEffect(() => {
    const update = () => {
      setIsMobile(window.innerWidth < 768)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    if (isPaused || blogs.length <= 1) return

    const timer = setInterval(() => {
      if (isMobile) {
        const el = mobileTrackRef.current
        if (!el) return
        const step = 322 // card width (290) + gap (32)
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
        el.scrollTo({
          left: atEnd ? 0 : el.scrollLeft + step,
          behavior: 'smooth',
        })
      } else {
        setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
      }
    }, 2000)

    return () => clearInterval(timer)
  }, [isPaused, isMobile, maxIndex])

  const nextSlide = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  return (
    <section className="py-16 md:py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            📚 Travel Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Latest Travel Blogs
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover inspiring travel stories, local tips, and hidden gems from our community.
          </p>
        </div>

        {/* SLIDER */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* LEFT ARROW */}
          <button
            type="button"
            aria-label="Previous blogs"
            onClick={prevSlide}
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-md w-10 h-10 rounded-full items-center justify-center shadow-md border border-slate-200 hover:scale-110 transition text-slate-800"
          >
            <ChevronLeft size={20} />
          </button>

          {/* RIGHT ARROW */}
          <button
            type="button"
            aria-label="Next blogs"
            onClick={nextSlide}
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-md w-10 h-10 rounded-full items-center justify-center shadow-md border border-slate-200 hover:scale-110 transition text-slate-800"
          >
            <ChevronRight size={20} />
          </button>

          {/* TRACK */}
          <div
            ref={mobileTrackRef}
            className="overflow-x-auto md:overflow-hidden pb-6 md:py-4 md:-mx-4 scrollbar-hide"
          >
            <div
              className="flex gap-6 md:gap-0 transition-transform duration-500 ease-in-out"
              style={
                isMobile
                  ? undefined
                  : {
                      transform: `translateX(-${index * (100 / cardsPerView)}%)`,
                    }
              }
            >
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="w-[290px] shrink-0 md:w-auto md:min-w-0 md:basis-1/3 md:px-4"
                >
                  <BlogCard {...blog} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="/blog"
            className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-colors"
          >
            Read More Articles →
          </a>
        </div>
      </div>
    </section>
  )
}
