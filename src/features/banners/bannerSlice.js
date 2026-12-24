import { createSlice } from '@reduxjs/toolkit'
import { initialBanners } from '../../data/products'
import { uid } from '../../utils/format'

const bannerSlice = createSlice({
  name: 'banners',
  initialState: { items: initialBanners },
  reducers: {
    addBanner: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(data) {
        return { payload: { ...data, id: data.id || uid('b') } }
      },
    },
    updateBanner(state, action) {
      const { id, changes } = action.payload
      const index = state.items.findIndex((b) => b.id === id)
      if (index !== -1) state.items[index] = { ...state.items[index], ...changes, id }
    },
    deleteBanner(state, action) {
      state.items = state.items.filter((b) => b.id !== action.payload)
    },
    toggleBanner(state, action) {
      const banner = state.items.find((b) => b.id === action.payload)
      if (banner) banner.active = !banner.active
    },
  },
})

export const { addBanner, updateBanner, deleteBanner, toggleBanner } = bannerSlice.actions
export default bannerSlice.reducer
