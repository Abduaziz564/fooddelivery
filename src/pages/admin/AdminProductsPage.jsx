import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Plus, Search, Pencil, Trash2, UtensilsCrossed, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { addProduct, updateProduct, deleteProduct } from '../../features/products/productsSlice'
import { CATEGORIES } from '../../data/restaurants'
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
  name: '', nameUz: '', nameRu: '', description: '', price: '', oldPrice: '',
  category: 'Burgers', restaurantId: 'r1', image: '', prepTime: '20 min',
  badge: '', rating: '4.8', popular: false,
}

export default function AdminProductsPage() {
  usePageTitle('Manage products')
  const dispatch = useDispatch()
  const loading = useTemporaryLoading(240)
  const products = useSelector((state) => state.products.items)
  const restaurants = useSelector((state) => state.restaurants.items)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = products.filter((p) => {
    const q = query.trim().toLowerCase()
    return (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) &&
      (category === 'all' || p.category === category)
  })

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const openCreate = () => {
    setEditing(null)
    setForm({ ...emptyForm, restaurantId: restaurants[0]?.id || '' })
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (product) => {
    setEditing(product)
    setForm({
      name: product.name || '', nameUz: product.nameUz || '', nameRu: product.nameRu || '',
      description: product.description || '', price: String(product.price || ''),
      oldPrice: product.oldPrice ? String(product.oldPrice) : '',
      category: product.category || 'Burgers', restaurantId: product.restaurantId || '',
      image: product.image || '', prepTime: product.prepTime || '20 min',
      badge: product.badge || '', rating: String(product.rating || 4.8), popular: Boolean(product.popular),
    })
    setErrors({})
    setModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Product name is required.'
    if (!Number(form.price) || Number(form.price) <= 0) next.price = 'Enter a valid price.'
    if (!form.restaurantId) next.restaurantId = 'Select a restaurant.'
    if (form.image && !/^https?:\/\//.test(form.image)) next.image = 'Image must be a valid http(s) URL.'
    setErrors(next)
    if (Object.keys(next).length) return

    const payload = {
      name: form.name.trim(),
      nameUz: form.nameUz.trim(),
      nameRu: form.nameRu.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      category: form.category,
      restaurantId: form.restaurantId,
      image: form.image.trim() || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      prepTime: form.prepTime.trim() || '20 min',
      badge: form.badge.trim() || null,
      rating: Number(form.rating) || 4.8,
      popular: form.popular,
    }
    if (editing) {
      dispatch(updateProduct({ id: editing.id, changes: payload }))
      toast.success('Product updated — customer catalog refreshed')
    } else {
      dispatch(addProduct(payload))
      toast.success('Product created — now live in the customer catalog!')
    }
    setModalOpen(false)
  }

  return (
    <div>
      <AdminPageHeader
        title="Products management"
        subtitle={`${products.length} dishes across ${restaurants.length} restaurants · Changes appear instantly in the storefront`}
        action={<button type="button" onClick={openCreate} className="fe-btn-primary text-xs"><Plus className="h-4 w-4" /> Add product</button>}
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="fe-input !pl-11" />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="fe-input !w-auto min-w-[170px] text-xs font-bold">
          <option value="all">All categories</option>
          {CATEGORIES.filter((c) => c.id !== 'all').map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>

      {loading ? <TableSkeleton rows={7} /> : filtered.length ? (
        <div className="fe-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:bg-navy-900/50">
                <tr>
                  <th className="px-5 py-3.5">Product</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Restaurant</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Rating</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
                {filtered.map((product) => {
                  const restaurant = restaurants.find((r) => r.id === product.restaurantId)
                  return (
                    <tr key={product.id} className="hover:bg-slate-50/70 dark:hover:bg-navy-700/30">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <SmartImage src={product.image} alt={product.name} className="h-11 w-11 shrink-0 rounded-xl object-cover" />
                          <div className="min-w-0">
                            <p className="truncate font-extrabold text-navy-800 dark:text-white">{product.name}</p>
                            <p className="max-w-[240px] truncate text-[11px] text-slate-400">{product.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3"><span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-500 dark:bg-brand-500/15">{product.category}</span></td>
                      <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{restaurant?.name || '—'}</td>
                      <td className="px-5 py-3 font-extrabold text-navy-800 dark:text-white">{formatPrice(product.price)}</td>
                      <td className="px-5 py-3"><span className="inline-flex items-center gap-1 font-bold text-amber-600"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{Number(product.rating).toFixed(1)}</span></td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex gap-1">
                          <button type="button" onClick={() => openEdit(product)} className="rounded-lg p-2 text-slate-400 hover:bg-brand-50 hover:text-brand-500 dark:hover:bg-navy-700" aria-label="Edit product"><Pencil className="h-4 w-4" /></button>
                          <button type="button" onClick={() => setDeleteTarget(product)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10" aria-label="Delete product"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState icon={UtensilsCrossed} title="No products found" description="Try another search or add your first dish." actionLabel="Add product" onAction={openCreate} />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit product' : 'Add new product'} size="max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="fe-label">Name (English) *</label>
              <input value={form.name} onChange={(e) => setField('name', e.target.value)} className="fe-input" placeholder="Classic Cheeseburger" />
              {errors.name && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.name}</p>}
            </div>
            <div>
              <label className="fe-label">Name (Uzbek)</label>
              <input value={form.nameUz} onChange={(e) => setField('nameUz', e.target.value)} className="fe-input" placeholder="Klassik Chizburger" />
            </div>
            <div>
              <label className="fe-label">Name (Russian)</label>
              <input value={form.nameRu} onChange={(e) => setField('nameRu', e.target.value)} className="fe-input" placeholder="Классический Чизбургер" />
            </div>
            <div>
              <label className="fe-label">Price (UZS) *</label>
              <input type="number" min="1000" value={form.price} onChange={(e) => setField('price', e.target.value)} className="fe-input" placeholder="59000" />
              {errors.price && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.price}</p>}
            </div>
            <div>
              <label className="fe-label">Old price (optional)</label>
              <input type="number" min="0" value={form.oldPrice} onChange={(e) => setField('oldPrice', e.target.value)} className="fe-input" placeholder="69000" />
            </div>
            <div>
              <label className="fe-label">Category</label>
              <select value={form.category} onChange={(e) => setField('category', e.target.value)} className="fe-input">
                {CATEGORIES.filter((c) => c.id !== 'all').map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="fe-label">Restaurant *</label>
              <select value={form.restaurantId} onChange={(e) => setField('restaurantId', e.target.value)} className="fe-input">
                {restaurants.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
              {errors.restaurantId && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.restaurantId}</p>}
            </div>
            <div>
              <label className="fe-label">Prep time</label>
              <input value={form.prepTime} onChange={(e) => setField('prepTime', e.target.value)} className="fe-input" placeholder="20 min" />
            </div>
            <div>
              <label className="fe-label">Badge (optional)</label>
              <input value={form.badge} onChange={(e) => setField('badge', e.target.value)} className="fe-input" placeholder="Bestseller / New" />
            </div>
            <div>
              <label className="fe-label">Rating</label>
              <input type="number" step="0.1" min="1" max="5" value={form.rating} onChange={(e) => setField('rating', e.target.value)} className="fe-input" />
            </div>
            <div className="sm:col-span-2">
              <label className="fe-label">Image URL</label>
              <input value={form.image} onChange={(e) => setField('image', e.target.value)} className="fe-input" placeholder="https://images.unsplash.com/photo-..." />
              {errors.image && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.image}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="fe-label">Description</label>
              <textarea rows={3} value={form.description} onChange={(e) => setField('description', e.target.value)} className="fe-input resize-none" placeholder="Describe the dish..." />
            </div>
            <label className="flex items-center gap-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 sm:col-span-2">
              <input type="checkbox" checked={form.popular} onChange={(e) => setField('popular', e.target.checked)} className="h-4 w-4 accent-brand-500" />
              Mark as popular on the home page
            </label>
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-navy-700">
            <button type="button" onClick={() => setModalOpen(false)} className="fe-btn-outline">Cancel</button>
            <button type="submit" className="fe-btn-primary">{editing ? 'Save changes' : 'Create product'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete product?"
        message={`“${deleteTarget?.name}” will be removed from the customer catalog permanently.`}
        confirmLabel="Delete product"
        onConfirm={() => {
          dispatch(deleteProduct(deleteTarget.id))
          setDeleteTarget(null)
          toast.success('Product deleted')
        }}
      />
    </div>
  )
}
