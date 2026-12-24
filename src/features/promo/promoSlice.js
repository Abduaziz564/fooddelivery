import { createSlice } from '@reduxjs/toolkit'
import { initialPromos } from '../../data/products'
import { uid } from '../../utils/format'

const promoSlice = createSlice({
  name: 'promo',
  initialState: { items: initialPromos, appliedCode: null },
  reducers: {
    addPromo: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(data) {
        return { payload: { ...data, id: data.id || uid('pm'), value: Number(data.value) || 0, minOrder: Number(data.minOrder) || 0 } }
      },
    },
    updatePromo(state, action) {
      const { id, changes } = action.payload
      const index = state.items.findIndex((p) => p.id === id)
      if (index !== -1) state.items[index] = { ...state.items[index], ...changes, id }
    },
    deletePromo(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload)
      if (state.appliedCode && state.items.every((p) => p.code !== state.appliedCode)) {
        state.appliedCode = null
      }
    },
    setAppliedCode(state, action) {
      state.appliedCode = action.payload
    },
    clearAppliedCode(state) {
      state.appliedCode = null
    },
  },
})

export const { addPromo, updatePromo, deletePromo, setAppliedCode, clearAppliedCode } = promoSlice.actions

export const applyPromoCode = (code, subtotal) => (dispatch, getState) => {
  const normalized = String(code || '').trim().toUpperCase()
  const promo = getState().promo.items.find((p) => p.code === normalized)
  if (!promo) return { ok: false, error: 'Promo code not found.' }
  if (!promo.active) return { ok: false, error: 'This promo code is inactive.' }
  if (promo.expiresAt && new Date(promo.expiresAt) < new Date()) return { ok: false, error: 'This promo code has expired.' }
  if (subtotal < promo.minOrder) return { ok: false, error: `Minimum order is ${promo.minOrder.toLocaleString()} so‘m.` }
  dispatch(setAppliedCode(normalized))
  return { ok: true, promo }
}

export default promoSlice.reducer
