import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Plus, Search, Pencil, Trash2, Store, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { addRestaurant, updateRestaurant, deleteRestaurant } from '../../features/restaurants/restaurantsSlice'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import SmartImage from '../../components/common/SmartImage'
import EmptyState from '../../components/common/EmptyState'
import { TableSkeleton } from '../../components/common/Skeletons'
import { formatPrice } from '../../utils/format'
import { useTemporaryLoading } from '../../hooks/useTemporaryLoading'
import { usePageTitle } from '../../hooks/usePageTitle'

const emptyForm = {
  name: '', cuisine: '', description: '', image: '', rating: '4.8', reviews: '0',
  deliveryTime: '25–35 min', deliveryFee: '12000', minOrder: '40000', address: '', badge: '', isOpen: true,
}

export default function AdminRestaurantsPage() {
  usePageTitle('Manage restaurants')
  const dispatch = useDispatch()
  const loading = useTemporaryLoading(240)
  const restaurants = useSelector((state) => state.restaurants.items)
  const products = useSelector((state) => state.products.items)
  const [query, setQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = restaurants.filter((r) => !query.trim() || r.name.toLowerCase().includes(query.toLowerCase()) || r.cuisine.toLowerCase().includes(query.toLowerCase()))

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (r) => {
    setEditing(r)
    setForm({
      name: r.name, cuisine: r.cuisine || '', description: r.description || '', image: r.image || '',
      rating: String(r.rating || 4.8), reviews: String(r.reviews || 0), deliveryTime: r.deliveryTime || '',
      deliveryFee: String(r.deliveryFee || 0), minOrder: String(r.minOrder || 0), address: r.address || '',
      badge: r.badge || '', isOpen: Boolean(r.isOpen),
    })
    setErrors({})
    setModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Restaurant name is required.'
    if (!form.deliveryTime.trim()) next.deliveryTime = 'Delivery time is required.'
    if (form.image && !/^https?:\/\//.test(form.image)) next.image = 'Enter a valid http(s) image URL.'
    setErrors(next)
    if (Object.keys(next).length) return

    const payload = {
      name: form.name.trim(), cuisine: form.cuisine.trim(), description: form.description.trim(),
      image: form.image.trim() || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
      rating: Number(form.rating) || 4.5, reviews: Number(form.reviews) || 0,
      deliveryTime: form.deliveryTime.trim(), deliveryFee: Number(form.deliveryFee) || 0,
      minOrder: Number(form.minOrder) || 0, address: form.address.trim(),
      badge: form.badge.trim() || null, isOpen: form.isOpen,
    }
    if (editing) {
      dispatch(updateRestaurant({ id: editing.id, changes: payload }))
      toast.success('Restaurant updated')
    } else {
      dispatch(addRestaurant(payload))
      toast.success('Restaurant added to the storefront')
    }
    setModalOpen(false)
  }

  return (
    <div>
      <AdminPageHeader
        title="Restaurants management"
        subtitle={`${restaurants.length} partner kitchens · Manage ratings, delivery times and details`}
        action={<button type="button" onClick={openCreate} className="fe-btn-primary text-xs"><Plus className="h-4 w-4" /> Add restaurant</button>}
      />

      <div className="relative mb-5 max-w-md">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search restaurants..." className="fe-input !pl-11" />
      </div>

      {loading ? <TableSkeleton rows={6} /> : filtered.length ? (
        <div className="fe-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:bg-navy-900/50">
                <tr>
                  <th className="px-5 py-3.5">Restaurant</th>
                  <th className="px-5 py-3.5">Cuisine</th>
                  <th className="px-5 py-3.5">Rating</th>
                  <th className="px-5 py-3.5">Delivery</th>
                  <th className="px-5 py-3.5">Dishes</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/70 dark:hover:bg-navy-700/30">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <SmartImage src={r.image} alt={r.name} className="h-11 w-11 shrink-0 rounded-xl object-cover" />
                        <div>
                          <p className="font-extrabold text-navy-800 dark:text-white">{r.name}</p>
                          <p className="text-[11px] text-slate-400">{r.address || 'Tashkent'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{r.cuisine}</td>
                    <td className="px-5 py-3"><span className="inline-flex items-center gap-1 font-bold text-amber-600"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{Number(r.rating).toFixed(1)}</span></td>
                    <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{r.deliveryTime} · {formatPrice(r.deliveryFee)}</td>
                    <td className="px-5 py-3 font-bold text-navy-800 dark:text-white">{products.filter((p) => p.restaurantId === r.id).length}</td>
                    <td className="px-5 py-3 text-right">
                      <div className="inline-flex gap-1">
                        <button type="button" onClick={() => openEdit(r)} className="rounded-lg p-2 text-slate-400 hover:bg-brand-50 hover:text-brand-500 dark:hover:bg-navy-700" aria-label="Edit restaurant"><Pencil className="h-4 w-4" /></button>
                        <button type="button" onClick={() => setDeleteTarget(r)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10" aria-label="Delete restaurant"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState icon={Store} title="No restaurants found" description="Try a different search or add a new restaurant." actionLabel="Add restaurant" onAction={openCreate} />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit restaurant' : 'Add new restaurant'} size="max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="fe-label">Name *</label>
              <input value={form.name} onChange={(e) => setField('name', e.target.value)} className="fe-input" />
              {errors.name && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.name}</p>}
            </div>
            <div>
              <label className="fe-label">Cuisine</label>
              <input value={form.cuisine} onChange={(e) => setField('cuisine', e.target.value)} className="fe-input" placeholder="Uzbek · National" />
            </div>
            <div className="sm:col-span-2">
              <label className="fe-label">Description</label>
              <textarea rows={2} value={form.description} onChange={(e) => setField('description', e.target.value)} className="fe-input resize-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="fe-label">Image URL</label>
              <input value={form.image} onChange={(e) => setField('image', e.target.value)} className="fe-input" placeholder="https://images.unsplash.com/photo-..." />
              {errors.image && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.image}</p>}
            </div>
            <div>
              <label className="fe-label">Rating</label>
              <input type="number" step="0.1" min="1" max="5" value={form.rating} onChange={(e) => setField('rating', e.target.value)} className="fe-input" />
            </div>
            <div>
              <label className="fe-label">Reviews count</label>
              <input type="number" min="0" value={form.reviews} onChange={(e) => setField('reviews', e.target.value)} className="fe-input" />
            </div>
            <div>
              <label className="fe-label">Delivery time *</label>
              <input value={form.deliveryTime} onChange={(e) => setField('deliveryTime', e.target.value)} className="fe-input" placeholder="25–35 min" />
              {errors.deliveryTime && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.deliveryTime}</p>}
            </div>
            <div>
              <label className="fe-label">Delivery fee (UZS)</label>
              <input type="number" min="0" value={form.deliveryFee} onChange={(e) => setField('deliveryFee', e.target.value)} className="fe-input" />
            </div>
            <div>
              <label className="fe-label">Minimum order (UZS)</label>
              <input type="number" min="0" value={form.minOrder} onChange={(e) => setField('minOrder', e.target.value)} className="fe-input" />
            </div>
            <div>
              <label className="fe-label">Badge (optional)</label>
              <input value={form.badge} onChange={(e) => setField('badge', e.target.value)} className="fe-input" placeholder="Top Rated" />
            </div>
            <div className="sm:col-span-2">
              <label className="fe-label">Address</label>
              <input value={form.address} onChange={(e) => setField('address', e.target.value)} className="fe-input" />
            </div>
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-navy-700">
            <button type="button" onClick={() => setModalOpen(false)} className="fe-btn-outline">Cancel</button>
            <button type="submit" className="fe-btn-primary">{editing ? 'Save changes' : 'Create restaurant'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete restaurant?"
        message={`“${deleteTarget?.name}” will be removed. Existing dishes from this kitchen will remain but show no restaurant link.`}
        confirmLabel="Delete restaurant"
        onConfirm={() => {
          dispatch(deleteRestaurant(deleteTarget.id))
          setDeleteTarget(null)
          toast.success('Restaurant deleted')
        }}
      />
    </div>
  )
}
