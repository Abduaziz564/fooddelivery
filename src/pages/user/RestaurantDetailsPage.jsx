import { useParams, Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ArrowLeft, Star, Clock, Bike, MapPin, ShieldCheck, UtensilsCrossed } from 'lucide-react'
import SmartImage from '../../components/common/SmartImage'
import ProductCard from '../../components/common/ProductCard'
import EmptyState from '../../components/common/EmptyState'
import { CardGridSkeleton } from '../../components/common/Skeletons'
import { useTemporaryLoading } from '../../hooks/useTemporaryLoading'
import { usePageTitle } from '../../hooks/usePageTitle'
import { formatPrice } from '../../utils/format'

export default function RestaurantDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  usePageTitle('Restaurant')
  const loading = useTemporaryLoading(260, [id])
  const restaurant = useSelector((state) => state.restaurants.items.find((r) => r.id === id))
  const products = useSelector((state) => state.products.items)
  const restaurantProducts = products.filter((p) => p.restaurantId === id)
  const categories = [...new Set(restaurantProducts.map((p) => p.category))]

  if (!restaurant) {
    return (
      <div className="fe-container py-10">
        <EmptyState icon={MapPin} title="Restaurant not found" description="This restaurant may have been removed." actionLabel="Back to restaurants" actionTo="/restaurants" />
      </div>
    )
  }

  return (
    <div className="fe-container py-6 sm:py-8">
      <button type="button" onClick={() => navigate(-1)} className="mb-4 inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-500">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="relative mb-8 overflow-hidden rounded-3xl bg-navy-900">
        <SmartImage src={restaurant.image} alt={restaurant.name} className="h-56 w-full object-cover opacity-50 sm:h-72" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/70 to-navy-900/20" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" /> Verified kitchen
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{restaurant.name}</h1>
          <p className="mt-1 text-sm font-semibold text-brand-300">{restaurant.cuisine}</p>
          <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">{restaurant.description}</p>
          <div className="mt-5 flex flex-wrap gap-4 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {Number(restaurant.rating).toFixed(1)} ({restaurant.reviews} reviews)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              <Clock className="h-4 w-4 text-brand-400" /> {restaurant.deliveryTime}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              <Bike className="h-4 w-4 text-brand-400" /> {formatPrice(restaurant.deliveryFee)} delivery
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              <MapPin className="h-4 w-4 text-brand-400" /> {restaurant.address}
            </span>
          </div>
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="fe-section-title">Menu</h2>
          <p className="mt-1 text-xs text-slate-400">{restaurantProducts.length} dishes available · Min. order {formatPrice(restaurant.minOrder)}</p>
        </div>
        <Link to="/products" className="text-xs font-bold text-brand-500 hover:underline">Browse all dishes</Link>
      </div>

      {categories.length > 0 && (
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <a
              key={cat}
              href={`#${cat.toLowerCase()}`}
              className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition hover:border-brand-500 hover:text-brand-500 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-300"
            >
              {cat}
            </a>
          ))}
        </div>
      )}

      {loading ? <CardGridSkeleton count={4} /> : categories.length ? (
        <div className="space-y-9">
          {categories.map((cat) => (
            <section key={cat} id={cat.toLowerCase()} className="scroll-mt-24">
              <h3 className="mb-4 text-base font-extrabold text-navy-800 dark:text-white">{cat}</h3>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {restaurantProducts.filter((p) => p.category === cat).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <EmptyState icon={UtensilsCrossed} title="No dishes available" description="This kitchen hasn't added dishes yet." actionLabel="Explore other restaurants" actionTo="/restaurants" />
      )}
    </div>
  )
}
