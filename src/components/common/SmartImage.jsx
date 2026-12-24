import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function SmartImage({ src, alt, className = '', ...props }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-brand-50 to-slate-100 text-slate-400 dark:from-navy-700 dark:to-navy-800 ${className}`}>
        <ImageOff className="h-8 w-8 opacity-60" />
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...props}
    />
  )
}
