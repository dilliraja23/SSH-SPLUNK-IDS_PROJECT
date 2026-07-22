import { Bell, RefreshCw, LogOut, X, Sun, Moon, Menu } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { modules } from '../data/modules'
import { useTheme } from '../contexts/ThemeContext'

const mockNotifications = [
  { id: 1, type: 'Deception Credentials', severity: 'critical', title: 'Deception probe: svc_backup_restore', time: '2 min ago' },
  { id: 2, type: 'Adaptive Baseline', severity: 'high', title: 'Baseline breach on WIN-SRV-01', time: '8 min ago' },
  { id: 3, type: 'Brute Force', severity: 'high', title: '47 failures from 192.168.1.100', time: '12 min ago' },
  { id: 4, type: 'Distributed Brute Force', severity: 'medium', title: 'Distributed attack from 10.0.0.50', time: '45 min ago' },
  { id: 5, type: 'Brute Force', severity: 'medium', title: '15 failures from 172.16.0.20', time: '1 hr ago' },
  { id: 6, type: 'Adaptive Baseline', severity: 'low', title: 'Minor baseline deviation on WIN-SRV-02', time: '2 hr ago' },
  { id: 7, type: 'System', severity: 'info', title: 'Splunk sync completed successfully', time: '3 hr ago' },
]

const getSeverityColor = (severity) => {
  switch (severity) {
    case 'critical':
      return 'bg-red-500/15 text-red-600'
    case 'high':
      return 'bg-orange-500/15 text-orange-600'
    case 'medium':
      return 'bg-yellow-500/15 text-yellow-600'
    case 'low':
      return 'bg-blue-500/15 text-blue-600'
    default:
      return 'bg-slate-500/15 text-slate-600'
  }
}

export default function Header({ onMenuClick = () => {} }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [showNotifications, setShowNotifications] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const current = modules.find((m) => m.path === location.pathname) || modules[0]

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <header 
      className="sticky top-0 z-20 border-b px-6 py-4 backdrop-blur-md transition-colors duration-300"
      style={{
        borderColor: 'var(--border-color)',
        background: 'var(--glass-bg-start)'
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all hover:border-cyan-500 hover:text-cyan-500 md:hidden"
            style={{
              borderColor: 'var(--border-color)',
              background: 'var(--glass-bg-end)',
              color: 'var(--text-muted)'
            }}
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <p className="hidden text-xs sm:block" style={{ color: 'var(--text-muted)' }}>Windows OpenSSH · Splunk Enterprise</p>
            <p className="truncate text-sm font-medium" style={{ color: 'var(--text-color)' }}>{current.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 relative">
          <button 
            type="button" 
            onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
            className="flex h-9 w-9 items-center justify-center rounded-lg border transition-all hover:border-cyan-500 hover:text-cyan-500"
            style={{ 
              borderColor: 'var(--border-color)', 
              background: 'var(--glass-bg-end)',
              color: 'var(--text-muted)'
            }}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button 
            type="button" 
            className="flex items-center gap-2 rounded-lg border transition-all hover:border-cyan-500 hover:text-cyan-500 px-3 py-2 text-xs font-medium"
            style={{ 
              borderColor: 'var(--border-color)', 
              background: 'var(--glass-bg-end)',
              color: 'var(--text-muted)'
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sync Splunk</span>
          </button>
          <button 
            type="button" 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border transition-all hover:border-cyan-500 hover:text-cyan-500"
            style={{ 
              borderColor: 'var(--border-color)', 
              background: 'var(--glass-bg-end)',
              color: 'var(--text-muted)'
            }}
          >
            <Bell className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">7</span>
          </button>
          {showNotifications && (
            <div 
              className="absolute top-full right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] max-h-96 overflow-y-auto rounded-xl shadow-lg z-50 border"
              style={{ 
                borderColor: 'var(--border-color)', 
                background: 'var(--glass-bg-start)'
              }}
            >
              <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'var(--border-color)' }}>
                <h3 className="text-sm font-semibold" style={{ color: 'var(--text-color)' }}>Notifications</h3>
                <button 
                  onClick={() => setShowNotifications(false)}
                  style={{ color: 'var(--text-muted)' }}
                  className="hover:text-cyan-500 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
                {mockNotifications.map((notif) => (
                  <div key={notif.id} className="p-4 hover:bg-cyan-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getSeverityColor(notif.severity)}`}>
                            {notif.type}
                          </span>
                          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{notif.time}</span>
                        </div>
                        <p className="text-sm" style={{ color: 'var(--text-color)' }}>{notif.title}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
                <button 
                  onClick={() => navigate('/notifications')}
                  className="w-full text-center text-xs font-medium text-cyan-500 hover:text-cyan-600 transition-colors"
                >
                  View all notification settings
                </button>
              </div>
            </div>
          )}
          <button 
            onClick={handleLogout}
            type="button" 
            className="flex items-center gap-2 rounded-lg border transition-all hover:border-red-500 hover:text-red-500 px-3 py-2 text-xs font-medium"
            style={{ 
              borderColor: 'var(--border-color)', 
              background: 'var(--glass-bg-end)',
              color: 'var(--text-muted)'
            }}
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  )
}
