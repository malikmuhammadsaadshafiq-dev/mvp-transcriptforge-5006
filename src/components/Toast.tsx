'use client'

import { useEffect } from 'react'
import { CheckCircle2, X, AlertCircle } from 'lucide-react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border shadow-lg animate-in slide-in-from-bottom-2 ${
        type === 'error'
          ? 'bg-[var(--color-error)]/10 border-[var(--color-error)]/20 text-[var(--color-error)]'
          : 'bg-[var(--color-success)]/10 border-[var(--color-success)]/20 text-[var(--color-success)]'
      }`}
    >
      {type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-70">
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}