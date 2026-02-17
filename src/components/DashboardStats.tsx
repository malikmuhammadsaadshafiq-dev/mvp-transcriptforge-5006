'use client'

import { FileText, CheckCircle, Clock, Users } from 'lucide-react'
import { Transcript } from '@/lib/utils'

interface DashboardStatsProps {
  transcripts: Transcript[]
}

export function DashboardStats({ transcripts }: DashboardStatsProps) {
  const totalTranscripts = transcripts.length
  const totalActionItems = transcripts.reduce((acc, t) => acc + t.actionItems.length, 0)
  const completedItems = transcripts.reduce(
    (acc, t) => acc + t.actionItems.filter(i => i.completed).length, 0
  )
  const completionRate = totalActionItems > 0 ? Math.round((completedItems / totalActionItems) * 100) : 0
  
  const uniqueAssignees = new Set(
    transcripts.flatMap(t => t.actionItems.map(i => i.assignee))
  ).size

  const stats = [
    { label: 'Total Transcripts', value: totalTranscripts, icon: FileText, color: 'cyan' },
    { label: 'Action Items', value: totalActionItems, icon: Clock, color: 'pink' },
    { label: 'Completion Rate', value: `${completionRate}%`, icon: CheckCircle, color: 'green' },
    { label: 'Team Members', value: uniqueAssignees, icon: Users, color: 'purple' },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-gray-900/80 border border-cyan-500/20 rounded-lg p-4 hover:border-cyan-500/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-cyan-400/60 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold text-cyan-50 mt-1">{stat.value}</p>
            </div>
            <div className={`p-2 rounded bg-${stat.color}-400/10 text-${stat.color}-400`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}