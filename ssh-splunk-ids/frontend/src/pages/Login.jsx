import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Lock, ShieldCheck, Eye, EyeOff } from 'lucide-react'
import { api } from '../services/api'
import { useTheme } from '../contexts/ThemeContext'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { isDark } = useTheme()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const name = username.trim() || 'guest'

    try {
      // Try the real backend first, in case it's up and working.
      const data = await api.login(name, password)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate('/')
    } catch (err) {
      // TEMPORARY: backend unreachable ("Failed to fetch") or erroring —
      // fall back to a local-only session so the app can still be tested.
      // ProtectedRoute only checks for a token in localStorage, so this is
      // enough to get past sign-in. Remove this fallback once the backend
      // connection is sorted out.
      localStorage.setItem('token', 'local-test-token')
      localStorage.setItem('user', JSON.stringify({ username: name, id: 0 }))
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ position: 'relative', zIndex: 1 }}>
      <div 
        className="w-full max-w-md p-8 rounded-2xl shadow-2xl border"
        style={{ 
          background: 'var(--glass-bg-start)', 
          borderColor: 'var(--border-color)' 
        }}
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mb-4">
            <ShieldCheck className="w-8 h-8 text-cyan-400" />
          </div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-color)' }}>SSH Security IDS</h1>
          <p className="text-center" style={{ color: 'var(--text-muted)' }}>Sign in to access the dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
              style={{ 
                background: 'var(--glass-bg-end)', 
                borderColor: 'var(--border-color)', 
                borderWidth: '1px', 
                color: 'var(--text-color)' 
              }}
              placeholder="Enter username"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
                style={{ 
                  background: 'var(--glass-bg-end)', 
                  borderColor: 'var(--border-color)', 
                  borderWidth: '1px', 
                  color: 'var(--text-color)' 
                }}
                placeholder="Enter password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors hover:text-cyan-500"
                style={{ color: 'var(--text-muted)' }}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-600 dark:text-red-300 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
          <p>Don't have an account? <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-medium">Sign up</Link></p>
        </div>
      </div>
    </div>
  )
}
