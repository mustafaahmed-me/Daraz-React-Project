import React, { useState } from 'react'

const Signup = ({ onClose, onSwitchToLogin }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSignup = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    // Password length validation
    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    // Password match validation
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || []

    // Check if email already exists
    const existingUser = users.find(u => u.email === email)
    if (existingUser) {
      setError('Email already registered. Please login.')
      return
    }

    // Create new user object
    const newUser = {
      name,
      email,
      password,
    }

    // Add new user to users array
    users.push(newUser)

    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(users))

    // Show success message
    setSuccess('Account created successfully!')

    // Clear form
    setName('')
    setEmail('')
    setPassword('')
    setConfirmPassword('')

    // Close modal after 1.5 seconds
    setTimeout(() => {
      onClose()
    }, 1500)
  }

  return (
    <div className="fixed inset-0 w-full h-full bg-black/50 backdrop-blur-xl flex items-center justify-center z-50">
      <div className="relative w-full max-w-md rounded-2xl bg-white/90 p-8 shadow-2xl backdrop-blur-xl max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/10 text-gray-700 backdrop-blur hover:bg-black/20 hover:text-gray-800 transition"
        >
          ✕
        </button>

        <h2 className="mb-6 text-center text-3xl font-semibold text-gray-800">
          Create Account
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
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            onClick={handleSignup}
            className="w-full rounded-xl bg-blue-600 py-3 font-medium text-white hover:bg-blue-700 transition active:scale-95"
          >
            Sign Up
          </button>
        </div>

        <div className="my-5 flex items-center">
          <div className="h-px flex-1 bg-gray-200"></div>
          <span className="mx-3 text-sm text-gray-400">OR</span>
          <div className="h-px flex-1 bg-gray-200"></div>
        </div>

        <p className="text-center text-sm text-gray-600">
          Already have an account?
          <span 
            onClick={onSwitchToLogin}
            className="ml-1 cursor-pointer font-medium text-blue-600 hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  )
}

export default Signup