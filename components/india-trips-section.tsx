'use client'

import { useState, useEffect } from 'react'
import { Trip, getLowestPriceForTrips } from '@/lib/data'
import { sectionMappings } from '@/lib/section-mappings'
import { useAllTrips, filterTripsByCategory } from '@/lib/use-dynamic-trips'

function getCheapestPriceForCategory(allTrips: Trip[], categoryId: string, fallbackPrice: number): number {
  const activeTrips = filterTripsByCategory(allTrips, categoryId);
  const price = getLowestPriceForTrips(activeTrips);
  return price > 0 ? price : fallbackPrice;
}
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface TripTypeCardProps {
  title: string
  image: string
  region?: string
  price: number
  tripCount: number
}

function RegionCard({ title, image, price, region, tripCount }: TripTypeCardProps) {
  const categoryId = (region || title).toLowerCase().replace(/\s+/g, '-')

  return (
    <Link href={`/trips/${categoryId}`} target="_blank" rel="noopener noreferrer" className="block w-full">
      <div className="group relative overflow-hidden rounded-2xl h-[50vh] md:h-[60vh] cursor-pointer shadow-md hover:shadow-xl transition-all duration-500 w-full hover:-translate-y-1.5 border border-slate-100/50 bg-slate-900">
        {/* Background Image */}
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
        />

        {/* Premium Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Top Badges / Info */}
        {tripCount > 0 && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-white/90 backdrop-blur-xs text-[#ff5d09] text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
              {tripCount} {tripCount === 1 ? 'Tour' : 'Tours'}
            </span>
          </div>
        )}

        {/* Bottom Content Area */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 text-white z-10">
          {/* Glass-styled title block */}
          <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            {/* Title with inline arrow */}
            <h3 className="text-xl md:text-2xl font-black tracking-tight mb-1 group-hover:text-orange-400 transition-colors duration-300 flex items-center gap-1.5">
              {title}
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

export function IndiaTripsSection() {
  const allTrips = useAllTrips()
  const [isMobile, setIsMobile] = useState(false)
  const [cardsPerView, setCardsPerView] = useState(4)
  const [index, setIndex] = useState(0)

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
    setIndex(0)
  }, [cardsPerView])

  const getCount = (categoryId: string) => {
    const liveCount = filterTripsByCategory(allTrips, categoryId).length
    if (liveCount > 0) return liveCount
    return sectionMappings[categoryId]?.available?.length || 0
  }

  const indiaRegions = [
    { title: 'Rajasthan', region: 'Rajasthan', image: '/images/Rajasthan/rajasthan1.jpeg', price: getCheapestPriceForCategory(allTrips, 'rajasthan', 19000), tripCount: getCount('rajasthan') },
    { title: 'Spiti', region: 'Spiti', image: '/images/spiti-valley.jpg', price: getCheapestPriceForCategory(allTrips, 'spiti', 24499), tripCount: getCount('spiti') },
    { title: 'Himachal', region: 'Himachal', image: '/images/himachal.jpg', price: getCheapestPriceForCategory(allTrips, 'himachal', 6999), tripCount: getCount('himachal') },
    { title: 'Meghalaya', region: 'Meghalaya', image: '/images/meghalaya.jpg', price: getCheapestPriceForCategory(allTrips, 'meghalaya', 18999), tripCount: getCount('meghalaya') },
    { title: 'Kashmir', region: 'Kashmir', image: '/images/kashmir.jpg', price: getCheapestPriceForCategory(allTrips, 'kashmir', 24499), tripCount: getCount('kashmir') },
    { title: 'Sikkim', region: 'Sikkim', image: '/images/sikkim.png', price: getCheapestPriceForCategory(allTrips, 'sikkim', 21999), tripCount: getCount('sikkim') },
    { title: 'Ladakh', region: 'Leh Ladakh', image: '/images/leh-ladakh.jpg', price: getCheapestPriceForCategory(allTrips, 'leh-ladakh', 15800), tripCount: getCount('leh-ladakh') },
  ]

  const maxIndex = Math.max(0, indiaRegions.length - cardsPerView)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="india-trips" className="mb-20 text-center scroll-mt-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-10">India Trips</h2>

          <div className="relative">
            {isMobile ? (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {indiaRegions.map((item) => (
                  <div key={item.region} className="w-[90%] shrink-0">
                    <RegionCard {...item} />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <button
                  onClick={() => setIndex((p) => Math.max(p - 1, 0))}
                  disabled={index === 0}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition disabled:opacity-40"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={() => setIndex((p) => Math.min(p + 1, maxIndex))}
                  disabled={index === maxIndex}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition disabled:opacity-40"
                >
                  <ChevronRight size={20} />
                </button>

                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{
                      transform: `translateX(-${index * (100 / cardsPerView)}%)`,
                    }}
                  >
                    {indiaRegions.map((item) => (
                      <div key={item.region} className="shrink-0 basis-1/4 p-2">
                        <RegionCard {...item} />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
