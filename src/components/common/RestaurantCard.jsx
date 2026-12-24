import { Link } from 'react-router-dom'
import { Star, Clock, Bike, ArrowUpRight } from 'lucide-react'
import SmartImage from './SmartImage'
import { formatPrice } from '../../utils/format'

export default function RestaurantCard({ restaurant, productCount }) {
  return (
    <Link
      to={`/restaurants/${restaurant.id}`}
      className="fe-card fe-card-hover group flex flex-col overflow-hidden"
    >
      <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-navy-700">
        <SmartImage
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {restaurant.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-navy-900/85 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-sm">
            {restaurant.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-extrabold text-navy-800 shadow-sm">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {Number(restaurant.rating || 4.5).toFixed(1)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-extrabold text-navy-800 transition group-hover:text-brand-500 dark:text-white">
            {restaurant.name}
          </h3>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-brand-500" />
        </div>
        <p className="mt-0.5 text-xs font-semibold text-brand-500">{restaurant.cuisine}</p>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {restaurant.description}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-500 dark:border-navy-700 dark:text-slate-400">
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-brand-500" /> {restaurant.deliveryTime}</span>
          <span className="inline-flex items-center gap-1"><Bike className="h-3.5 w-3.5 text-brand-500" /> {restaurant.deliveryFee ? formatPrice(restaurant.deliveryFee) : 'Free'}</span>
          {productCount !== undefined && <span className="ml-auto font-bold text-navy-700 dark:text-slate-200">{productCount} items</span>}
        </div>
      </div>
    </Link>
  )
}
