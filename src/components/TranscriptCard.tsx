'use client'

import { useState } from 'react'
import { FileText, Trash2, CheckCircle2, Clock, User, MoreHorizontal, Loader2 } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { cn } from '@/lib/utils'

interface ActionItem {
  id: string
  task: string
  assignee: string
  dueDate: string
  completed: boolean
}

interface Transcript {
  id: string
  title: string
  date: string
  duration: string
  speakers: string[]
  actionItems: ActionItem[]
  status: 'processing' | 'completed' | 'error'
  fileType: 'vtt' | 'srt' | 'txt'
}

interface TranscriptCardProps {
  transcript: Transcript
  onClick: () => void
  onDelete: (id: string) => void
}

export function TranscriptCard({ transcript, onClick, onDelete }: TranscriptCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (showConfirm) {
      setIsDeleting(true)
      setTimeout(() => {
        onDelete(transcript.id)
      }, 150)
    } else {
      setShowConfirm(true)
      setTimeout(() => setShowConfirm(false), 3000)
    }
  }

  const completedCount = transcript.actionItems.filter(a => a.completed).length
  const totalCount = transcript.actionItems.length

  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4',
        'hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]',
        'transition-all duration-150 cursor-pointer',
        isDeleting && 'opacity-0 scale-95'
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-[var(--text-primary)] truncate pr-2">
            {transcript.title}
          </h3>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            {format(parseISO(transcript.date), 'MMM d, yyyy')} • {transcript.duration}
          </p>
        </div>
        {transcript.status === 'processing' ? (
          <Loader2 className="w-4 h-4 text-[var(--accent)] animate-spin" />
        ) : (
          <button
            onClick={handleDelete}
            className={cn(
              'p-1.5 rounded-md transition-all duration-150',
              showConfirm 
                ? 'bg-[var(--color-error)]/10 text-[var(--color-error)] opacity-100' 
                : 'opacity-0 group-hover:opacity-100 hover:bg-[var(--bg-active)] text-[var(--text-secondary)]'
            )}
            title={showConfirm ? 'Click again to confirm' : 'Delete'}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex -space-x-1.5">
          {transcript.speakers.slice(0, 3).map((speaker, idx) => (
            <div
              key={idx}
              className="w-6 h-6 rounded-full bg-[var(--bg-base)] border border-[var(--border-default)] flex items-center justify-center text-[10px] font-medium text-[var(--text-secondary)]"
              title={speaker}
            >
              {speaker.split(' ').map(n => n[0]).join('')}
            </div>
          ))}
        </div>
        <span className="text-xs text-[var(--text-tertiary)]">
          {transcript.speakers.length} participants
        </span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-default)]">
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1 text-[var(--text-secondary)]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {completedCount}/{totalCount}
          </span>
          <span className="flex items-center gap-1 text-[var(--text-secondary)]">
            <FileText className="w-3.5 h-3.5" />
            {transcript.fileType.toUpperCase()}
          </span>
        </div>
        <span
          className={cn(
            'text-xs px-2 py-0.5 rounded-full font-medium',
            transcript.status === 'completed'
              ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]'
              : transcript.status === 'error'
              ? 'bg-[var(--color-error)]/10 text-[var(--color-error)]'
              : 'bg-[var(--color-warning)]/10 text-[var(--color-warning)]'
          )}
        >
          {transcript.status === 'completed' ? 'Ready' : transcript.status === 'error' ? 'Error' : 'Processing'}
        </span>
      </div>
    </div>
  )
}