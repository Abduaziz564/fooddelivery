import { Link } from 'react-router-dom'
import { UtensilsCrossed, MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react'
import { useT } from '../../hooks/useT'

export default function Footer() {
  const t = useT()
  return (
    <footer className="mt-16 border-t border-slate-100 bg-navy-900 text-slate-300 dark:border-navy-800 dark:bg-navy-950">
      <div className="fe-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white">
              <UtensilsCrossed className="h-5 w-5" />
            </span>
            <span className="text-lg font-extrabold text-white">
              Food<span className="text-brand-500">Express</span>
            </span>
          </Link>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Your favorite food from the best local kitchens, delivered hot and fresh in minutes across Tashkent.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-500/10 px-3 py-1.5 text-[11px] font-bold text-brand-400">
            <ShieldCheck className="h-3.5 w-3.5" /> Frontend demo experience
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-extrabold text-white">Explore</h4>
          <ul className="space-y-2.5 text-xs font-medium">
            <li><Link to="/restaurants" className="hover:text-brand-400">{t('restaurants')}</Link></li>
            <li><Link to="/products" className="hover:text-brand-400">{t('products')}</Link></li>
            <li><Link to="/favorites" className="hover:text-brand-400">{t('favorites')}</Link></li>
            <li><Link to="/orders" className="hover:text-brand-400">{t('orders')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-extrabold text-white">Account</h4>
          <ul className="space-y-2.5 text-xs font-medium">
            <li><Link to="/login" className="hover:text-brand-400">{t('login')}</Link></li>
            <li><Link to="/register" className="hover:text-brand-400">{t('register')}</Link></li>
            <li><Link to="/profile" className="hover:text-brand-400">{t('profile')}</Link></li>
            <li><Link to="/cart" className="hover:text-brand-400">{t('cart')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-extrabold text-white">Contact</h4>
          <ul className="space-y-3 text-xs font-medium text-slate-400">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-500" /> Tashkent, Uzbekistan</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-500" /> +998 71 200 00 00</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand-500" /> hello@foodexpress.uz</li>
            <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-500" /> 24 / 7 Delivery</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-[11px] text-slate-500">
        © {new Date().getFullYear()} FoodExpress. Demo authentication only — not production security.
      </div>
    </footer>
  )
}
