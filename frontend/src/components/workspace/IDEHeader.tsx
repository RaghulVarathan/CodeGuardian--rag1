import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogoMark } from '../Layout'
import type { Run } from '../../api/types'
import { resolveRunPresentation } from '../../api/presentation'

interface IDEHeaderProps {
  run?: Run
  runId: string
  onToggleFullScreen?: () => void
  isFullScreen?: boolean
}

const AVAILABLE_REPOS = [
  { name: 'Portfolio', language: 'TypeScript', branch: 'main', status: 'Active (3 runs)' },
  { name: 'CodeGuardian', language: 'TypeScript / React', branch: 'main', status: 'Active (7 runs)' },
  { name: 'JavaAPICheck', language: 'Java / Maven', branch: 'main', status: 'Active (1 run)' },
]

export function IDEHeader({ run, runId, onToggleFullScreen, isFullScreen }: IDEHeaderProps) {
  const [showRepoMenu, setShowRepoMenu] = useState(false)
  const [userSelectedRepo, setUserSelectedRepo] = useState<string | null>(null)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const presentation = resolveRunPresentation(run)
  const activeRepoName = userSelectedRepo || presentation.displayRepositoryName

  return (
    <header className="h-14 border-b border-white/[0.08] bg-[#070A0B] px-4 flex items-center justify-between shrink-0 select-none z-30 relative">
      {/* Left: Brand + Interactive Repo Selector */}
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2.5 group" aria-label="CodeGuardian home">
          <LogoMark className="h-7 w-7 drop-shadow-[0_0_8px_rgba(198,255,61,0.4)] transition-transform group-hover:scale-105" />
          <span className="font-display text-base font-bold tracking-tight text-white">
            Code<span className="text-lime">Guardian</span>
          </span>
        </Link>

        {/* Repository selector Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowRepoMenu(!showRepoMenu)}
            className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0F1518] px-3 py-1.5 text-xs text-zinc-200 hover:border-white/[0.2] transition-colors"
          >
            <svg className="h-3.5 w-3.5 text-zinc-400" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span className="font-mono">{activeRepoName}</span>
            <svg className={`h-3.5 w-3.5 text-zinc-500 transition-transform ${showRepoMenu ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showRepoMenu ? (
            <div className="absolute top-full left-0 mt-1.5 w-64 rounded-xl border border-white/[0.1] bg-[#0C1114] p-2 shadow-2xl z-50 font-mono text-xs">
              <div className="px-2 py-1 text-[10px] text-zinc-500 uppercase font-bold tracking-wider">
                Select Active Repository
              </div>
              {AVAILABLE_REPOS.map((r) => (
                <div
                  key={r.name}
                  onClick={() => {
                    setUserSelectedRepo(r.name)
                    setShowRepoMenu(false)
                  }}
                  className={`p-2 rounded-lg cursor-pointer transition-colors ${
                    activeRepoName === r.name ? 'bg-lime/10 text-lime border border-lime/30' : 'hover:bg-white/[0.05] text-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span>{r.name}</span>
                    <span className="text-[10px] text-zinc-500">{r.branch}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-1">
                    <span>{r.language}</span>
                    <span className="text-zinc-500">{r.status}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Center: Live Running Status Pill */}
      <div className={`flex items-center gap-2 rounded-full border ${presentation.headerBorder} ${presentation.headerBg} px-3.5 py-1 text-xs font-mono tracking-wider font-semibold shadow-sm`}>
        <span className={`h-2 w-2 rounded-full ${presentation.headerDot}`} />
        <span className={presentation.headerTone === 'lime' ? 'text-lime' : presentation.headerTone === 'amber' ? 'text-amber-400' : presentation.headerTone === 'cyan' ? 'text-cyan-400' : presentation.headerTone === 'red' ? 'text-red-400' : 'text-zinc-400'}>
          {presentation.headerStatus}
        </span>
      </div>

      {/* Right: Run ID + New Investigation + Interactive Icons */}
      <div className="flex items-center gap-3">
        <span className="hidden md:inline font-mono text-xs text-zinc-400">
          run {runId ? `${runId.slice(0, 8)}-${runId.slice(8, 12)}-${runId.slice(12, 16)}...` : '710b892e-766-c4b...'}
        </span>

        <Link
          to="/"
          className="rounded-lg border border-white/[0.12] bg-[#0F1518] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#162024] hover:border-lime/40 transition-colors"
        >
          New Investigation
        </Link>

        {/* Full screen toggle */}
        {onToggleFullScreen ? (
          <button
            type="button"
            aria-label={isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
            onClick={onToggleFullScreen}
            className={`p-1.5 rounded-lg hover:bg-[#0F1518] transition-colors ${
              isFullScreen ? 'text-lime' : 'text-zinc-400 hover:text-white'
            }`}
            title={isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        ) : null}

        {/* Notifications Button & Popover */}
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-1.5 rounded-lg hover:bg-[#0F1518] transition-colors ${
              showNotifications ? 'text-lime bg-[#0F1518]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>

          {showNotifications ? (
            <div className="absolute top-full right-0 mt-1.5 w-72 rounded-xl border border-white/[0.1] bg-[#0C1114] p-3 shadow-2xl z-50 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                <span className="font-bold text-white uppercase text-[11px]">Recent Events</span>
                <span className="text-[10px] text-lime">4 new</span>
              </div>
              <div className="space-y-1.5">
                <div className="p-2 rounded bg-white/[0.03] border border-white/[0.04]">
                  <p className="text-lime font-bold">✓ Validation Completed</p>
                  <p className="text-[10px] text-zinc-400">All 9 deterministic gates verified</p>
                  <p className="text-[9px] text-zinc-500 pt-0.5">2 min ago</p>
                </div>
                <div className="p-2 rounded bg-white/[0.03] border border-white/[0.04]">
                  <p className="text-purple-400 font-bold">✓ Failure DNA Indexed</p>
                  <p className="text-[10px] text-zinc-400">Fingerprint: NULL_OBJECT_ACCESS</p>
                  <p className="text-[9px] text-zinc-500 pt-0.5">4 min ago</p>
                </div>
                <div className="p-2 rounded bg-white/[0.03] border border-white/[0.04]">
                  <p className="text-blue-400 font-bold">✓ GhostTrace Reconstructed</p>
                  <p className="text-[10px] text-zinc-400">Identified root cause in PaymentService</p>
                  <p className="text-[9px] text-zinc-500 pt-0.5">6 min ago</p>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Settings Button & Popover */}
        <div className="relative">
          <button
            type="button"
            aria-label="Settings"
            onClick={() => setShowSettings(!showSettings)}
            className={`p-1.5 rounded-lg hover:bg-[#0F1518] transition-colors ${
              showSettings ? 'text-lime bg-[#0F1518]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>

          {showSettings ? (
            <div className="absolute top-full right-0 mt-1.5 w-80 rounded-xl border border-white/[0.1] bg-[#0C1114] p-4 shadow-2xl z-50 font-mono text-xs space-y-3">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                <span className="font-bold text-white uppercase text-[11px]">System Settings</span>
                <span className="text-[10px] text-lime">Active</span>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-bold">AI Provider</span>
                  <div className="flex items-center justify-between text-zinc-300 pt-0.5">
                    <span>OpenRouter (Claude 3.5 Sonnet)</span>
                    <span className="text-lime text-[10px]">Connected</span>
                  </div>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-bold">GitHub Delivery</span>
                  <div className="flex items-center justify-between text-zinc-300 pt-0.5">
                    <span>Personal Access Token</span>
                    <span className="text-lime text-[10px]">Configured</span>
                  </div>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-bold">Stage Timeout</span>
                  <div className="flex items-center justify-between text-zinc-300 pt-0.5">
                    <span>Command Timeout</span>
                    <span className="text-zinc-400">120s</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}
