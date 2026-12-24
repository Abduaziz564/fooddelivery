import { createSlice } from '@reduxjs/toolkit'
import { demoHash } from '../../utils/format'
import { addUser, updateUser, addCashback, spendCashback } from '../users/usersSlice'

const initialState = { currentUser: null, token: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCurrentUser(state, action) {
      state.currentUser = action.payload
      state.token = action.payload ? `demo-token-${action.payload.id}` : null
    },
    patchCurrentUser(state, action) {
      if (state.currentUser) Object.assign(state.currentUser, action.payload)
    },
    logout(state) {
      state.currentUser = null
      state.token = null
    },
  },
})

export const { setCurrentUser, patchCurrentUser, logout } = authSlice.actions

export const loginDemo = (email, password) => (dispatch, getState) => {
  const normalized = String(email || '').trim().toLowerCase()
  const users = getState().users.items
  const user = users.find((u) => u.email.toLowerCase() === normalized)
  if (!user) return { ok: false, error: 'Account not found. Please register first.' }
  if (user.blocked) return { ok: false, error: 'This account has been blocked by an administrator.' }
  const isKnownDemo =
    (normalized === 'admin@foodexpress.uz' && password === 'admin123') ||
    (normalized === 'user@foodexpress.uz' && password === 'user123')
  const matchesHash = demoHash(password) === user.passwordHash
  if (!isKnownDemo && !matchesHash) return { ok: false, error: 'Invalid email or password.' }
  if (isKnownDemo && !matchesHash) return { ok: false, error: 'Invalid demo password.' }
  dispatch(setCurrentUser(user))
  return { ok: true, user }
}

export const registerDemo = (data) => (dispatch, getState) => {
  const email = String(data.email || '').trim().toLowerCase()
  const existing = getState().users.items.find((u) => u.email.toLowerCase() === email)
  if (existing) return { ok: false, error: 'An account with this email already exists.' }
  const user = {
    name: String(data.name || '').trim(),
    email,
    role: 'customer',
    phone: String(data.phone || '').trim(),
    address: String(data.address || '').trim(),
    cashback: 0,
    blocked: false,
    passwordHash: demoHash(data.password),
  }
  dispatch(addUser(user))
  const created = getState().users.items.find((u) => u.email === email)
  dispatch(setCurrentUser(created))
  return { ok: true, user: created }
}

export const updateProfileDemo = (changes) => (dispatch, getState) => {
  const current = getState().auth.currentUser
  if (!current) return
  dispatch(updateUser({ id: current.id, changes }))
  dispatch(patchCurrentUser(changes))
}

export const creditCashback = (userId, amount) => (dispatch, getState) => {
  dispatch(addCashback({ id: userId, amount }))
  const current = getState().auth.currentUser
  if (current && current.id === userId) {
    dispatch(patchCurrentUser({ cashback: (current.cashback || 0) + amount }))
  }
}

export const redeemCashback = (userId, amount) => (dispatch, getState) => {
  dispatch(spendCashback({ id: userId, amount }))
  const current = getState().auth.currentUser
  if (current && current.id === userId) {
    dispatch(patchCurrentUser({ cashback: Math.max(0, (current.cashback || 0) - amount) }))
  }
}

export default authSlice.reducer
