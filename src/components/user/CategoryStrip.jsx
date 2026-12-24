import { Link, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Beef, Pizza, UtensilsCrossed, Soup, CupSoda, CakeSlice, Cookie, Sparkles } from 'lucide-react'
import { CATEGORIES } from '../../data/restaurants'
import { setFilter } from '../../features/filters/filterSlice'
import { useT } from '../../hooks/useT'

const ICONS = { Sparkles, Beef, Pizza, UtensilsCrossed, Soup, CupSoda, CakeSlice, Cookie }
const LABELS = {
  all: { en: 'All', uz: 'Hammasi', ru: 'Все' },
  Burgers: { en: 'Burgers', uz: 'Burgerlar', ru: 'Бургеры' },
  Pizza: { en: 'Pizza', uz: 'Pitsa', ru: 'Пицца' },
  Uzbek: { en: 'Uzbek', uz: 'O‘zbekcha', ru: 'Узбекская' },
  Asian: { en: 'Asian', uz: 'Osiyo', ru: 'Азиатская' },
  Drinks: { en: 'Drinks', uz: 'Ichimliklar', ru: 'Напитки' },
  Desserts: { en: 'Desserts', uz: 'Shirinliklar', ru: 'Десерты' },
  Sides: { en: 'Sides', uz: 'Qo‘shimchalar', ru: 'Закуски' },
}

export default function CategoryStrip() {
  const dispatch = useDispatch()
  const language = useSelector((state) => state.theme.language)
  const category = useSelector((state) => state.filters.category)
  const t = useT()
  const location = useLocation()

  return (
    <div>
      <h2 className="mb-4 text-lg font-extrabold text-navy-800 dark:text-white">{t('categories')}</h2>
      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {CATEGORIES.map((cat) => {
          const Icon = ICONS[cat.icon] || Sparkles
          const isActive = location.pathname === '/products' && category === cat.id
          const label = LABELS[cat.id]?.[language] || cat.label
          return (
            <Link
              key={cat.id}
              to="/products"
              onClick={() => dispatch(setFilter({ key: 'category', value: cat.id }))}
              className={`flex min-w-[96px] shrink-0 flex-col items-center gap-2 rounded-2xl border px-4 py-4 text-center transition ${
                isActive
                  ? 'border-brand-500 bg-brand-500 text-white shadow-glow'
                  : 'border-slate-100 bg-white text-slate-600 shadow-card hover:border-brand-200 hover:text-brand-500 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-300'
              }`}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs font-bold">{label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
