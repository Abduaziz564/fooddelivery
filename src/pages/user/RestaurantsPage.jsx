import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Search, Store, SlidersHorizontal } from 'lucide-react'
import RestaurantCard from '../../components/common/RestaurantCard'
import EmptyState from '../../components/common/EmptyState'
import { CardGridSkeleton } from '../../components/common/Skeletons'
import { useTemporaryLoading } from '../../hooks/useTemporaryLoading'
import { usePageTitle } from '../../hooks/usePageTitle'
import { useT } from '../../hooks/useT'

export default function RestaurantsPage() {
  usePageTitle('Restaurants')
  const t = useT()
  const loading = useTemporaryLoading(260)
  const restaurants = useSelector((state) => state.restaurants.items)
  const products = useSelector((state) => state.products.items)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('rating')

  const filtered = restaurants
    .filter((r) => {
      const q = query.trim().toLowerCase()
      return !q || r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)
    })
    .sort((a, b) => {
      if (sort === 'rating') return Number(b.rating) - Number(a.rating)
      if (sort === 'delivery') return parseInt(a.deliveryTime, 10) - parseInt(b.deliveryTime, 10)
      if (sort === 'fee') return Number(a.deliveryFee) - Number(b.deliveryFee)
      return 0
    })

  return (
    <div className="fe-container py-8">
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl dark:text-white">{t('restaurants')}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Explore {restaurants.length} partner kitchens delivering to your door</p>
      </div>

      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchRestaurants')}
            className="fe-input !pl-11"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-slate-400" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="fe-input !w-auto !py-3 text-xs font-bold">
            <option value="rating">Top rated</option>
            <option value="delivery">Fastest delivery</option>
            <option value="fee">Lowest delivery fee</option>
          </select>
        </div>
      </div>

      {loading ? <CardGridSkeleton count={6} /> : filtered.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              productCount={products.filter((p) => p.restaurantId === restaurant.id).length}
            />
          ))}
        </div>
      ) : (
        <EmptyState icon={Store} title="No restaurants found" description="Try a different search term or browse all kitchens." actionLabel="Clear search" onAction={() => setQuery('')} />
      )}
    </div>
  )
}
