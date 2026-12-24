import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Home, Store, UtensilsCrossed, Heart, ShoppingBag } from 'lucide-react'
import { selectCartTotals } from '../../features/cart/cartSlice'
import { useT } from '../../hooks/useT'

export default function BottomNav() {
  const t = useT()
  const { totalQuantity } = useSelector(selectCartTotals)
  const favoritesCount = useSelector((state) => state.favorites.items.length)
  const items = [
    { to: '/', label: t('home'), icon: Home, end: true },
    { to: '/restaurants', label: t('restaurants'), icon: Store },
    { to: '/products', label: t('products'), icon: UtensilsCrossed },
    { to: '/favorites', label: t('favorites'), icon: Heart, count: favoritesCount },
    { to: '/cart', label: t('cart'), icon: ShoppingBag, count: totalQuantity },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-100 bg-white/95 backdrop-blur-xl dark:border-navy-800 dark:bg-navy-900/95 md:hidden">
      <div className="flex items-center justify-around px-1 py-2">
        {items.map(({ to, label, icon: Icon, count, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[10px] font-bold transition ${
                isActive ? 'text-brand-500' : 'text-slate-400 dark:text-slate-500'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
            {count > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-500 px-1 text-[9px] font-extrabold text-white">
                {count}
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
