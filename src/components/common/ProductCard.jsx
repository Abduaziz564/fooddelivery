import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, Plus, Clock, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { addToCart, increaseQuantity, decreaseQuantity } from '../../features/cart/cartSlice'
import { toggleFavorite } from '../../features/favorites/favoritesSlice'
import { formatPrice, getProductName } from '../../utils/format'
import SmartImage from './SmartImage'
import QuantityControl from './QuantityControl'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const language = useSelector((state) => state.theme.language)
  const favorites = useSelector((state) => state.favorites.items)
  const cartItems = useSelector((state) => state.cart.items)
  const restaurant = useSelector((state) => state.restaurants.items.find((r) => r.id === product.restaurantId))
  const isFavorite = favorites.includes(product.id)
  const cartItem = cartItems.find((i) => i.productId === product.id)
  const quantity = cartItem?.quantity || 0

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(addToCart(product.id))
    toast.success(`${getProductName(product, language)} added to cart`)
  }

  const handleFavorite = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(toggleFavorite(product.id))
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites')
  }

  return (
    <article className="fe-card fe-card-hover group flex flex-col overflow-hidden">
      <Link to={`/products/${product.id}`} className="relative block h-44 overflow-hidden bg-slate-100 dark:bg-navy-700">
        <SmartImage
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-500 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={handleFavorite}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-110 ${
            isFavorite ? 'text-rose-500' : 'text-slate-500'
          }`}
          aria-label="Toggle favorite"
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
        </button>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-navy-900/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
          <Clock className="h-3 w-3" /> {product.prepTime || '20 min'}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-bold uppercase tracking-wider text-brand-500">
            {restaurant?.name || product.category}
          </span>
          <span className="inline-flex items-center gap-0.5 text-xs font-bold text-navy-700 dark:text-slate-200">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {Number(product.rating || 4.5).toFixed(1)}
          </span>
        </div>
        <Link to={`/products/${product.id}`}>
          <h3 className="line-clamp-1 text-[15px] font-extrabold text-navy-800 transition group-hover:text-brand-500 dark:text-white">
            {getProductName(product, language)}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {product.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <p className="text-base font-extrabold text-navy-800 dark:text-white">{formatPrice(product.price)}</p>
            {product.oldPrice && (
              <p className="text-xs font-medium text-slate-400 line-through">{formatPrice(product.oldPrice)}</p>
            )}
          </div>
          {quantity > 0 ? (
            <QuantityControl
              quantity={quantity}
              onIncrease={() => dispatch(increaseQuantity(product.id))}
              onDecrease={() => dispatch(decreaseQuantity(product.id))}
            />
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white shadow-glow transition hover:bg-brand-600 active:scale-95"
              aria-label="Add to cart"
            >
              <Plus className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
