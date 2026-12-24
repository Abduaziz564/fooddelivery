import { createSlice } from '@reduxjs/toolkit'
import { initialProducts } from '../../data/products'
import { uid } from '../../utils/format'

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: initialProducts },
  reducers: {
    addProduct: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(data) {
        return {
          payload: {
            ...data,
            id: data.id || uid('p'),
            price: Number(data.price) || 0,
            oldPrice: data.oldPrice ? Number(data.oldPrice) : null,
            rating: Number(data.rating) || 4.5,
            reviewsCount: Number(data.reviewsCount) || 0,
            reviews: data.reviews || [],
            popular: Boolean(data.popular),
          },
        }
      },
    },
    updateProduct(state, action) {
      const { id, changes } = action.payload
      const index = state.items.findIndex((p) => p.id === id)
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...changes,
          id,
          price: Number(changes.price ?? state.items[index].price),
        }
      }
    },
    deleteProduct(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload)
    },
    addReview(state, action) {
      const { productId, review } = action.payload
      const product = state.items.find((p) => p.id === productId)
      if (product) {
        product.reviews = [review, ...(product.reviews || [])]
        product.reviewsCount = (product.reviewsCount || 0) + 1
        const total = product.reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0)
        product.rating = Math.round((total / product.reviews.length) * 10) / 10
      }
    },
  },
})

export const { addProduct, updateProduct, deleteProduct, addReview } = productsSlice.actions
export default productsSlice.reducer
