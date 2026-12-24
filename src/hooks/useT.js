import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { translate } from '../utils/i18n'

export const useT = () => {
  const language = useSelector((state) => state.theme.language)
  return useCallback((key) => translate(key, language), [language])
}
