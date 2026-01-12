import React, { useState } from 'react'

const Login = ({ onClose, onSwitchToSignup }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validation
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || []
    
    // Find user with matching email and password
    const user = users.find(u => u.email === email && u.password === password)

    if (user) {
      // Login successful
      setSuccess('Login successful!')
      
      // Store current user in localStorage
      localStorage.setItem('currentUser', JSON.stringify({
        name: user.name,
        email: user.email
      }))

      // Clear form
      setEmail('')
      setPassword('')

      // Close modal after 1 second
      setTimeout(() => {
        onClose()
      }, 1000)
    } else {
      setError('Invalid email or password')
    }
  }

  return (
    <div className="fixed inset-0 w-full h-full bg-black/50 backdrop-blur-xl flex items-center justify-center z-50">
      <div className="relative w-full max-w-md rounded-2xl bg-white/90 p-8 shadow-2xl backdrop-blur-xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/10 text-gray-700 backdrop-blur hover:bg-black/20 hover:text-gray-800 transition"
        >
          ✕
        </button>

        <h2 className="mb-6 text-center text-3xl font-semibold text-gray-800">
          Welcome Back
        </h2>

        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded-xl bg-red-100 border border-red-400 text-red-700 px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-4 rounded-xl bg-green-100 border border-green-400 text-green-700 px-4 py-3 text-sm">
            {success}
          </div>
        )}

        <div className="space-y-5">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            onClick={handleLogin}
            className="w-full rounded-xl bg-blue-600 py-3 font-medium text-white hover:bg-blue-700 transition active:scale-95"
          >
            Login
          </button>
        </div>

        <div className="my-5 flex items-center">
          <div className="h-px flex-1 bg-gray-200"></div>
          <span className="mx-3 text-sm text-gray-400">OR</span>
          <div className="h-px flex-1 bg-gray-200"></div>
        </div>

        <p className="text-center text-sm text-gray-600">
          Create new account
          <span 
            onClick={onSwitchToSignup}
            className="ml-1 cursor-pointer font-medium text-blue-600 hover:underline"
          >
            Signup
          </span>
        </p>
      </div>
    </div>
  )
}

export default Login