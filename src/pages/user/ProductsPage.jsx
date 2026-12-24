import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, RotateCcw, UtensilsCrossed } from 'lucide-react'
import { CATEGORIES } from '../../data/restaurants'
import { setFilter, resetFilters } from '../../features/filters/filterSlice'
import ProductCard from '../../components/common/ProductCard'
import EmptyState from '../../components/common/EmptyState'
import RandomFoodPicker from '../../components/user/RandomFoodPicker'
import { CardGridSkeleton } from '../../components/common/Skeletons'
import { useTemporaryLoading } from '../../hooks/useTemporaryLoading'
import { usePageTitle } from '../../hooks/usePageTitle'
import { useT } from '../../hooks/useT'
import { formatPrice } from '../../utils/format'

export default function ProductsPage() {
  usePageTitle('Menu')
  const t = useT()
  const dispatch = useDispatch()
  const [params] = useSearchParams()
  const loading = useTemporaryLoading(260)
  const filters = useSelector((state) => state.filters)
  const products = useSelector((state) => state.products.items)
  const restaurants = useSelector((state) => state.restaurants.items)

  useEffect(() => {
    const q = params.get('q')
    const cat = params.get('category')
    const rest = params.get('restaurant')
    if (q !== null) dispatch(setFilter({ key: 'search', value: q }))
    if (cat !== null) dispatch(setFilter({ key: 'category', value: cat }))
    if (rest !== null) dispatch(setFilter({ key: 'restaurantId', value: rest }))
  }, [params, dispatch])

  const filtered = products
    .filter((p) => {
      const q = filters.search.trim().toLowerCase()
      const matchSearch = !q || p.name.toLowerCase().includes(q) || (p.nameUz || '').toLowerCase().includes(q) ||
        (p.nameRu || '').toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      const matchCategory = filters.category === 'all' || p.category === filters.category
      const matchRestaurant = filters.restaurantId === 'all' || p.restaurantId === filters.restaurantId
      const matchPrice = p.price >= filters.minPrice && p.price <= filters.maxPrice
      return matchSearch && matchCategory && matchRestaurant && matchPrice
    })
    .sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price
      if (filters.sortBy === 'price-desc') return b.price - a.price
      if (filters.sortBy === 'rating') return (b.rating || 0) - (a.rating || 0)
      if (filters.sortBy === 'newest') return b.id.localeCompare(a.id)
      return Number(Boolean(b.popular)) - Number(Boolean(a.popular)) || (b.rating || 0) - (a.rating || 0)
    })

  return (
    <div className="fe-container py-8">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl dark:text-white">{t('products')}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{products.length} delicious dishes from {restaurants.length} kitchens</p>
        </div>
        <RandomFoodPicker />
      </div>

      <div className="fe-card mb-7 space-y-5 p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={filters.search}
              onChange={(e) => dispatch(setFilter({ key: 'search', value: e.target.value }))}
              placeholder={t('searchProducts')}
              className="fe-input !pl-11"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-slate-400" />
            <select
              value={filters.sortBy}
              onChange={(e) => dispatch(setFilter({ key: 'sortBy', value: e.target.value }))}
              className="fe-input !w-auto min-w-[150px] text-xs font-bold"
            >
              <option value="popular">Most popular</option>
              <option value="rating">Top rated</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => dispatch(setFilter({ key: 'category', value: cat.id }))}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                filters.category === cat.id
                  ? 'bg-brand-500 text-white shadow-glow'
                  : 'bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-500 dark:bg-navy-700 dark:text-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 border-t border-slate-100 pt-4 dark:border-navy-700 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="fe-label">Restaurant</label>
            <select
              value={filters.restaurantId}
              onChange={(e) => dispatch(setFilter({ key: 'restaurantId', value: e.target.value }))}
              className="fe-input !py-2.5 text-xs font-bold"
            >
              <option value="all">All restaurants</option>
              {restaurants.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>
          <div>
            <label className="fe-label">Max price · {formatPrice(filters.maxPrice)}</label>
            <input
              type="range"
              min={10000}
              max={300000}
              step={5000}
              value={filters.maxPrice}
              onChange={(e) => dispatch(setFilter({ key: 'maxPrice', value: Number(e.target.value) }))}
              className="mt-3 w-full accent-brand-500"
            />
          </div>
          <div className="flex items-end">
            <button type="button" onClick={() => dispatch(resetFilters())} className="fe-btn-outline w-full !py-2.5 text-xs">
              <RotateCcw className="h-4 w-4" /> Reset filters
            </button>
          </div>
        </div>
      </div>

      <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
        {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'} found
      </p>

      {loading ? <CardGridSkeleton count={8} /> : filtered.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <EmptyState
          icon={UtensilsCrossed}
          title="No dishes match your filters"
          description="Try lowering the max price, switching category, or clearing the search."
          actionLabel="Reset filters"
          onAction={() => dispatch(resetFilters())}
        />
      )}
    </div>
  )
}
