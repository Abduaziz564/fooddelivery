import { createSlice } from '@reduxjs/toolkit'

const initialState = { items: [] }

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload
      if (state.items.includes(id)) state.items = state.items.filter((x) => x !== id)
      else state.items.push(id)
    },
    removeFavorite(state, action) {
      state.items = state.items.filter((x) => x !== action.payload)
    },
    clearFavorites(state) {
      state.items = []
    },
  },
})

export const { toggleFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
