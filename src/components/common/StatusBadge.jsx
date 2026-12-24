import { statusColors } from '../../utils/format'

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${statusColors[status] || 'bg-slate-100 text-slate-700'}`}>
      {status}
    </span>
  )
}
