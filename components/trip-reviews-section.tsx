'use client'

import { useEffect, useState, useMemo, useRef } from 'react'
import { ReviewCard } from '@/components/review-card'
import { Star, MessageSquare, Loader2, ChevronLeft, ChevronRight } from 'lucide-react'

interface ReviewItem {
  _id: string
  name: string
  platform: 'Google' | 'Facebook' | 'Justdial' | 'Wanderphilia'
  rating: number
  comment: string
  createdAt: string
  profilePhotoUrl?: string
  relativeTime?: string
  images?: string[]
  tripSlug?: string | null
  categoryId?: string | null
}

interface TripReviewsSectionProps {
  tripSlug: string
  categoryId: string
  darkTheme?: boolean
}

export function TripReviewsSection({ tripSlug, categoryId, darkTheme = false }: TripReviewsSectionProps) {
  const [reviews, setReviews] = useState<ReviewItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollReviews = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const amount = direction === 'left' ? -380 : 380
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' })
  }

  useEffect(() => {
    async function fetchReviews() {
      try {
        setLoading(true)
        const response = await fetch(`/api/reviews?tripSlug=${tripSlug}&categoryId=${categoryId}`)
        if (!response.ok) {
          throw new Error('Unable to load reviews')
        }
        const data = await response.json()
        setReviews(data)
      } catch (err) {
        setError((err as Error).message)
      } finally {
        setLoading(false)
      }
    }
    fetchReviews()
  }, [tripSlug, categoryId])

  // Compute stats for reviews that match this specific trip
  const reviewStats = useMemo(() => {
    // Separate trip-specific reviews from general reviews
    const specificReviews = reviews.filter(r => r.tripSlug === tripSlug)

    // Fallback to general reviews if no specific reviews exist
    const displayList = specificReviews.length > 0 ? specificReviews : reviews.filter(r => !r.tripSlug)

    if (displayList.length === 0) {
      return { avgRating: '0.0', totalReviews: 0, displayReviews: [], hasSpecific: false }
    }

    const avgRating = (displayList.reduce((sum, r) => sum + r.rating, 0) / displayList.length).toFixed(1)
    const totalReviews = displayList.length
    const displayReviews = displayList.slice(0, 12)

    return {
      avgRating,
      totalReviews,
      displayReviews,
      hasSpecific: specificReviews.length > 0
    }
  }, [reviews, tripSlug])

  if (loading) {
    return (
      <div className={`py-16 text-center flex flex-col items-center justify-center gap-3 ${darkTheme ? 'bg-slate-900/50 border-slate-800 text-slate-400' : 'bg-slate-50/50 border-slate-100/60 text-slate-500'} rounded-3xl border my-8`}>
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="font-bold text-sm">Loading reviews for this package...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-12 text-center bg-rose-950/40 text-rose-400 rounded-3xl border border-rose-900/60 my-8 px-6">
        <p className="font-extrabold mb-1">Failed to load reviews</p>
        <p className="text-xs text-rose-500">{error}</p>
      </div>
    )
  }

  return (
    <section className={`py-16 ${darkTheme ? 'bg-slate-950 border-t border-slate-800/80 text-slate-100' : 'bg-white border-t border-slate-100'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className={`inline-block px-4 py-1.5 rounded-full ${darkTheme ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' : 'bg-yellow-100 text-yellow-700'} font-extrabold text-xs mb-3 uppercase tracking-widest`}>
            ⭐ Traveler Experiences
          </span>
          <h2 className={`text-3xl font-extrabold ${darkTheme ? 'text-white' : 'text-slate-900'} mb-3 tracking-tight`}>
            {reviewStats.hasSpecific ? 'What Our Travelers Say About This Trip' : 'What Our Travelers Say'}
          </h2>
          <p className={`${darkTheme ? 'text-slate-400' : 'text-slate-500'} text-sm max-w-xl mx-auto font-medium`}>
            Real feedback from adventurers who traveled with Wanderphilia.
          </p>

          {reviewStats.totalReviews > 0 ? (
            <div className={`flex items-center justify-center gap-3.5 mt-6 ${darkTheme ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200/50'} border py-3.5 px-6 rounded-2xl w-fit mx-auto shadow-2xs`}>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={`fill-amber-400 text-amber-400 ${i < Math.round(Number(reviewStats.avgRating)) ? 'fill-amber-400 text-amber-400' : darkTheme ? 'text-slate-700' : 'text-slate-200 fill-none'
                      }`}
                  />
                ))}
              </div>
              <div className={`text-left border-l ${darkTheme ? 'border-slate-800' : 'border-slate-200'} pl-3.5`}>
                <p className="text-2xl font-black text-white leading-none">{reviewStats.avgRating}</p>
                <p className={`${darkTheme ? 'text-slate-400' : 'text-slate-400'} text-[10px] font-bold uppercase tracking-wider mt-1`}>
                  {reviewStats.totalReviews} {reviewStats.hasSpecific ? 'Trip Reviews' : 'General Reviews'}
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {reviewStats.totalReviews === 0 ? (
          /* Empty State Review CTA */
          <div className={`text-center py-12 px-6 border-2 border-dashed ${darkTheme ? 'border-slate-800 bg-slate-900/40 text-slate-300' : 'border-slate-200 bg-slate-50/50'} rounded-3xl max-w-xl mx-auto`}>
            <MessageSquare className="w-10 h-10 text-slate-500 mx-auto mb-4" />
            <h3 className={`text-base font-extrabold ${darkTheme ? 'text-white' : 'text-slate-800'} mb-1`}>No reviews for this package yet</h3>
            <p className={`${darkTheme ? 'text-slate-400' : 'text-slate-500'} text-xs font-semibold mb-6 max-w-sm mx-auto`}>
              Did you recently complete this trip? Share your photos and rating with the Wanderphilia community!
            </p>
            <a
              href={`/review?tripSlug=${tripSlug}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-extrabold text-xs rounded-xl hover:bg-primary/95 transition duration-200 shadow-md shadow-primary/10 active:scale-98 cursor-pointer"
            >
              Write First Review
            </a>
          </div>
        ) : (
          /* Horizontal Scrollable Reviews */
          <div>
            <div className="relative">
              {reviewStats.displayReviews.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollReviews('left')}
                    aria-label="Scroll reviews left"
                    className={`hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full items-center justify-center shadow-lg border transition cursor-pointer ${darkTheme ? 'bg-slate-900/90 border-slate-700 text-white hover:bg-slate-800' : 'bg-white/95 border-slate-200 text-slate-800 hover:bg-slate-50'}`}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollReviews('right')}
                    aria-label="Scroll reviews right"
                    className={`hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full items-center justify-center shadow-lg border transition cursor-pointer ${darkTheme ? 'bg-slate-900/90 border-slate-700 text-white hover:bg-slate-800' : 'bg-white/95 border-slate-200 text-slate-800 hover:bg-slate-50'}`}
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              <div
                ref={scrollRef}
                className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
              >
                {reviewStats.displayReviews.map((review) => (
                  <div
                    key={review._id}
                    className="w-[85%] sm:w-[48%] lg:w-[32%] shrink-0 snap-start"
                  >
                    <ReviewCard {...review} darkTheme={darkTheme} />
                  </div>
                ))}
              </div>
            </div>

            {/* General platform ratings footer section */}
            <div className={`mt-12 grid grid-cols-3 gap-3 sm:gap-6 pt-10 border-t ${darkTheme ? 'border-slate-800/80' : 'border-slate-100'} max-w-4xl mx-auto`}>
              {[
                { name: 'Google', rating: '4.9', reviews: 234, color: 'text-red-500', bgColor: darkTheme ? 'bg-slate-900 border-slate-800' : 'bg-red-50/30 border-red-100/60' },
                { name: 'Facebook', rating: '4.8', reviews: 156, color: 'text-blue-400', bgColor: darkTheme ? 'bg-slate-900 border-slate-800' : 'bg-blue-50/30 border-blue-100/60' },
                { name: 'Justdial', rating: '4.9', reviews: 89, color: 'text-orange-400', bgColor: darkTheme ? 'bg-slate-900 border-slate-800' : 'bg-orange-50/30 border-orange-100/60' },
              ].map((platform) => (
                <div key={platform.name} className={`p-4 rounded-xl border text-center ${platform.bgColor}`}>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">{platform.name}</p>
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <span className={`text-xl font-black ${platform.color}`}>{platform.rating}</span>
                    <Star size={14} className="fill-amber-400 text-amber-400 shrink-0" />
                  </div>
                  <p className="text-slate-400 text-[10px] font-semibold">{platform.reviews} reviews</p>
                </div>
              ))}
            </div>

            {/* Write a review CTA button */}
            <div className="mt-10 text-center">
              <a
                href={`/review?tripSlug=${tripSlug}`}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white font-extrabold rounded-full hover:bg-primary/95 transition duration-200 shadow-md shadow-primary/10 active:scale-98 cursor-pointer text-sm"
              >
                Share Your Experience →
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
