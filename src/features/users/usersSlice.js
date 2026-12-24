import { createSlice } from '@reduxjs/toolkit'
import { initialDemoUsers } from '../../data/products'
import { uid } from '../../utils/format'

const initialState = { items: initialDemoUsers }

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(user) {
        return { payload: { ...user, id: user.id || uid('u'), createdAt: new Date().toISOString() } }
      },
    },
    updateUser(state, action) {
      const { id, changes } = action.payload
      const user = state.items.find((u) => u.id === id)
      if (user) Object.assign(user, changes)
    },
    deleteUser(state, action) {
      state.items = state.items.filter((u) => u.id !== action.payload)
    },
    toggleBlockUser(state, action) {
      const user = state.items.find((u) => u.id === action.payload)
      if (user) user.blocked = !user.blocked
    },
    addCashback(state, action) {
      const { id, amount } = action.payload
      const user = state.items.find((u) => u.id === id)
      if (user) user.cashback = (user.cashback || 0) + amount
    },
    spendCashback(state, action) {
      const { id, amount } = action.payload
      const user = state.items.find((u) => u.id === id)
      if (user) user.cashback = Math.max(0, (user.cashback || 0) - amount)
    },
  },
})

export const { addUser, updateUser, deleteUser, toggleBlockUser, addCashback, spendCashback } = usersSlice.actions
export default usersSlice.reducer
