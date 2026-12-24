import { useState, useEffect, useMemo } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Star, Bike, Timer } from 'lucide-react'
import SmartImage from '../common/SmartImage'

const selectActiveBanners = (state) => state.banners.items

export default function Hero() {
  const bannerItems = useSelector(selectActiveBanners)
  const banners = useMemo(() => bannerItems.filter((b) => b.active), [bannerItems])
  const [index, setIndex] = useState(0)
  const active = banners.length ? banners[index % banners.length] : null

  useEffect(() => {
    if (banners.length < 2) return undefined
    const timer = setInterval(() => setIndex((i) => (i + 1) % banners.length), 6500)
    return () => clearInterval(timer)
  }, [banners.length])

  if (!active) return null

  return (
    <section className="relative overflow-hidden rounded-3xl bg-navy-900 shadow-card-hover">
      <div className="absolute inset-0">
        <SmartImage src={active.image} alt={active.title} className="h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-900/30" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
      </div>

      <div className="relative flex min-h-[340px] flex-col justify-center px-6 py-12 sm:min-h-[400px] sm:px-12 lg:px-16">
        <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/15 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-300 backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-brand-400 text-brand-400" /> {active.badge}
        </span>
        <h1 className="max-w-xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          {active.title}
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
          {active.subtitle}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link to={active.link || '/products'} className="fe-btn-primary">
            {active.cta || 'Explore menu'} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/restaurants" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/15">
            Browse restaurants
          </Link>
        </div>
        <div className="mt-9 flex flex-wrap gap-6 text-xs font-bold text-slate-300">
          <span className="inline-flex items-center gap-2"><Bike className="h-4 w-4 text-brand-400" /> 30 min average delivery</span>
          <span className="inline-flex items-center gap-2"><Timer className="h-4 w-4 text-brand-400" /> Freshly made to order</span>
          <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 text-brand-400" /> 4.9 / 5 customer rating</span>
        </div>
      </div>

      {banners.length > 1 && (
        <>
          <div className="absolute bottom-6 right-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + banners.length) % banners.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-brand-500"
              aria-label="Previous banner"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % banners.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-brand-500"
              aria-label="Next banner"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="absolute bottom-7 left-6 flex gap-1.5 sm:left-12 lg:left-16">
            {banners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === index % banners.length ? 'w-8 bg-brand-500' : 'w-3 bg-white/40'}`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
