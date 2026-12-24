import { Component } from 'react'
import { AlertCircle, RotateCcw } from 'lucide-react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Something went wrong' }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fe-container flex min-h-screen flex-col items-center justify-center py-16 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-rose-50 text-rose-500 dark:bg-rose-500/10">
            <AlertCircle className="h-10 w-10" />
          </div>
          <h1 className="mt-6 text-2xl font-extrabold text-navy-800 dark:text-white">Something went wrong</h1>
          <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
            {this.state.message}. Try reloading the page — your demo data is safely stored locally.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="fe-btn-primary mt-6"
          >
            <RotateCcw className="h-4 w-4" /> Reload app
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
