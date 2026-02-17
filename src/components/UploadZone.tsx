'use client'

import { useState, useCallback } from 'react'
import { Upload, FileText, Loader2 } from 'lucide-react'

interface UploadZoneProps {
  onFileSelect: (file: File) => void
  isProcessing?: boolean
}

export function UploadZone({ onFileSelect, isProcessing }: UploadZoneProps) {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0])
    }
  }, [onFileSelect])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0])
    }
  }

  return (
    <div
      className={`relative border-2 border-dashed rounded-lg p-8 transition-all duration-150 ${
        dragActive 
          ? 'border-[var(--accent)] bg-[var(--accent)]/5' 
          : 'border-[var(--border-default)] hover:border-[var(--border-strong)]'
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept=".vtt,.srt,.txt"
        onChange={handleChange}
        className="hidden"
        id="file-upload"
        disabled={isProcessing}
      />
      <label
        htmlFor="file-upload"
        className={`flex flex-col items-center gap-3 cursor-pointer ${isProcessing ? 'pointer-events-none opacity-50' : ''}`}
      >
        {isProcessing ? (
          <Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" />
        ) : (
          <Upload className="w-8 h-8 text-[var(--text-tertiary)]" />
        )}
        <div className="text-center">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            {isProcessing ? 'Processing transcript...' : 'Drop transcript files here or click to browse'}
          </p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            Supports VTT, SRT, and TXT formats
          </p>
        </div>
      </label>
    </div>
  )
}