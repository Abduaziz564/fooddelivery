import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Search, Users, Ban, CheckCircle2, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { toggleBlockUser } from '../../features/users/usersSlice'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import EmptyState from '../../components/common/EmptyState'
import { TableSkeleton } from '../../components/common/Skeletons'
import { formatDate, formatPrice } from '../../utils/format'
import { useTemporaryLoading } from '../../hooks/useTemporaryLoading'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function AdminUsersPage() {
  usePageTitle('Manage users')
  const dispatch = useDispatch()
  const loading = useTemporaryLoading(240)
  const users = useSelector((state) => state.users.items)
  const orders = useSelector((state) => state.orders.items)
  const { currentUser } = useSelector((state) => state.auth)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [blockTarget, setBlockTarget] = useState(null)

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase()
    return (roleFilter === 'all' || u.role === roleFilter) &&
      (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
  })

  const confirmBlock = () => {
    if (!blockTarget) return
    dispatch(toggleBlockUser(blockTarget.id))
    toast.success(blockTarget.blocked ? `Unblocked ${blockTarget.name}` : `Blocked ${blockTarget.name}`)
    setBlockTarget(null)
  }

  return (
    <div>
      <AdminPageHeader
        title="Users management"
        subtitle={`${users.length} demo accounts · Block or unblock customers instantly`}
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or email..." className="fe-input !pl-11" />
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="fe-input !w-auto min-w-[160px] text-xs font-bold">
          <option value="all">All roles</option>
          <option value="customer">Customers</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {loading ? <TableSkeleton rows={5} /> : filtered.length ? (
        <div className="fe-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[840px] text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:bg-navy-900/50">
                <tr>
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Orders</th>
                  <th className="px-5 py-3.5">Cashback</th>
                  <th className="px-5 py-3.5">Joined</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
                {filtered.map((u) => {
                  const isSelf = u.id === currentUser?.id
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/70 dark:hover:bg-navy-700/30">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-xs font-extrabold text-white dark:bg-brand-500">
                            {u.name?.slice(0, 1).toUpperCase()}
                          </span>
                          <div>
                            <p className="font-extrabold text-navy-800 dark:text-white">{u.name} {isSelf && <span className="text-[10px] font-bold text-brand-500">(you)</span>}</p>
                            <p className="text-[11px] text-slate-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${u.role === 'admin' ? 'bg-brand-50 text-brand-500 dark:bg-brand-500/15' : 'bg-slate-100 text-slate-600 dark:bg-navy-700 dark:text-slate-300'}`}>
                          {u.role === 'admin' && <ShieldCheck className="h-3 w-3" />} {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-3 font-bold text-navy-800 dark:text-white">{orders.filter((o) => o.userId === u.id).length}</td>
                      <td className="px-5 py-3 font-bold text-brand-500">{formatPrice(u.cashback || 0)}</td>
                      <td className="px-5 py-3 text-slate-400">{formatDate(u.createdAt)}</td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${u.blocked ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'}`}>
                          {u.blocked ? <Ban className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />} {u.blocked ? 'Blocked' : 'Active'}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          disabled={isSelf || u.role === 'admin'}
                          onClick={() => setBlockTarget(u)}
                          className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                            u.blocked
                              ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-400'
                              : 'bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-400'
                          }`}
                        >
                          {u.blocked ? 'Unblock' : 'Block'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState icon={Users} title="No users found" description="Try a different search term." actionLabel="Clear search" onAction={() => { setQuery(''); setRoleFilter('all') }} />
      )}

      <ConfirmDialog
        open={Boolean(blockTarget)}
        onClose={() => setBlockTarget(null)}
        title={blockTarget?.blocked ? 'Unblock user?' : 'Block user?'}
        message={blockTarget?.blocked
          ? `${blockTarget.name} will be able to sign in again.`
          : `${blockTarget?.name} will be prevented from signing in until unblocked.`}
        confirmLabel={blockTarget?.blocked ? 'Unblock' : 'Block user'}
        onConfirm={confirmBlock}
      />
    </div>
  )
}
