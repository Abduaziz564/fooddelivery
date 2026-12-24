import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import ProductCard from '../../components/common/ProductCard'
import EmptyState from '../../components/common/EmptyState'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { clearFavorites } from '../../features/favorites/favoritesSlice'
import { usePageTitle } from '../../hooks/usePageTitle'
import { useT } from '../../hooks/useT'

export default function FavoritesPage() {
  usePageTitle('Favorites')
  const t = useT()
  const dispatch = useDispatch()
  const favoriteIds = useSelector((state) => state.favorites.items)
  const products = useSelector((state) => state.products.items)
  const favorites = products.filter((p) => favoriteIds.includes(p.id))
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <div className="fe-container py-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl dark:text-white">{t('favorites')}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{favorites.length} saved {favorites.length === 1 ? 'dish' : 'dishes'}</p>
        </div>
        {favorites.length > 0 && (
          <button type="button" onClick={() => setConfirmOpen(true)} className="fe-btn-outline !text-rose-500 !py-2.5 text-xs">
            <Trash2 className="h-4 w-4" /> Clear all
          </button>
        )}
      </div>

      {favorites.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <EmptyState icon={Heart} title={t('emptyFavorites')} description="Tap the heart on any dish to save it here for later." actionLabel="Explore menu" actionTo="/products" />
      )}

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Clear all favorites?"
        message="This will remove every dish from your favorites list."
        confirmLabel="Clear all"
        onConfirm={() => {
          dispatch(clearFavorites())
          setConfirmOpen(false)
          toast.success('Favorites cleared')
        }}
      />
    </div>
  )
}
