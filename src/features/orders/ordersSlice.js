import { createSlice, createSelector } from '@reduxjs/toolkit'
import { initialDemoOrders } from '../../data/products'
import { uid } from '../../utils/format'

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { items: initialDemoOrders },
  reducers: {
    createOrder: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(data) {
        const now = new Date().toISOString()
        return {
          payload: {
            ...data,
            id: data.id || `FE-${Math.floor(1000 + Math.random() * 9000)}`,
            status: 'Pending',
            createdAt: now,
            updatedAt: now,
          },
        }
      },
    },
    updateOrderStatus(state, action) {
      const { id, status } = action.payload
      const order = state.items.find((o) => o.id === id)
      if (order) {
        order.status = status
        order.updatedAt = new Date().toISOString()
      }
    },
    cancelOrder(state, action) {
      const order = state.items.find((o) => o.id === action.payload)
      if (order) {
        order.status = 'Cancelled'
        order.updatedAt = new Date().toISOString()
      }
    },
    deleteOrder(state, action) {
      state.items = state.items.filter((o) => o.id !== action.payload)
    },
  },
})

export const { createOrder, updateOrderStatus, cancelOrder, deleteOrder } = ordersSlice.actions

export const selectOrders = (state) => state.orders.items
export const selectUsers = (state) => state.users.items
export const selectAllProducts = (state) => state.products.items

export const selectAdminStats = createSelector(
  [selectOrders, selectUsers, selectAllProducts],
  (orders, users, products) => {
    const delivered = orders.filter((o) => o.status === 'Delivered')
    const totalOrders = orders.length
    const deliveredOrders = delivered.length
    const totalRevenue = delivered.reduce((sum, o) => sum + Number(o.total || 0), 0)
    const totalUsers = users.filter((u) => u.role === 'customer').length
    const pendingOrders = orders.filter((o) => o.status === 'Pending').length

    const revenueByDay = Array.from({ length: 7 }, (_, index) => {
      const d = new Date()
      d.setHours(0, 0, 0, 0)
      d.setDate(d.getDate() - (6 - index))
      const key = d.toISOString().slice(0, 10)
      const dayOrders = orders.filter((o) => o.createdAt?.slice(0, 10) === key && o.status !== 'Cancelled')
      return {
        date: d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
        revenue: dayOrders.reduce((sum, o) => sum + Number(o.total || 0), 0),
        orders: dayOrders.length,
      }
    })

    const sold = {}
    orders
      .filter((o) => o.status !== 'Cancelled')
      .forEach((o) =>
        (o.items || []).forEach((item) => {
          if (!sold[item.productId]) {
            const product = products.find((p) => p.id === item.productId)
            sold[item.productId] = {
              id: item.productId,
              name: item.name,
              image: item.image,
              price: item.price,
              quantity: 0,
              revenue: 0,
              category: product?.category || 'Other',
            }
          }
          sold[item.productId].quantity += item.quantity
          sold[item.productId].revenue += item.price * item.quantity
        })
      )

    const popularProducts = Object.values(sold)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5)

    return { totalOrders, deliveredOrders, totalRevenue, totalUsers, pendingOrders, revenueByDay, popularProducts }
  }
)

export default ordersSlice.reducer
