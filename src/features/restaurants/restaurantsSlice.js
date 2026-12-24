import { createSlice } from '@reduxjs/toolkit'
import { initialRestaurants } from '../../data/restaurants'
import { uid } from '../../utils/format'

const restaurantsSlice = createSlice({
  name: 'restaurants',
  initialState: { items: initialRestaurants },
  reducers: {
    addRestaurant: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(data) {
        return { payload: { ...data, id: data.id || uid('r'), rating: Number(data.rating) || 4.5, reviews: Number(data.reviews) || 0 } }
      },
    },
    updateRestaurant(state, action) {
      const { id, changes } = action.payload
      const index = state.items.findIndex((r) => r.id === id)
      if (index !== -1) state.items[index] = { ...state.items[index], ...changes, id }
    },
    deleteRestaurant(state, action) {
      state.items = state.items.filter((r) => r.id !== action.payload)
    },
  },
})

export const { addRestaurant, updateRestaurant, deleteRestaurant } = restaurantsSlice.actions
export default restaurantsSlice.reducer
