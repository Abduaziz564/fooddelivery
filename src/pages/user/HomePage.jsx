import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Bike, ShieldCheck, Gift, ArrowRight, Clock, ChefHat } from 'lucide-react'
import Hero from '../../components/user/Hero'
import CategoryStrip from '../../components/user/CategoryStrip'
import SectionHeader from '../../components/common/SectionHeader'
import ProductCard from '../../components/common/ProductCard'
import RestaurantCard from '../../components/common/RestaurantCard'
import RandomFoodPicker from '../../components/user/RandomFoodPicker'
import { CardGridSkeleton } from '../../components/common/Skeletons'
import { useTemporaryLoading } from '../../hooks/useTemporaryLoading'
import { usePageTitle } from '../../hooks/usePageTitle'
import { useT } from '../../hooks/useT'

export default function HomePage() {
  usePageTitle('')
  const t = useT()
  const loading = useTemporaryLoading(260)
  const products = useSelector((state) => state.products.items)
  const restaurants = useSelector((state) => state.restaurants.items)
  const popular = products.filter((p) => p.popular).slice(0, 8)

  return (
    <div className="fe-container space-y-12 py-6 sm:py-8">
      <Hero />
      <CategoryStrip />

      <section>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="fe-section-title">{t('popularDishes')}</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Hand-picked favorites from our top kitchens</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <RandomFoodPicker />
            <Link to="/products" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-500 hover:gap-2.5">
              {t('seeAll')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        {loading ? <CardGridSkeleton count={8} /> : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {popular.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>

      <section className="rounded-3xl bg-navy-900 p-6 text-white sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
              <Gift className="h-3.5 w-3.5" /> 5% cashback on every order
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
              Every bite earns you more. Order, collect cashback, repeat.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Use code <strong className="text-brand-400">FOOD20</strong> for 20% off your order over 50 000 so‘m, and get 5% cashback credited to your account instantly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/products" className="fe-btn-primary">Order now <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/register" className="rounded-xl border border-white/20 px-5 py-3 text-sm font-bold transition hover:bg-white/10">
                Create free account
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Bike, label: t('quickDelivery'), value: '30 min' },
              { icon: ChefHat, label: t('freshFood'), value: '100%' },
              { icon: ShieldCheck, label: t('easyPayment'), value: 'Safe' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm">
                <Icon className="mx-auto h-6 w-6 text-brand-400" />
                <p className="mt-3 text-lg font-extrabold">{value}</p>
                <p className="mt-1 text-[10px] font-semibold leading-tight text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionHeader
          title={t('popularRestaurants')}
          subtitle="Trusted kitchens with the fastest delivery in Tashkent"
          linkTo="/restaurants"
          linkLabel={t('seeAll')}
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              productCount={products.filter((p) => p.restaurantId === restaurant.id).length}
            />
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: Clock, title: 'Real-time tracking', text: 'Follow every step from kitchen to doorstep.' },
          { icon: Gift, title: 'Promo rewards', text: 'Unlock discounts with codes and earn 5% cashback.' },
          { icon: ShieldCheck, title: 'Quality guaranteed', text: 'Only verified restaurants on FoodExpress.' },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="fe-card flex items-start gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-navy-800 dark:text-white">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{text}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
