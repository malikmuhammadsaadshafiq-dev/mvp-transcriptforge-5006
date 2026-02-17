'use client'

import { useState, useRef } from 'react'
import { Upload, FileText, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FileUploadProps {
  onFileProcess: (content: string, filename: string) => void
  disabled?: boolean
}

export function FileUpload({ onFileProcess, disabled }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    if (!file.name.match(/\.(vtt|srt|txt)$/i)) {
      alert('Please upload a .vtt, .srt, or .txt file')
      return
    }
    
    setFileName(file.name)
    setLoading(true)
    
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      setLoading(false)
      onFileProcess(content, file.name)
      setFileName(null)
    }
    reader.readAsText(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0])
    }
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      className={cn(
        'relative border-2 border-dashed rounded-lg p-8 transition-all duration-150',
        dragActive 
          ? 'border-cyan-400 bg-cyan-400/10' 
          : 'border-cyan-500/30 bg-gray-900/50 hover:border-cyan-500/50',
        disabled && 'opacity-50 pointer-events-none'
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".vtt,.srt,.txt"
        onChange={handleChange}
        className="hidden"
        disabled={disabled || loading}
      />
      
      <div className="flex flex-col items-center gap-3">
        {loading ? (
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-cyan-400 border-t-transparent" />
        ) : fileName ? (
          <>
            <FileText className="w-8 h-8 text-cyan-400" />
            <span className="text-cyan-50 font-medium">{fileName}</span>
            <button
              onClick={() => setFileName(null)}
              className="p-1 hover:bg-cyan-400/20 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <Upload className="w-8 h-8 text-cyan-400/70" />
            <div className="text-center">
              <p className="text-cyan-50 font-medium mb-1">Drop transcript file here</p>
              <p className="text-cyan-400/50 text-sm">or click to browse</p>
            </div>
            <button
              onClick={() => inputRef.current?.click()}
              className="mt-2 px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 rounded text-cyan-400 text-sm font-medium hover:bg-cyan-400/20 transition-colors"
            >
              Select File
            </button>
            <p className="text-cyan-400/40 text-xs mt-2">Supports .vtt, .srt, .txt</p>
          </>
        )}
      </div>
    </div>
  )
}