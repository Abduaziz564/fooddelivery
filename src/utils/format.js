export const formatPrice = (value) =>
  new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 0 }).format(Math.round(Number(value) || 0)) + ' so‘m'

export const formatNumber = (value) =>
  new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 0 }).format(Math.round(Number(value) || 0))

export const formatDate = (value) => {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const formatDateTime = (value) => {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleString('en-GB', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  })
}

export const demoHash = (input) => {
  let hash = 5381
  const str = String(input || '')
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 33) ^ str.charCodeAt(i)
  }
  return hash >>> 0
}

export const uid = (prefix = 'id') =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

export const ORDER_STATUSES = ['Pending', 'Accepted', 'Preparing', 'On the way', 'Delivered', 'Cancelled']

export const statusColors = {
  Pending: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  Accepted: 'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300',
  Preparing: 'bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300',
  'On the way': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-300',
  Delivered: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  Cancelled: 'bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300',
}

export const getProductName = (product, language) => {
  if (!product) return ''
  if (language === 'uz' && product.nameUz) return product.nameUz
  if (language === 'ru' && product.nameRu) return product.nameRu
  return product.name
}
