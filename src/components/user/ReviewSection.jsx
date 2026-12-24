import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Star, Send, MessageSquare } from 'lucide-react'
import toast from 'react-hot-toast'
import { addReview } from '../../features/products/productsSlice'
import { uid, formatDate } from '../../utils/format'

export default function ReviewSection({ product }) {
  const dispatch = useDispatch()
  const { currentUser } = useSelector((state) => state.auth)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const reviews = product.reviews || []

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!comment.trim()) {
      setError('Please write a short review before submitting.')
      return
    }
    setError('')
    dispatch(addReview({
      productId: product.id,
      review: {
        id: uid('rv'),
        user: currentUser?.name || 'Guest',
        rating,
        comment: comment.trim(),
        date: new Date().toISOString().slice(0, 10),
      },
    }))
    setComment('')
    setRating(5)
    toast.success('Thanks for your review!')
  }

  return (
    <div className="fe-card p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-navy-800 dark:text-white">
          <MessageSquare className="h-5 w-5 text-brand-500" /> Ratings & Reviews
        </h3>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
          <Star className="mr-1 inline h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {Number(product.rating || 4.5).toFixed(1)} · {product.reviewsCount || 0} reviews
        </span>
      </div>

      {currentUser ? (
        <form onSubmit={handleSubmit} className="mb-6 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 dark:border-navy-700 dark:bg-navy-900/40">
          <p className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">Your rating</p>
          <div className="mb-3 flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                aria-label={`Rate ${n} stars`}
                className="p-0.5 transition hover:scale-110"
              >
                <Star className={`h-6 w-6 ${n <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
              </button>
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="Share your experience with this dish..."
            className="fe-input resize-none"
          />
          {error && <p className="mt-2 text-xs font-semibold text-rose-500">{error}</p>}
          <button type="submit" className="fe-btn-primary mt-3 !py-2.5 text-xs">
            <Send className="h-3.5 w-3.5" /> Post review
          </button>
        </form>
      ) : (
        <div className="mb-6 flex items-center justify-between rounded-2xl bg-brand-50 px-4 py-3 text-xs font-bold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          <span>Sign in to leave a review and earn cashback.</span>
          <Link to="/login" className="underline">Sign in</Link>
        </div>
      )}

      {reviews.length ? (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0 dark:border-navy-700">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-800 text-xs font-extrabold text-white dark:bg-brand-500">
                    {review.user?.slice(0, 1).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-navy-800 dark:text-white">{review.user}</p>
                    <p className="text-[11px] text-slate-400">{formatDate(review.date)}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200 dark:text-slate-600'}`} />
                  ))}
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-4 text-center text-xs text-slate-400">No reviews yet. Be the first to review this dish!</p>
      )}
    </div>
  )
}
