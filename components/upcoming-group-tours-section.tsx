'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Parachute } from '@/components/parachute-icon'
import { getLowestPriceForTrips } from '@/lib/data'
import { getAllCategories } from '@/lib/trip-categories'
import { sectionMappings } from '@/lib/section-mappings'
import { useAllTrips, filterTripsByCategory } from '@/lib/use-dynamic-trips'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

interface CategorySliderCardProps {
  id: string
  name: string
  image: string
  price: number
  tripCount: number
}

function CategorySliderCard({ id, name, image, price, tripCount }: CategorySliderCardProps) {
  return (
    <Link href={`/trips/${id}`} target="_blank" rel="noopener noreferrer" className="block w-full">
      <div className="group relative overflow-hidden rounded-2xl h-[50vh] md:h-[60vh] cursor-pointer shadow-md hover:shadow-xl transition-all duration-500 w-full hover:-translate-y-1.5 border border-slate-100/50 bg-slate-900">
        {/* Background Image */}
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
        />

        {/* Premium Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Top Badges / Info */}
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-white/90 backdrop-blur-xs text-[#ff5d09] text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
            {tripCount} {tripCount === 1 ? 'Tour' : 'Tours'}
          </span>
        </div>

        {/* Bottom Content Area */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 text-white z-10">
          {/* Glass-styled title block */}
          <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            {/* Title with inline arrow */}
            <h3 className="text-xl md:text-2xl font-black tracking-tight mb-1 group-hover:text-orange-400 transition-colors duration-300 flex items-center gap-1.5">
              {name}
              <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0 inline-block font-normal text-sm md:text-lg">
                →
              </span>
            </h3>

            {/* Pricing */}
            <p className="text-xs md:text-sm text-slate-200/90 font-medium">
              Starting from <span className="font-extrabold text-white text-sm md:text-base">₹{price.toLocaleString('en-IN')}</span>
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export function UpcomingGroupToursSection() {
  const allTrips = useAllTrips()
  const pathname = usePathname()
  const isUpcomingToursPage = pathname === '/upcoming-tours'

  const [isMobile, setIsMobile] = useState(false)
  const [cardsPerView, setCardsPerView] = useState(4)

  const [indiaIndex, setIndiaIndex] = useState(0)
  const [intlIndex, setIntlIndex] = useState(0)
  const [combinedIndex, setCombinedIndex] = useState(0)

  useEffect(() => {
    const update = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      setCardsPerView(mobile ? 1 : 4)
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    setIndiaIndex(0)
    setIntlIndex(0)
    setCombinedIndex(0)
  }, [cardsPerView])

  const allCategories = getAllCategories()

  const indiaAllowed = ['rajasthan', 'spiti', 'himachal', 'meghalaya', 'kashmir', 'leh-ladakh']
  const intlAllowed = ['vietnam', 'thailand', 'bhutan', 'singapore', 'bali', 'sri-lanka']
  const combinedAllowed = ['vietnam', 'thailand', 'rajasthan', 'spiti', 'himachal', 'bhutan', 'meghalaya', 'kashmir', 'leh-ladakh', 'singapore', 'bali', 'sri-lanka']

  const getCategoryDetails = (allowedIds: string[]) => {
    return allowedIds
      .map(id => allCategories.find(c => c.id === id))
      .filter((c): c is typeof allCategories[number] => Boolean(c))
      .map(cat => {
        const categoryTrips = filterTripsByCategory(allTrips, cat.id)
        const price = getLowestPriceForTrips(categoryTrips)
        const liveCount = categoryTrips.length
        const mappingCount = sectionMappings[cat.id]?.available?.length || 0
        return {
          id: cat.id,
          name: cat.name,
          image: cat.image,
          price: price > 0 ? price : 15000,
          tripCount: liveCount > 0 ? liveCount : mappingCount
        }
      })
  }

  const indiaCategories = getCategoryDetails(indiaAllowed)
  const intlCategories = getCategoryDetails(intlAllowed)
  const combinedCategories = getCategoryDetails(combinedAllowed)

  const maxIndia = Math.max(0, indiaCategories.length - cardsPerView)
  const maxIntl = Math.max(0, intlCategories.length - cardsPerView)
  const maxCombined = Math.max(0, combinedCategories.length - cardsPerView)

  return (
    <section className="pt-20 pb-16 md:pt-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="relative text-center mb-6 py-8 overflow-visible">
          {/* Background World Travel Image */}
          <div className="absolute -top-20 md:top-0 left-25 md:-left-25 z-0 pointer-events-none opacity-100">
            <div className="relative w-32 h-32 md:w-76 md:h-76">
              <Image
                src="/images/World-Travel-Background-PNG.png"
                alt="World Travel Background"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Header Content */}
          <div className="relative z-10">
            <span className="z-1000 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
              <Parachute size={15} />
              Limited Spots Available
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Upcoming Group Tours
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Choose a destination to explore our curated upcoming group adventures.
            </p>
          </div>
        </div>

        {!isUpcomingToursPage ? (
          /* ================= HOMEPAGE COMBINED SLIDER ================= */
          <div className="relative px-2">
            {/* Left Button */}
            {!isMobile && combinedCategories.length > cardsPerView && (
              <button
                onClick={() => setCombinedIndex(p => Math.max(p - 1, 0))}
                disabled={combinedIndex === 0}
                className="absolute -left-6 top-1/2 -translate-y-1/2 z-10 bg-white/95 text-slate-800 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition disabled:opacity-40 border border-slate-100 cursor-pointer"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {/* Right Button */}
            {!isMobile && combinedCategories.length > cardsPerView && (
              <button
                onClick={() => setCombinedIndex(p => Math.min(p + 1, maxCombined))}
                disabled={combinedIndex === maxCombined}
                className="absolute -right-6 top-1/2 -translate-y-1/2 z-10 bg-white/95 text-slate-800 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition disabled:opacity-40 border border-slate-100 cursor-pointer"
              >
                <ChevronRight size={24} />
              </button>
            )}

            {isMobile ? (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {combinedCategories.map((cat) => (
                  <div key={cat.id} className="w-[90%] shrink-0">
                    <CategorySliderCard {...cat} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateX(-${combinedIndex * (100 / cardsPerView)}%)`,
                  }}
                >
                  {combinedCategories.map((cat) => (
                    <div key={cat.id} className="flex-shrink-0 basis-1/4 p-2">
                      <CategorySliderCard {...cat} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ================= MAIN PAGE SEPARATED SLIDERS ================= */
          <>
            {/* ================= INDIA ================= */}
            <div className="mb-24">
              {/* Centered Subheading with premium accents */}
              <div className="text-center mb-12 max-w-xl mx-auto">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <div className="w-8 h-0.5 bg-primary/60 rounded-full" />
                  <span className="text-primary font-semibold text-xs tracking-widest uppercase">Explore Domestic</span>
                  <div className="w-8 h-0.5 bg-primary/60 rounded-full" />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900">India Group Tours</h3>
              </div>

              <div className="relative px-2">
                {/* Left Button */}
                {!isMobile && indiaCategories.length > cardsPerView && (
                  <button
                    onClick={() => setIndiaIndex(p => Math.max(p - 1, 0))}
                    disabled={indiaIndex === 0}
                    className="absolute -left-6 top-1/2 -translate-y-1/2 z-10 bg-white/95 text-slate-800 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition disabled:opacity-40 border border-slate-100 cursor-pointer"
                  >
                    <ChevronLeft size={24} />
                  </button>
                )}

                {/* Right Button */}
                {!isMobile && indiaCategories.length > cardsPerView && (
                  <button
                    onClick={() => setIndiaIndex(p => Math.min(p + 1, maxIndia))}
                    disabled={indiaIndex === maxIndia}
                    className="absolute -right-6 top-1/2 -translate-y-1/2 z-10 bg-white/95 text-slate-800 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition disabled:opacity-40 border border-slate-100 cursor-pointer"
                  >
                    <ChevronRight size={24} />
                  </button>
                )}

                {isMobile ? (
                  <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                    {indiaCategories.map((cat) => (
                      <div key={cat.id} className="w-[90%] shrink-0">
                        <CategorySliderCard {...cat} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-hidden">
                    <div
                      className="flex transition-transform duration-500 ease-in-out"
                      style={{
                        transform: `translateX(-${indiaIndex * (100 / cardsPerView)}%)`,
                      }}
                    >
                      {indiaCategories.map((cat) => (
                        <div key={cat.id} className="flex-shrink-0 basis-1/4 p-2">
                          <CategorySliderCard {...cat} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ================= INTERNATIONAL ================= */}
            <div className="mb-16">
              {/* Centered Subheading with premium accents */}
              <div className="text-center mb-12 max-w-xl mx-auto">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <div className="w-8 h-0.5 bg-primary/60 rounded-full" />
                  <span className="text-primary font-semibold text-xs tracking-widest uppercase">Explore Global</span>
                  <div className="w-8 h-0.5 bg-primary/60 rounded-full" />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900">International Group Tours</h3>
              </div>

              <div className="relative px-2">
                {/* Left Button */}
                {!isMobile && intlCategories.length > cardsPerView && (
                  <button
                    onClick={() => setIntlIndex(p => Math.max(p - 1, 0))}
                    disabled={intlIndex === 0}
                    className="absolute -left-6 top-1/2 -translate-y-1/2 z-10 bg-white/95 text-slate-800 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition disabled:opacity-40 border border-slate-100 cursor-pointer"
                  >
                    <ChevronLeft size={24} />
                  </button>
                )}

                {/* Right Button */}
                {!isMobile && intlCategories.length > cardsPerView && (
                  <button
                    onClick={() => setIntlIndex(p => Math.min(p + 1, maxIntl))}
                    disabled={intlIndex === maxIntl}
                    className="absolute -right-6 top-1/2 -translate-y-1/2 z-10 bg-white/95 text-slate-800 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition disabled:opacity-40 border border-slate-100 cursor-pointer"
                  >
                    <ChevronRight size={24} />
                  </button>
                )}

                {isMobile ? (
                  <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                    {intlCategories.map((cat) => (
                      <div key={cat.id} className="w-[90%] shrink-0">
                        <CategorySliderCard {...cat} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-hidden">
                    <div
                      className="flex transition-transform duration-500 ease-in-out"
                      style={{
                        transform: `translateX(-${intlIndex * (100 / cardsPerView)}%)`,
                      }}
                    >
                      {intlCategories.map((cat) => (
                        <div key={cat.id} className="flex-shrink-0 basis-1/4 p-2">
                          <CategorySliderCard {...cat} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* CTA */}
        {!isUpcomingToursPage && (
          <div className="mt-16 text-center">
            <Link
              href="/upcoming-tours"
              className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              View All Upcoming Tours →
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}