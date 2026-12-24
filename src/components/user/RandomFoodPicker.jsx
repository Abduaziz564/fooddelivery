import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Dices, ShoppingBag, Eye, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import Modal from '../common/Modal'
import SmartImage from '../common/SmartImage'
import { addToCart } from '../../features/cart/cartSlice'
import { formatPrice, getProductName } from '../../utils/format'
import { useT } from '../../hooks/useT'

export default function RandomFoodPicker() {
  const dispatch = useDispatch()
  const t = useT()
  const language = useSelector((state) => state.theme.language)
  const products = useSelector((state) => state.products.items)
  const [picked, setPicked] = useState(null)
  const [open, setOpen] = useState(false)

  const roll = () => {
    if (!products.length) return toast.error('No dishes available')
    const next = products[Math.floor(Math.random() * products.length)]
    setPicked(next)
    setOpen(true)
  }

  const add = () => {
    if (!picked) return
    dispatch(addToCart(picked.id))
    toast.success(`${getProductName(picked, language)} added to cart`)
    setOpen(false)
  }

  return (
    <>
      <button type="button" onClick={roll} className="fe-btn-outline">
        <Dices className="h-4 w-4 text-brand-500" /> {t('surpriseMe')}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Random food recommendation" size="max-w-md">
        {picked && (
          <div>
            <div className="relative h-52 overflow-hidden rounded-2xl">
              <SmartImage src={picked.image} alt={picked.name} className="h-full w-full object-cover" />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-500 px-3 py-1 text-[10px] font-extrabold uppercase text-white">
                <Sparkles className="h-3 w-3" /> Picked for you
              </span>
            </div>
            <h4 className="mt-4 text-lg font-extrabold text-navy-800 dark:text-white">
              {getProductName(picked, language)}
            </h4>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{picked.description}</p>
            <p className="mt-3 text-lg font-extrabold text-brand-500">{formatPrice(picked.price)}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={add} className="fe-btn-primary flex-1">
                <ShoppingBag className="h-4 w-4" /> {t('addToCart')}
              </button>
              <Link to={`/products/${picked.id}`} onClick={() => setOpen(false)} className="fe-btn-outline">
                <Eye className="h-4 w-4" /> Details
              </Link>
              <button type="button" onClick={roll} className="fe-btn-ghost">
                <Dices className="h-4 w-4" /> Again
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
