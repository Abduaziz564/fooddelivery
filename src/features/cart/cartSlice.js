import { createSlice, createSelector } from '@reduxjs/toolkit'

const initialState = { items: [] }

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const productId = action.payload
      const existing = state.items.find((item) => item.productId === productId)
      if (existing) existing.quantity += 1
      else state.items.push({ productId, quantity: 1 })
    },
    increaseQuantity(state, action) {
      const item = state.items.find((i) => i.productId === action.payload)
      if (item) item.quantity += 1
    },
    decreaseQuantity(state, action) {
      const productId = action.payload
      const item = state.items.find((i) => i.productId === productId)
      if (!item) return
      item.quantity -= 1
      if (item.quantity <= 0) state.items = state.items.filter((i) => i.productId !== productId)
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.productId !== action.payload)
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = cartSlice.actions

export const selectCartItems = (state) => state.cart.items
export const selectProducts = (state) => state.products.items
export const selectRestaurants = (state) => state.restaurants.items
export const selectPromos = (state) => state.promo.items
export const selectAppliedPromoCode = (state) => state.promo.appliedCode

export const selectCartDetailed = createSelector(
  [selectCartItems, selectProducts, selectRestaurants],
  (items, products, restaurants) =>
    items
      .map((item) => {
        const product = products.find((p) => p.id === item.productId)
        if (!product) return null
        const restaurant = restaurants.find((r) => r.id === product.restaurantId)
        return { ...item, product, restaurant, lineTotal: product.price * item.quantity }
      })
      .filter(Boolean)
)

export const selectCartTotals = createSelector(
  [selectCartDetailed, selectAppliedPromoCode, selectPromos],
  (detailed, appliedCode, promos) => {
    const subtotal = detailed.reduce((sum, i) => sum + i.lineTotal, 0)
    const totalQuantity = detailed.reduce((sum, i) => sum + i.quantity, 0)
    const promo = promos.find((p) => p.code === appliedCode && p.active)
    let discount = 0
    if (promo && subtotal >= promo.minOrder) {
      discount = promo.type === 'percent'
        ? Math.round((subtotal * promo.value) / 100)
        : Number(promo.value)
      if (promo.maxDiscount) discount = Math.min(discount, promo.maxDiscount)
      discount = Math.min(discount, subtotal)
    }
    const deliveryFee = subtotal === 0 || subtotal >= 150000 ? 0 : 12000
    const total = Math.max(0, subtotal - discount + deliveryFee)
    const cashbackEarned = Math.round(total * 0.05)
    return { subtotal, totalQuantity, discount, deliveryFee, total, cashbackEarned, promo }
  }
)

export default cartSlice.reducer
