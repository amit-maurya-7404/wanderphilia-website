import { trips, getLowestPriceForTrips } from './data'

export interface Category {
  id: string
  name: string
  image: string
  tripType: 'India' | 'International'
}

// Canonical 13 active website destinations (7 India + 6 International).
// Manual-itinerary-only destinations and unlaunched placeholders are intentionally excluded.
export const WEBSITE_CATEGORIES: Category[] = [
  { id: 'vietnam', name: 'Vietnam', image: '/images/vietnam.png', tripType: 'International' },
  { id: 'thailand', name: 'Thailand', image: '/images/thailand.jpg', tripType: 'International' },
  { id: 'rajasthan', name: 'Rajasthan', image: '/images/Rajasthan/rajasthan1.jpeg', tripType: 'India' },
  { id: 'spiti', name: 'Spiti', image: '/images/spiti-valley.jpg', tripType: 'India' },
  { id: 'himachal', name: 'Himachal', image: '/images/himachal.jpg', tripType: 'India' },
  { id: 'bhutan', name: 'Bhutan', image: '/images/Bhutan_cat.jpg', tripType: 'International' },
  { id: 'meghalaya', name: 'Meghalaya', image: '/images/meghalaya.jpg', tripType: 'India' },
  { id: 'kashmir', name: 'Kashmir', image: '/images/kashmir.jpg', tripType: 'India' },
  { id: 'sikkim', name: 'Sikkim', image: '/images/sikkim.png', tripType: 'India' },
  { id: 'leh-ladakh', name: 'Ladakh', image: '/images/leh-ladakh.jpg', tripType: 'India' },
  { id: 'singapore', name: 'Singapore', image: '/images/singapore.png', tripType: 'International' },
  { id: 'bali', name: 'Bali', image: '/images/bali.jpg', tripType: 'International' },
  { id: 'sri-lanka', name: 'Sri Lanka', image: '/images/srilanka/hero.jpg', tripType: 'International' },
]

export const getAllCategories = (): Category[] => {
  return WEBSITE_CATEGORIES
}

// Get categories by trip type (India or International)
export const getCategoriesByType = (type: 'India' | 'International'): Category[] => {
  return WEBSITE_CATEGORIES.filter(cat => cat.tripType === type)
}

// Get categories for a given list of trip IDs with lowest price and trip count
export const getCategoriesForTripIds = (tripIds: string[]) => {
  const matchingTrips = trips.filter(t => tripIds.includes(t.id))
  const uniqueCategoryNames = Array.from(new Set(matchingTrips.map(t => t.category.trim())))
  const allCategories = getAllCategories()

  return allCategories
    .filter(cat =>
      uniqueCategoryNames.some(name =>
        name.toLowerCase() === cat.name.toLowerCase() ||
        cat.id === name.toLowerCase().replace(/\s+/g, '-')
      )
    )
    .map(cat => {
      const categoryTrips = trips.filter(t =>
        t.category.trim().toLowerCase() === cat.name.toLowerCase() ||
        t.category.trim().toLowerCase() === cat.id
      )
      const price = getLowestPriceForTrips(categoryTrips)
      return {
        id: cat.id,
        name: cat.name,
        image: cat.image,
        price: price > 0 ? price : 15000,
        tripCount: categoryTrips.length
      }
    })
}