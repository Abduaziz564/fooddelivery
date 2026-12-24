import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import usersReducer from '../features/users/usersSlice'
import restaurantsReducer from '../features/restaurants/restaurantsSlice'
import productsReducer from '../features/products/productsSlice'
import filterReducer from '../features/filters/filterSlice'
import cartReducer from '../features/cart/cartSlice'
import favoritesReducer from '../features/favorites/favoritesSlice'
import ordersReducer from '../features/orders/ordersSlice'
import promoReducer from '../features/promo/promoSlice'
import bannerReducer from '../features/banners/bannerSlice'
import themeReducer from '../features/theme/themeSlice'
import { loadState, saveState } from '../utils/persistence'
import { initialDemoUsers, initialDemoOrders, initialPromos, initialBanners, initialProducts } from '../data/products'
import { initialRestaurants } from '../data/restaurants'

const preloadedState = {
  auth: loadState('auth', { currentUser: null, token: null }),
  users: loadState('users', { items: initialDemoUsers }),
  restaurants: loadState('restaurants', { items: initialRestaurants }),
  products: loadState('products', { items: initialProducts }),
  filters: { search: '', category: 'all', restaurantId: 'all', minPrice: 0, maxPrice: 300000, sortBy: 'popular' },
  cart: loadState('cart', { items: [] }),
  favorites: loadState('favorites', { items: [] }),
  orders: loadState('orders', { items: initialDemoOrders }),
  promo: loadState('promo', { items: initialPromos, appliedCode: null }),
  banners: loadState('banners', { items: initialBanners }),
  theme: loadState('theme', { mode: 'light', language: 'en' }),
}

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    restaurants: restaurantsReducer,
    products: productsReducer,
    filters: filterReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
    orders: ordersReducer,
    promo: promoReducer,
    banners: bannerReducer,
    theme: themeReducer,
  },
  preloadedState,
})

const persistKeys = ['auth', 'users', 'restaurants', 'products', 'cart', 'favorites', 'orders', 'promo', 'banners', 'theme']

let lastSerialized = {}
store.subscribe(() => {
  const state = store.getState()
  persistKeys.forEach((key) => {
    const next = JSON.stringify(state[key])
    if (lastSerialized[key] !== next) {
      lastSerialized[key] = next
      saveState(key, state[key])
    }
  })
})
