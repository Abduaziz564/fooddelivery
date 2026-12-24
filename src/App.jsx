import { useEffect } from 'react'
import { Provider, useSelector } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { store } from './app/store'
import AppRoutes from './routes/AppRoutes'
import ErrorBoundary from './components/common/ErrorBoundary'

function ThemeEffect() {
  const mode = useSelector((state) => state.theme.mode)
  const language = useSelector((state) => state.theme.language)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark')
    document.documentElement.lang = language
  }, [mode, language])
  return null
}

export default function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <BrowserRouter>
          <ThemeEffect />
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 2800,
              style: {
                borderRadius: '12px',
                background: '#0F172A',
                color: '#FFFFFF',
                fontWeight: '600',
                fontSize: '13px',
              },
              success: { iconTheme: { primary: '#FF6B2C', secondary: '#FFFFFF' } },
            }}
          />
        </BrowserRouter>
      </Provider>
    </ErrorBoundary>
  )
}
