import { NavLink } from 'react-router-dom'
import { Shield, ChevronRight, X } from 'lucide-react'
import { modules } from '../data/modules'

export default function Sidebar({ isOpen = false, onClose = () => {} }) {
  return (
    <>
      {/* Mobile-only backdrop, shown while the drawer is open */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-72 flex-col border-r bg-white/95 backdrop-blur-xl transition-transform duration-300 ease-in-out md:translate-x-0 dark:bg-slate-950/95 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          borderColor: 'var(--border-color)',
        }}>
      <div className="flex items-center gap-3 border-b px-5 py-5" style={{ borderColor: 'var(--border-color)' }}>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 glow-accent">
          <Shield className="h-5 w-5 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-slate-900 dark:text-white">SSH Sentinel</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Splunk Adaptive IDS</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white md:hidden"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-300">
          16 Modules
        </p>
        <ul className="space-y-0.5">
          {modules.map((mod) => {
            const Icon = mod.icon
            return (
              <li key={mod.path}>
                <NavLink
                  to={mod.path}
                  end={mod.path === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                      isActive
                        ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-100 shadow-sm shadow-cyan-500/10'
                        : 'text-slate-700 hover:bg-blue-500/10 hover:text-blue-600 dark:text-slate-100 dark:hover:text-blue-300'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${isActive ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-100' : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800/80 dark:text-white'}`}>
                        {mod.id}
                      </span>
                      <Icon className="h-4 w-4 shrink-0 opacity-70" style={{ color: isActive ? '#06b6d4' : 'inherit' }} />
                      <span className="truncate font-medium">{mod.name}</span>
                      <ChevronRight className={`ml-auto h-3.5 w-3.5 transition-opacity ${isActive ? 'opacity-70' : 'opacity-0 group-hover:opacity-50'}`} />
                    </>
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t p-4" style={{ borderColor: 'var(--border-color)' }}>
        <div className="rounded-lg bg-slate-100 dark:bg-slate-800/40 p-3">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300">Splunk Index</p>
          <p className="font-mono text-xs text-cyan-600 dark:text-cyan-400">ssh_security</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs text-slate-600 dark:text-slate-200">Forwarder connected</span>
          </div>
        </div>
      </div>
      </aside>
    </>
  )
}