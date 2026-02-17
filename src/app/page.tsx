'use client'

import { useState, useEffect } from 'react'
import { FileUpload } from '@/components/FileUpload'
import { TranscriptCard } from '@/components/TranscriptCard'
import { DashboardStats } from '@/components/DashboardStats'
import { Transcript, ActionItem, processTranscript } from '@/lib/ai'
import { generateMarkdown, downloadFile } from '@/lib/utils'
import { 
  Home, 
  LayoutDashboard, 
  Settings, 
  Search, 
  Plus, 
  X,
  Check,
  Download,
  Moon,
  Sun,
  Loader2
} from 'lucide-react'

const initialTranscripts: Transcript[] = [
  {
    id: '1',
    title: 'Q3 Product Strategy Review',
    filename: 'q3_strategy.vtt',
    originalText: 'Sarah: Um, so we need to, uh, finalize the roadmap by Friday.\nJohn: Yeah, like, the design team needs to approve it first.',
    cleanedText: 'Sarah: We need to finalize the roadmap by Friday.\nJohn: The design team needs to approve it first.',
    actionItems: [
      { id: 'a1', task: 'Finalize Q3 roadmap', assignee: 'Sarah Chen', dueDate: '2024-03-15', completed: false },
      { id: 'a2', task: 'Review design mockups', assignee: 'Design Team', dueDate: '2024-03-14', completed: true }
    ],
    date: '2024-03-12',
    participants: ['Sarah Chen', 'John Miller', 'Emma Davis'],
    status: 'completed'
  },
  {
    id: '2',
    title: 'Sprint 24 Planning Session',
    filename: 'sprint24_planning.txt',
    originalText: 'Mike: Uh, we have capacity for, um, three major features this sprint.\nLisa: I will, like, update the Jira board by tomorrow.',
    cleanedText: 'Mike: We have capacity for three major features this sprint.\nLisa: I will update the Jira board by tomorrow.',
    actionItems: [
      { id: 'a3', task: 'Update Jira board with sprint tasks', assignee: 'Lisa Wong', dueDate: '2024-03-13', completed: false },
      { id: 'a4', task: 'Assign story points to new features', assignee: 'Mike Ross', dueDate: '2024-03-14', completed: false }
    ],
    date: '2024-03-11',
    participants: ['Mike Ross', 'Lisa Wong', 'Dev Team'],
    status: 'completed'
  },
  {
    id: '3',
    title: 'Client Onboarding: Acme Corp',
    filename: 'acme_onboarding.srt',
    originalText: 'Alex: So, uh, we need to send the, um, welcome packet by EOD.\nJordan: I will schedule the, like, kickoff call for next Tuesday.',
    cleanedText: 'Alex: We need to send the welcome packet by EOD.\nJordan: I will schedule the kickoff call for next Tuesday.',
    actionItems: [
      { id: 'a5', task: 'Send welcome packet to Acme Corp', assignee: 'Alex Thompson', dueDate: '2024-03-12', completed: true },
      { id: 'a6', task: 'Schedule kickoff call', assignee: 'Jordan Lee', dueDate: '2024-03-19', completed: false }
    ],
    date: '2024-03-10',
    participants: ['Alex Thompson', 'Jordan Lee'],
    status: 'completed'
  },
  {
    id: '4',
    title: 'Weekly Engineering Standup',
    filename: 'eng_standup_mar8.txt',
    originalText: 'Chris: The, uh, deployment pipeline is, like, fixed now.\nPat: I need to, um, review the PRs by end of day.',
    cleanedText: 'Chris: The deployment pipeline is fixed now.\nPat: I need to review the PRs by end of day.',
    actionItems: [
      { id: 'a7', task: 'Review open PRs', assignee: 'Pat Garcia', dueDate: '2024-03-08', completed: true },
      { id: 'a8', task: 'Monitor deployment metrics', assignee: 'Chris Martinez', dueDate: '2024-03-09', completed: false }
    ],
    date: '2024-03-08',
    participants: ['Chris Martinez', 'Pat Garcia', 'Sam Taylor'],
    status: 'completed'
  },
  {
    id: '5',
    title: 'Board Meeting: Funding Round',
    filename: 'board_funding.vtt',
    originalText: 'CEO: We, uh, need to prepare the, um, pitch deck for investors.\nCFO: I will, like, have the financials ready by Monday.',
    cleanedText: 'CEO: We need to prepare the pitch deck for investors.\nCFO: I will have the financials ready by Monday.',
    actionItems: [
      { id: 'a9', task: 'Prepare investor pitch deck', assignee: 'CEO Office', dueDate: '2024-03-18', completed: false },
      { id: 'a10', task: 'Finalize Q1 financial reports', assignee: 'CFO', dueDate: '2024-03-18', completed: false }
    ],
    date: '2024-03-07',
    participants: ['Board Members', 'Executive Team'],
    status: 'completed'
  },
  {
    id: '6',
    title: 'UX Research Synthesis',
    filename: 'ux_research_mar6.txt',
    originalText: 'Researcher: The, uh, user interviews show that, like, navigation is confusing.\nDesigner: I will create, um, wireframes by Friday.',
    cleanedText: 'Researcher: The user interviews show that navigation is confusing.\nDesigner: I will create wireframes by Friday.',
    actionItems: [
      { id: 'a11', task: 'Create new navigation wireframes', assignee: 'Design Team', dueDate: '2024-03-15', completed: false },
      { id: 'a12', task: 'Schedule usability testing', assignee: 'UX Research', dueDate: '2024-03-20', completed: false }
    ],
    date: '2024-03-06',
    participants: ['UX Team', 'Product Managers'],
    status: 'completed'
  },
  {
    id: '7',
    title: 'Sales Pipeline Review',
    filename: 'sales_pipeline_mar5.vtt',
    originalText: 'Sales Lead: We, uh, need to follow up with, um, Enterprise leads.\nRep: I will send the, like, proposals by Wednesday.',
    cleanedText: 'Sales Lead: We need to follow up with Enterprise leads.\nRep: I will send the proposals by Wednesday.',
    actionItems: [
      { id: 'a13', task: 'Send proposals to Enterprise leads', assignee: 'Sales Team', dueDate: '2024-03-13', completed: true },
      { id: 'a14', task: 'Update CRM with new contacts', assignee: 'Sales Ops', dueDate: '2024-03-12', completed: false }
    ],
    date: '2024-03-05',
    participants: ['Sales Team', 'Sales Ops'],
    status: 'completed'
  },
  {
    id: '8',
    title: 'Infrastructure Post-Mortem',
    filename: 'infra_postmortem.txt',
    originalText: 'SRE: The, uh, outage was caused by, like, a configuration error.\nLead: We need to, um, update runbooks by Friday.',
    cleanedText: 'SRE: The outage was caused by a configuration error.\nLead: We need to update runbooks by Friday.',
    actionItems: [
      { id: 'a15', task: 'Update incident runbooks', assignee: 'SRE Team', dueDate: '2024-03-15', completed: false },
      { id: 'a16', task: 'Implement additional monitoring', assignee: 'Platform Team', dueDate: '2024-03-22', completed: false }
    ],
    date: '2024-03-04',
    participants: ['SRE Team', 'Platform Engineering'],
    status: 'completed'
  },
  {
    id: '9',
    title: 'Design System Workshop',
    filename: 'design_system_mar1.vtt',
    originalText: 'Designer: We should, uh, standardize the, um, color tokens.\nDev: I will update the, like, component library.',
    cleanedText: 'Designer: We should standardize the color tokens.\nDev: I will update the component library.',
    actionItems: [
      { id: 'a17', task: 'Standardize color tokens', assignee: 'Design System Team', dueDate: '2024-03-08', completed: true },
      { id: 'a18', task: 'Update component library', assignee: 'Frontend Team', dueDate: '2024-03-10', completed: true }
    ],
    date: '2024-03-01',
    participants: ['Design Team', 'Frontend Developers'],
    status: 'completed'
  },
  {
    id: '10',
    title: 'Customer Success Check-in',
    filename: 'cs_checkin_feb28.txt',
    originalText: 'CSM: The, uh, churn rate is, like, higher than expected.\nManager: We need to, um, schedule retention calls.',
    cleanedText: 'CSM: The churn rate is higher than expected.\nManager: We need to schedule retention calls.',
    actionItems: [
      { id: 'a19', task: 'Schedule retention calls for at-risk accounts', assignee: 'CS Team', dueDate: '2024-03-05', completed: false },
      { id: 'a20', task: 'Analyze churn patterns', assignee: 'Data Team', dueDate: '2024-03-10', completed: false }
    ],
    date: '2024-02-28',
    participants: ['Customer Success', 'Data Analytics'],
    status: 'completed'
  },
  {
    id: '11',
    title: 'Security Audit Review',
    filename: 'security_audit_feb27.vtt',
    originalText: 'Security: We found, uh, three critical vulnerabilities.\nCTO: The team must, like, patch these by end of week.',
    cleanedText: 'Security: We found three critical vulnerabilities.\nCTO: The team must patch these by end of week.',
    actionItems: [
      { id: 'a21', task: 'Patch critical vulnerabilities', assignee: 'Security Team', dueDate: '2024-03-01', completed: true },
      { id: 'a22', task: 'Update security policies', assignee: 'Compliance', dueDate: '2024-03-15', completed: false }
    ],
    date: '2024-02-27',
    participants: ['Security Team', 'Engineering Leads'],
    status: 'completed'
  },
  {
    id: '12',
    title: 'Quarterly All-Hands',
    filename: 'allhands_feb26.txt',
    originalText: 'CEO: Our, uh, revenue grew by 40% this quarter.\nHR: We are, like, hiring for 10 new positions.',
    cleanedText: 'CEO: Our revenue grew by 40% this quarter.\nHR: We are hiring for 10 new positions.',
    actionItems: [
      { id: 'a23', task: 'Post recording to internal wiki', assignee: 'Internal Comms', dueDate: '2024-02-28', completed: true },
      { id: 'a24', task: 'Update job postings', assignee: 'Recruiting', dueDate: '2024-03-01', completed: true }
    ],
    date: '2024-02-26',
    participants: ['All Staff'],
    status: 'completed'
  }
]

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [transcripts, setTranscripts] = useState<Transcript[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error'} | null>(null)
  const [processing, setProcessing] = useState(false)
  const [userName, setUserName] = useState('')
  const [darkMode, setDarkMode] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newTranscriptTitle, setNewTranscriptTitle] = useState('')
  const [newTranscriptContent, setNewTranscriptContent] = useState('')
  const [titleError, setTitleError] = useState('')
  const [contentError, setContentError] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('transcripts')
    const savedName = localStorage.getItem('userName')
    if (saved) {
      try {
        setTranscripts(JSON.parse(saved))
      } catch {
        setTranscripts(initialTranscripts)
      }
    } else {
      setTranscripts(initialTranscripts)
    }
    if (savedName) setUserName(savedName)
    setLoading(false)
  }, [])

  useEffect(() => {
    localStorage.setItem('transcripts', JSON.stringify(transcripts))
  }, [transcripts])

  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const handleFileProcess = async (content: string, filename: string) => {
    setProcessing(true)
    try {
      const { cleaned, actionItems } = await processTranscript(content)
      
      const newTranscript: Transcript = {
        id: Date.now().toString(),
        title: filename.replace(/\.[^/.]+$/, ''),
        filename,
        originalText: content,
        cleanedText: cleaned,
        actionItems: actionItems.map((item: any, idx: number) => ({
          id: `${Date.now()}-${idx}`,
          task: item.task || 'Untitled task',
          assignee: item.assignee || 'Unassigned',
          dueDate: item.dueDate || new Date().toISOString().split('T')[0],
          completed: false
        })),
        date: new Date().toISOString().split('T')[0],
        status: 'completed'
      }
      
      setTranscripts(prev => [newTranscript, ...prev])
      setToast({ message: 'Transcript processed successfully', type: 'success' })
    } catch (error) {
      setToast({ message: 'Failed to process transcript', type: 'error' })
    } finally {
      setProcessing(false)
    }
  }

  const handleDelete = (id: string) => {
    setTranscripts(prev => prev.filter(t => t.id !== id))
    setToast({ message: 'Transcript deleted', type: 'success' })
  }

  const handleToggleActionItem = (transcriptId: string, actionItemId: string) => {
    setTranscripts(prev => prev.map(t => {
      if (t.id !== transcriptId) return t
      return {
        ...t,
        actionItems: t.actionItems.map(item => 
          item.id === actionItemId ? { ...item, completed: !item.completed } : item
        )
      }
    }))
  }

  const handleExportAll = () => {
    const data = JSON.stringify(transcripts, null, 2)
    downloadFile(data, 'transcript-forge-backup.json', 'application/json')
    setToast({ message: 'Data exported to clipboard', type: 'success' })
  }

  const handleAddTranscript = (e: React.FormEvent) => {
    e.preventDefault()
    let hasError = false
    
    if (!newTranscriptTitle.trim()) {
      setTitleError('Title is required')
      hasError = true
    } else {
      setTitleError('')
    }
    
    if (!newTranscriptContent.trim()) {
      setContentError('Content is required')
      hasError = true
    } else {
      setContentError('')
    }
    
    if (hasError) return
    
    const newTranscript: Transcript = {
      id: Date.now().toString(),
      title: newTranscriptTitle,
      filename: `${newTranscriptTitle}.txt`,
      originalText: newTranscriptContent,
      cleanedText: newTranscriptContent,
      actionItems: [],
      date: new Date().toISOString().split('T')[0],
      status: 'completed'
    }
    
    setTranscripts(prev => [newTranscript, ...prev])
    setNewTranscriptTitle('')
    setNewTranscriptContent('')
    setShowAddModal(false)
    setToast({ message: 'Transcript added', type: 'success' })
  }

  const filteredTranscripts = transcripts
    .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return 0
    })

  const completedCount = transcripts.reduce(
    (acc, t) => acc + t.actionItems.filter(i => i.completed).length, 0
  )
  const totalItems = transcripts.reduce((acc, t) => acc + t.actionItems.length, 0)
  const completionRate = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-cyan-400/20 rounded animate-pulse" />
          <div className="text-cyan-400 font-mono">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <nav className="sticky top-0 z-50 bg-gray-900/90 border-b border-cyan-500/20 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-pink-500 rounded" />
            <span className="font-bold text-cyan-50 tracking-tight">TranscriptForge</span>
          </div>
          
          <div className="flex items-center gap-1">
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-cyan-400/10 text-cyan-400' 
                    : 'text-cyan-400/60 hover:text-cyan-400 hover:bg-cyan-400/5'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-cyan-50">Process Transcripts</h1>
                <p className="text-cyan-400/60 text-sm mt-1">Upload meeting recordings to extract action items</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold rounded hover:shadow-[0_0_30px_rgba(6,182,212,.5)] active:scale-95 transition-all"
              >
                <Plus className="w-4 h-4" />
                New Transcript
              </button>
            </div>

            <FileUpload onFileProcess={handleFileProcess} disabled={processing} />
            
            {processing && (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-cyan-400 mr-2" />
                <span className="text-cyan-400 font-mono">Processing with AI...</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/40" />
                <input
                  type="text"
                  placeholder="Search transcripts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-10 pr-4 bg-gray-900 border border-cyan-500/30 rounded text-cyan-50 placeholder:text-cyan-400/30 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 text-sm"
                />
              </div>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-9 px-3 bg-gray-900 border border-cyan-500/30 rounded text-cyan-50 text-sm focus:border-cyan-400 focus:outline-none"
              >
                <option value="date">Sort by Date</option>
                <option value="title">Sort by Title</option>
              </select>
            </div>

            {filteredTranscripts.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-cyan-500/30 rounded-lg">
                <FileText className="w-12 h-12 text-cyan-400/30 mx-auto mb-4" />
                <p className="text-cyan-50 font-medium mb-2">No transcripts yet</p>
                <p className="text-cyan-400/50 text-sm mb-4">Upload your first meeting transcript to get started</p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 rounded text-cyan-400 text-sm font-medium hover:bg-cyan-400/20 transition-colors"
                >
                  Add your first transcript
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredTranscripts.map(transcript => (
                  <TranscriptCard
                    key={transcript.id}
                    transcript={transcript}
                    onDelete={handleDelete}
                    onToggleActionItem={handleToggleActionItem}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-cyan-50">Dashboard</h1>
              <p className="text-cyan-400/60 text-sm mt-1">Overview of your meeting transcripts and action items</p>
            </div>
            
            <DashboardStats transcripts={transcripts} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-4">
                <h3 className="font-semibold text-cyan-50 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {transcripts.slice(0, 5).map(t => (
                    <div key={t.id} className="flex items-center justify-between py-2 border-b border-cyan-500/10 last:border-0">
                      <div>
                        <p className="text-sm text-cyan-50 font-medium">{t.title}</p>
                        <p className="text-xs text-cyan-400/50">{t.actionItems.length} action items</p>
                      </div>
                      <span className="text-xs text-cyan-400/60">{t.date}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-4">
                <h3 className="font-semibold text-cyan-50 mb-4">Completion Overview</h3>
                <div className="flex items-center justify-center py-8">
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="rgba(34, 211, 238, 0.1)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${completionRate * 2.83} 283`}
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-cyan-50">{completionRate}%</span>
                    </div>
                  </div>
                </div>
                <p className="text-center text-sm text-cyan-400/60">
                  {completedCount} of {totalItems} action items completed
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6 animate-fade-in max-w-2xl">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-cyan-50">Settings</h1>
              <p className="text-cyan-400/60 text-sm mt-1">Manage your preferences and data</p>
            </div>
            
            <div className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-cyan-50 mb-2">Display Name</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g., Alex Thompson"
                  className="w-full h-9 px-3 bg-black border border-cyan-500/30 rounded text-cyan-50 placeholder:text-cyan-400/30 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 text-sm"
                />
                <p className="text-xs text-cyan-400/50 mt-1">Used when assigning action items to yourself</p>
              </div>
              
              <div className="flex items-center justify-between py-4 border-t border-cyan-500/20">
                <div>
                  <label className="block text-sm font-medium text-cyan-50">Dark Mode</label>
                  <p className="text-xs text-cyan-400/50">Toggle between dark and light themes</p>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`p-2 rounded border transition-colors ${
                    darkMode 
                      ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400' 
                      : 'bg-gray-800 border-gray-700 text-gray-400'
                  }`}
                >
                  {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </button>
              </div>
              
              <div className="pt-4 border-t border-cyan-500/20">
                <label className="block text-sm font-medium text-cyan-50 mb-2">Data Export</label>
                <button
                  onClick={handleExportAll}
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 rounded text-cyan-400 text-sm font-medium hover:bg-cyan-400/20 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Export All Data (JSON)
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-cyan-500/50 rounded-lg w-full max-w-lg animate-slide-up">
            <div className="flex items-center justify-between p-4 border-b border-cyan-500/20">
              <h2 className="font-bold text-cyan-50">Add New Transcript</h2>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1 hover:bg-cyan-400/20 rounded text-cyan-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddTranscript} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-cyan-50 mb-1">Meeting Title</label>
                <input
                  type="text"
                  value={newTranscriptTitle}
                  onChange={(e) => setNewTranscriptTitle(e.target.value)}
                  placeholder="e.g., Sprint Planning March 2024"
                  className={`w-full h-9 px-3 bg-black border rounded text-cyan-50 placeholder:text-cyan-400/30 focus:outline-none focus:ring-2 text-sm ${
                    titleError ? 'border-red-500 focus:ring-red-500/20' : 'border-cyan-500/30 focus:border-cyan-400 focus:ring-cyan-400/20'
                  }`}
                />
                {titleError && <p className="text-red-400 text-xs mt-1">{titleError}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-cyan-50 mb-1">Transcript Content</label>
                <textarea
                  value={newTranscriptContent}
                  onChange={(e) => setNewTranscriptContent(e.target.value)}
                  placeholder="Paste transcript text here..."
                  rows={6}
                  className={`w-full px-3 py-2 bg-black border rounded text-cyan-50 placeholder:text-cyan-400/30 focus:outline-none focus:ring-2 text-sm font-mono resize-none ${
                    contentError ? 'border-red-500 focus:ring-red-500/20' : 'border-cyan-500/30 focus:border-cyan-400 focus:ring-cyan-400/20'
                  }`}
                />
                {contentError && <p className="text-red-400 text-xs mt-1">{contentError}</p>}
              </div>
              
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-cyan-400/70 hover:text-cyan-400 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold rounded hover:shadow-[0_0_20px_rgba(6,182,212,.4)] active:scale-95 transition-all text-sm"
                >
                  Add Transcript
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className={`fixed bottom-4 right-4 px-4 py-3 rounded-lg border shadow-lg animate-slide-up flex items-center gap-2 ${
          toast.type === 'success' 
            ? 'bg-gray-900 border-cyan-400/50 text-cyan-50' 
            : 'bg-gray-900 border-red-500/50 text-red-50'
        }`}>
          {toast.type === 'success' ? <Check className="w-4 h-4 text-cyan-400" /> : <X className="w-4 h-4 text-red-400" />}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}
    </div>
  )
}