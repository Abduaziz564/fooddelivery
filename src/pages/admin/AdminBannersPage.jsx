import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Plus, Pencil, Trash2, Images, Eye } from 'lucide-react'
import toast from 'react-hot-toast'
import { addBanner, updateBanner, deleteBanner, toggleBanner } from '../../features/banners/bannerSlice'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import SmartImage from '../../components/common/SmartImage'
import EmptyState from '../../components/common/EmptyState'
import { TableSkeleton } from '../../components/common/Skeletons'
import { useTemporaryLoading } from '../../hooks/useTemporaryLoading'
import { usePageTitle } from '../../hooks/usePageTitle'

const emptyForm = { title: '', subtitle: '', cta: 'Explore menu', link: '/products', image: '', badge: '', active: true }

export default function AdminBannersPage() {
  usePageTitle('Manage banners')
  const dispatch = useDispatch()
  const loading = useTemporaryLoading(240)
  const banners = useSelector((state) => state.banners.items)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [preview, setPreview] = useState(null)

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

  const openEdit = (banner) => {
    setEditing(banner)
    setForm({
      title: banner.title || '', subtitle: banner.subtitle || '', cta: banner.cta || '',
      link: banner.link || '/products', image: banner.image || '', badge: banner.badge || '',
      active: Boolean(banner.active),
    })
    setErrors({})
    setModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.title.trim()) next.title = 'Banner title is required.'
    if (!form.subtitle.trim()) next.subtitle = 'Banner subtitle is required.'
    if (form.image && !/^https?:\/\//.test(form.image)) next.image = 'Enter a valid http(s) image URL.'
    setErrors(next)
    if (Object.keys(next).length) return

    const payload = {
      title: form.title.trim(), subtitle: form.subtitle.trim(), cta: form.cta.trim() || 'Explore menu',
      link: form.link.trim() || '/products',
      image: form.image.trim() || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80',
      badge: form.badge.trim() || null, active: form.active,
    }
    if (editing) {
      dispatch(updateBanner({ id: editing.id, changes: payload }))
      toast.success('Banner updated')
    } else {
      dispatch(addBanner(payload))
      toast.success('Banner added to home page carousel')
    }
    setModalOpen(false)
  }

  return (
    <div>
      <AdminPageHeader
        title="Banners"
        subtitle="Manage the hero carousel shown on the customer home page"
        action={<button type="button" onClick={openCreate} className="fe-btn-primary text-xs"><Plus className="h-4 w-4" /> Add banner</button>}
      />

      {loading ? <TableSkeleton rows={3} /> : banners.length ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {banners.map((banner) => (
            <div key={banner.id} className="fe-card overflow-hidden">
              <div className="relative h-44 bg-navy-900">
                <SmartImage src={banner.image} alt={banner.title} className="h-full w-full object-cover opacity-55" />
                <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 to-navy-900/20" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="rounded-full bg-brand-500 px-2.5 py-0.5 text-[10px] font-extrabold uppercase">{banner.badge || 'Promo'}</span>
                  <h3 className="mt-2 text-lg font-extrabold">{banner.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-300">{banner.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreview(banner)}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-navy-800 hover:bg-white"
                  aria-label="Preview banner"
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <button
                  type="button"
                  onClick={() => { dispatch(toggleBanner(banner.id)); toast.success('Banner visibility updated') }}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${banner.active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400' : 'bg-slate-100 text-slate-500 dark:bg-navy-700'}`}
                >
                  {banner.active ? 'Active on home' : 'Hidden'}
                </button>
                <div className="flex gap-1">
                  <button type="button" onClick={() => openEdit(banner)} className="rounded-lg p-2 text-slate-400 hover:bg-brand-50 hover:text-brand-500 dark:hover:bg-navy-700" aria-label="Edit banner"><Pencil className="h-4 w-4" /></button>
                  <button type="button" onClick={() => setDeleteTarget(banner)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10" aria-label="Delete banner"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState icon={Images} title="No banners yet" description="Add a promotional banner to the home page carousel." actionLabel="Add banner" onAction={openCreate} />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit banner' : 'Add banner'} size="max-w-xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="fe-label">Title *</label>
            <input value={form.title} onChange={(e) => setField('title', e.target.value)} className="fe-input" />
            {errors.title && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.title}</p>}
          </div>
          <div>
            <label className="fe-label">Subtitle *</label>
            <textarea rows={2} value={form.subtitle} onChange={(e) => setField('subtitle', e.target.value)} className="fe-input resize-none" />
            {errors.subtitle && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.subtitle}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="fe-label">Badge</label>
              <input value={form.badge} onChange={(e) => setField('badge', e.target.value)} className="fe-input" placeholder="Limited Offer" />
            </div>
            <div>
              <label className="fe-label">Button label</label>
              <input value={form.cta} onChange={(e) => setField('cta', e.target.value)} className="fe-input" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="fe-label">Button link</label>
              <input value={form.link} onChange={(e) => setField('link', e.target.value)} className="fe-input" placeholder="/products" />
            </div>
            <label className="flex items-end gap-2 pb-3 text-xs font-bold text-slate-600 dark:text-slate-300">
              <input type="checkbox" checked={form.active} onChange={(e) => setField('active', e.target.checked)} className="h-4 w-4 accent-brand-500" /> Active
            </label>
          </div>
          <div>
            <label className="fe-label">Background image URL</label>
            <input value={form.image} onChange={(e) => setField('image', e.target.value)} className="fe-input" placeholder="https://images.unsplash.com/photo-..." />
            {errors.image && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.image}</p>}
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-navy-700">
            <button type="button" onClick={() => setModalOpen(false)} className="fe-btn-outline">Cancel</button>
            <button type="submit" className="fe-btn-primary">{editing ? 'Save changes' : 'Create banner'}</button>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(preview)} onClose={() => setPreview(null)} title="Banner preview" size="max-w-xl">
        {preview && (
          <div className="relative min-h-[240px] overflow-hidden rounded-2xl bg-navy-900 text-white">
            <SmartImage src={preview.image} alt={preview.title} className="absolute inset-0 h-full w-full object-cover opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 to-navy-900/30" />
            <div className="relative p-7">
              <span className="rounded-full bg-brand-500 px-3 py-1 text-[10px] font-extrabold uppercase">{preview.badge}</span>
              <h3 className="mt-4 text-2xl font-extrabold">{preview.title}</h3>
              <p className="mt-2 max-w-md text-xs text-slate-300">{preview.subtitle}</p>
              <span className="fe-btn-primary mt-5 !py-2.5 text-xs">{preview.cta}</span>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete banner?"
        message={`“${deleteTarget?.title}” will be permanently removed from the home page carousel.`}
        confirmLabel="Delete banner"
        onConfirm={() => {
          dispatch(deleteBanner(deleteTarget.id))
          setDeleteTarget(null)
          toast.success('Banner deleted')
        }}
      />
    </div>
  )
}
