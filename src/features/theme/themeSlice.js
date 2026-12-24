import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  mode: 'light',
  language: 'en',
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setMode(state, action) {
      state.mode = action.payload === 'dark' ? 'dark' : 'light'
    },
    toggleMode(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark'
    },
    setLanguage(state, action) {
      if (['uz', 'ru', 'en'].includes(action.payload)) state.language = action.payload
    },
  },
})

export const { setMode, toggleMode, setLanguage } = themeSlice.actions
export default themeSlice.reducer
