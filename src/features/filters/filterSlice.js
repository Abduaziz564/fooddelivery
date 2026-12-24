import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  search: '',
  category: 'all',
  restaurantId: 'all',
  minPrice: 0,
  maxPrice: 300000,
  sortBy: 'popular',
}

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilter(state, action) {
      const { key, value } = action.payload
      if (key in state) state[key] = value
    },
    setPriceRange(state, action) {
      state.minPrice = Number(action.payload[0]) || 0
      state.maxPrice = Number(action.payload[1]) || 300000
    },
    resetFilters() {
      return initialState
    },
  },
})

export const { setFilter, setPriceRange, resetFilters } = filterSlice.actions
export default filterSlice.reducer
