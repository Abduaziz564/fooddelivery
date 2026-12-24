import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Plus, Pencil, Trash2, Tag } from 'lucide-react'
import toast from 'react-hot-toast'
import { addPromo, updatePromo, deletePromo } from '../../features/promo/promoSlice'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import EmptyState from '../../components/common/EmptyState'
import { TableSkeleton } from '../../components/common/Skeletons'
import { formatDate, formatPrice } from '../../utils/format'
import { useTemporaryLoading } from '../../hooks/useTemporaryLoading'
import { usePageTitle } from '../../hooks/usePageTitle'

const emptyForm = { code: '', type: 'percent', value: '', minOrder: '0', maxDiscount: '', expiresAt: '2027-12-31', active: true, description: '' }

export default function AdminPromosPage() {
  usePageTitle('Promo codes')
  const dispatch = useDispatch()
  const loading = useTemporaryLoading(240)
  const promos = useSelector((state) => state.promo.items)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [deleteTarget, setDeleteTarget] = useState(null)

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

  const openEdit = (promo) => {
    setEditing(promo)
    setForm({
      code: promo.code, type: promo.type, value: String(promo.value),
      minOrder: String(promo.minOrder || 0), maxDiscount: promo.maxDiscount ? String(promo.maxDiscount) : '',
      expiresAt: promo.expiresAt || '', active: Boolean(promo.active), description: promo.description || '',
    })
    setErrors({})
    setModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    const code = form.code.trim().toUpperCase()
    if (!code) next.code = 'Promo code is required.'
    else if (promos.some((p) => p.code === code && p.id !== editing?.id)) next.code = 'This code already exists.'
    if (!Number(form.value) || Number(form.value) <= 0) next.value = 'Enter a positive value.'
    if (form.type === 'percent' && Number(form.value) > 90) next.value = 'Percentage cannot exceed 90%.'
    setErrors(next)
    if (Object.keys(next).length) return

    const payload = {
      code, type: form.type, value: Number(form.value), minOrder: Number(form.minOrder) || 0,
      maxDiscount: form.maxDiscount ? Number(form.maxDiscount) : null,
      expiresAt: form.expiresAt, active: form.active, description: form.description.trim(),
    }
    if (editing) {
      dispatch(updatePromo({ id: editing.id, changes: payload }))
      toast.success('Promo code updated')
    } else {
      dispatch(addPromo(payload))
      toast.success('Promo code created')
    }
    setModalOpen(false)
  }

  return (
    <div>
      <AdminPageHeader
        title="Promo codes"
        subtitle="Create and manage discounts customers can apply at checkout"
        action={<button type="button" onClick={openCreate} className="fe-btn-primary text-xs"><Plus className="h-4 w-4" /> Add promo</button>}
      />

      {loading ? <TableSkeleton rows={4} /> : promos.length ? (
        <div className="fe-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:bg-navy-900/50">
                <tr>
                  <th className="px-5 py-3.5">Code</th>
                  <th className="px-5 py-3.5">Discount</th>
                  <th className="px-5 py-3.5">Min. order</th>
                  <th className="px-5 py-3.5">Expires</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
                {promos.map((promo) => (
                  <tr key={promo.id} className="hover:bg-slate-50/70 dark:hover:bg-navy-700/30">
                    <td className="px-5 py-3">
                      <p className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-2.5 py-1 font-extrabold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        <Tag className="h-3.5 w-3.5" /> {promo.code}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">{promo.description}</p>
                    </td>
                    <td className="px-5 py-3 font-extrabold text-navy-800 dark:text-white">
                      {promo.type === 'percent' ? `${promo.value}%` : formatPrice(promo.value)}
                    </td>
                    <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{formatPrice(promo.minOrder)}</td>
                    <td className="px-5 py-3 text-slate-400">{formatDate(promo.expiresAt)}</td>
                    <td className="px-5 py-3">
                      <button
                        type="button"
                        onClick={() => { dispatch(updatePromo({ id: promo.id, changes: { active: !promo.active } })); toast.success('Promo status updated') }}
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${promo.active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400' : 'bg-slate-100 text-slate-500 dark:bg-navy-700'}`}
                      >
                        {promo.active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="inline-flex gap-1">
                        <button type="button" onClick={() => openEdit(promo)} className="rounded-lg p-2 text-slate-400 hover:bg-brand-50 hover:text-brand-500 dark:hover:bg-navy-700" aria-label="Edit promo"><Pencil className="h-4 w-4" /></button>
                        <button type="button" onClick={() => setDeleteTarget(promo)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10" aria-label="Delete promo"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState icon={Tag} title="No promo codes" description="Create your first discount code to attract customers." actionLabel="Add promo" onAction={openCreate} />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit promo code' : 'Add promo code'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="fe-label">Code *</label>
              <input value={form.code} onChange={(e) => setField('code', e.target.value.toUpperCase())} className="fe-input uppercase" placeholder="FOOD20" />
              {errors.code && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.code}</p>}
            </div>
            <div>
              <label className="fe-label">Discount type</label>
              <select value={form.type} onChange={(e) => setField('type', e.target.value)} className="fe-input">
                <option value="percent">Percentage (%)</option>
                <option value="fixed">Fixed amount (UZS)</option>
              </select>
            </div>
            <div>
              <label className="fe-label">Value *</label>
              <input type="number" min="1" value={form.value} onChange={(e) => setField('value', e.target.value)} className="fe-input" placeholder={form.type === 'percent' ? '20' : '30000'} />
              {errors.value && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.value}</p>}
            </div>
            <div>
              <label className="fe-label">Minimum order (UZS)</label>
              <input type="number" min="0" value={form.minOrder} onChange={(e) => setField('minOrder', e.target.value)} className="fe-input" />
            </div>
            <div>
              <label className="fe-label">Max discount (UZS, optional)</label>
              <input type="number" min="0" value={form.maxDiscount} onChange={(e) => setField('maxDiscount', e.target.value)} className="fe-input" />
            </div>
            <div>
              <label className="fe-label">Expires at</label>
              <input type="date" value={form.expiresAt} onChange={(e) => setField('expiresAt', e.target.value)} className="fe-input" />
            </div>
            <div className="sm:col-span-2">
              <label className="fe-label">Description</label>
              <input value={form.description} onChange={(e) => setField('description', e.target.value)} className="fe-input" placeholder="20% off orders over 50 000 so‘m" />
            </div>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 sm:col-span-2">
              <input type="checkbox" checked={form.active} onChange={(e) => setField('active', e.target.checked)} className="h-4 w-4 accent-brand-500" /> Active
            </label>
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-navy-700">
            <button type="button" onClick={() => setModalOpen(false)} className="fe-btn-outline">Cancel</button>
            <button type="submit" className="fe-btn-primary">{editing ? 'Save changes' : 'Create promo'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete promo code?"
        message={`Code “${deleteTarget?.code}” will be removed and cannot be used at checkout.`}
        confirmLabel="Delete promo"
        onConfirm={() => {
          dispatch(deletePromo(deleteTarget.id))
          setDeleteTarget(null)
          toast.success('Promo code deleted')
        }}
      />
    </div>
  )
}
