import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  ArrowLeft, Star, Clock, Heart, ShoppingBag, Store, Tag, Check,
} from 'lucide-react'
import toast from 'react-hot-toast'
import SmartImage from '../../components/common/SmartImage'
import ProductCard from '../../components/common/ProductCard'
import QuantityControl from '../../components/common/QuantityControl'
import ReviewSection from '../../components/user/ReviewSection'
import EmptyState from '../../components/common/EmptyState'
import { addToCart } from '../../features/cart/cartSlice'
import { toggleFavorite } from '../../features/favorites/favoritesSlice'
import { formatPrice, getProductName } from '../../utils/format'
import { usePageTitle } from '../../hooks/usePageTitle'
import { useT } from '../../hooks/useT'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const t = useT()
  const language = useSelector((state) => state.theme.language)
  const product = useSelector((state) => state.products.items.find((p) => p.id === id))
  const products = useSelector((state) => state.products.items)
  const restaurant = useSelector((state) => state.restaurants.items.find((r) => r.id === product?.restaurantId))
  const favorites = useSelector((state) => state.favorites.items)
  const [qty, setQty] = useState(1)
  usePageTitle(product?.name || 'Product')

  if (!product) {
    return (
      <div className="fe-container py-10">
        <EmptyState icon={ShoppingBag} title="Dish not found" description="This item may have been removed from the menu." actionLabel="Browse menu" actionTo="/products" />
      </div>
    )
  }

  const isFavorite = favorites.includes(product.id)
  const similar = products.filter((p) => p.id !== product.id && (p.category === product.category || p.restaurantId === product.restaurantId)).slice(0, 4)
  const discountPercent = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0

  const handleAdd = () => {
    for (let i = 0; i < qty; i += 1) dispatch(addToCart(product.id))
    toast.success(`${qty} × ${getProductName(product, language)} added to cart`)
  }

  return (
    <div className="fe-container py-6 sm:py-8">
      <Link to="/products" className="mb-5 inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-500">
        <ArrowLeft className="h-4 w-4" /> Back to menu
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-card dark:bg-navy-800">
          <SmartImage src={product.image} alt={product.name} className="aspect-[4/3] w-full object-cover" />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-brand-500 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="absolute right-4 top-4 rounded-full bg-navy-900/85 px-3 py-1.5 text-[11px] font-extrabold text-white">
              -{discountPercent}%
            </span>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-extrabold text-brand-500 dark:bg-brand-500/15">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {Number(product.rating || 4.5).toFixed(1)} ({product.reviewsCount || 0} reviews)
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
              <Clock className="h-3.5 w-3.5" /> {product.prepTime || '20 min'}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-800 dark:text-white">
            {getProductName(product, language)}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{product.description}</p>

          {restaurant && (
            <Link
              to={`/restaurants/${restaurant.id}`}
              className="mt-5 inline-flex w-fit items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 transition hover:border-brand-200 dark:border-navy-700 dark:bg-navy-800"
            >
              <SmartImage src={restaurant.image} alt={restaurant.name} className="h-11 w-11 rounded-xl object-cover" />
              <div>
                <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-brand-500"><Store className="h-3 w-3" /> From</p>
                <p className="text-sm font-extrabold text-navy-800 dark:text-white">{restaurant.name}</p>
              </div>
            </Link>
          )}

          <div className="mt-6 flex items-end gap-3">
            <span className="text-3xl font-extrabold text-brand-500">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="pb-1 text-base font-semibold text-slate-400 line-through">{formatPrice(product.oldPrice)}</span>}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityControl quantity={qty} size="lg" onIncrease={() => setQty((n) => n + 1)} onDecrease={() => setQty((n) => Math.max(1, n - 1))} />
            <button type="button" onClick={handleAdd} className="fe-btn-primary flex-1">
              <ShoppingBag className="h-4 w-4" /> {t('addToCart')} · {formatPrice(product.price * qty)}
            </button>
            <button
              type="button"
              onClick={() => { dispatch(toggleFavorite(product.id)); toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites') }}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border transition ${
                isFavorite ? 'border-rose-200 bg-rose-50 text-rose-500 dark:border-rose-500/30 dark:bg-rose-500/10' : 'border-slate-200 text-slate-400 hover:border-rose-200 hover:text-rose-500 dark:border-navy-700'
              }`}
              aria-label="Toggle favorite"
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-rose-500' : ''}`} />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-brand-50/70 p-4 text-xs font-bold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
            <span className="flex items-center gap-2"><Check className="h-4 w-4" /> Earn {formatPrice(Math.round(product.price * 0.05))} cashback</span>
            <span className="flex items-center gap-2"><Tag className="h-4 w-4" /> Freshly prepared</span>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <ReviewSection product={product} />
      </div>

      {similar.length > 0 && (
        <div className="mt-12">
          <h2 className="fe-section-title mb-5">You might also like</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </div>
      )}
    </div>
  )
}
