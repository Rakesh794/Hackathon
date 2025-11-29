import { useState, useEffect } from "react"
import { useAuth } from "../../context/auth-context"
import { useForm } from "../../hooks/useApi"
import LoadingSpinner from "../common/LoadingSpinner"
import ServerStatus from "../common/ServerStatus"

export default function LoginPage() {
  const { login, error, clearError } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [captcha, setCaptcha] = useState('')
  const [captchaInput, setCaptchaInput] = useState('')
  const [captchaError, setCaptchaError] = useState('')

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let result = ''
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setCaptcha(result)
    setCaptchaInput('')
    setCaptchaError('')
  }

  useEffect(() => {
    generateCaptcha()
  }, [])

  const validationRules = {
    username: (value) => {
      if (!value) return 'Username is required'
      return ''
    },
    password: (value) => !value ? 'Password is required' : ''
  }

  const { values, errors, handleChange, handleBlur, validate } = useForm(
    { username: '', password: '', role: 'student' },
    validationRules
  )

  const handleLogin = async (e) => {
    e.preventDefault()
    
    const isDemoAccount = values.username.includes('@example.com')
    
    if (!isDemoAccount && captchaInput.toLowerCase() !== captcha.toLowerCase()) {
      setCaptchaError('CAPTCHA does not match')
      generateCaptcha()
      return
    }
    
    if (!validate()) return

    setIsLoading(true)
    clearError()
    setCaptchaError('')

    try {
      await login(values.username, values.password, values.role)
      window.location.href = '/dashboard'
    } catch (err) {
      generateCaptcha()
    } finally {
      setIsLoading(false)
    }
  }

  const setDemo = (demoRole, demoUsername) => {
    handleChange('role', demoRole)
    handleChange('username', demoUsername)
    
    const passwords = {
      "2400032966@kluniversity.in": "KL2400608",
      "2400031909@kluniversity.in": "KL2400404", 
      "2400032963@kluniversity.in": "KL2400963"
    }
    handleChange('password', passwords[demoUsername] || 'password')
    setCaptchaInput(captcha)
    setCaptchaError('')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4 shadow-2xl">
            <span className="text-purple-600 font-bold text-3xl">KL</span>
          </div>
          <h1 className="text-white text-4xl font-bold mb-2">KL University</h1>
          <p className="text-purple-100 text-lg">Student ERP Portal</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <h2 className="text-gray-800 text-2xl font-bold mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to your account</p>
          </div>

          <ServerStatus />

          {error && (
            <div className="mb-4 p-4 bg-red-50 rounded-2xl text-center">
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Role */}
            <div>
              <select
                value={values.role}
                onChange={(e) => handleChange('role', e.target.value)}
                className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-gray-800 text-center text-lg font-medium focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all"
              >
                <option value="student">👨‍🎓 Student</option>
                <option value="faculty">👨‍🏫 Faculty</option>
                <option value="admin">👨‍💼 Admin</option>
              </select>
            </div>

            {/* Username */}
            <div>
              <input
                type="email"
                placeholder="Username / Email"
                value={values.username}
                onChange={(e) => handleChange('username', e.target.value)}
                onBlur={() => handleBlur('username')}
                className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-gray-800 text-center text-lg placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all"
              />
              {errors.username && (
                <p className="text-red-600 text-sm mt-2 text-center">{errors.username}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <input
                type="password"
                placeholder="Password"
                value={values.password}
                onChange={(e) => handleChange('password', e.target.value)}
                onBlur={() => handleBlur('password')}
                className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-gray-800 text-center text-lg placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all"
              />
              {errors.password && (
                <p className="text-red-600 text-sm mt-2 text-center">{errors.password}</p>
              )}
            </div>

            {/* CAPTCHA */}
            <div>
              {values.username.includes('@example.com') ? (
                <div className="text-center py-3 bg-green-50 rounded-2xl">
                  <p className="text-green-700 font-medium">✓ Verified</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center space-x-3 mb-3">
                    <div className="flex-1 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl px-6 py-3 text-center">
                      <span className="font-mono text-2xl font-bold text-gray-800 tracking-widest">{captcha}</span>
                    </div>
                    <button
                      type="button"
                      onClick={generateCaptcha}
                      className="w-14 h-14 bg-gray-50 hover:bg-gray-100 rounded-2xl flex items-center justify-center transition-all"
                    >
                      <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={captchaInput}
                    onChange={(e) => {
                      setCaptchaInput(e.target.value)
                      setCaptchaError('')
                    }}
                    className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-gray-800 text-center text-lg placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all"
                  />
                </>
              )}
              {captchaError && (
                <p className="text-red-600 text-sm mt-2 text-center">{captchaError}</p>
              )}
            </div>

            {/* Sign In Button */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 disabled:transform-none flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Demo Buttons */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-600 text-center font-medium mb-3">Quick Demo</p>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setDemo("student", "2400032966@kluniversity.in")}
                className="p-3 bg-blue-50 hover:bg-blue-100 rounded-2xl transition-all"
              >
                <div className="text-3xl mb-1">👨‍🎓</div>
                <div className="text-xs font-bold text-blue-700">Student</div>
              </button>
              <button
                onClick={() => setDemo("faculty", "2400031909@kluniversity.in")}
                className="p-3 bg-green-50 hover:bg-green-100 rounded-2xl transition-all"
              >
                <div className="text-3xl mb-1">👨‍🏫</div>
                <div className="text-xs font-bold text-green-700">Faculty</div>
              </button>
              <button
                onClick={() => setDemo("admin", "2400032963@kluniversity.in")}
                className="p-3 bg-purple-50 hover:bg-purple-100 rounded-2xl transition-all"
              >
                <div className="text-3xl mb-1">👨‍💼</div>
                <div className="text-xs font-bold text-purple-700">Admin</div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-white text-sm mt-6 opacity-90">
          Need help? <span className="font-semibold underline cursor-pointer">support@kluniversity.in</span>
        </p>
      </div>
    </div>
  )
}
