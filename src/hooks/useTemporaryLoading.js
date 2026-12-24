import { useEffect, useState } from 'react'

export const useTemporaryLoading = (delay = 280, deps = []) => {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), delay)
    return () => clearTimeout(timer)
  }, deps)
  return loading
}
