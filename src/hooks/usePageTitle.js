import { useEffect } from 'react'

export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | FoodExpress` : 'FoodExpress — Fast, Fresh & Delicious'
  }, [title])
}
