import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthProvider'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const { loginUser } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState("")

    async function handleSubmit(e){
        e.preventDefault();
        setError("")

        try {
            await loginUser({         
            email : e.target.email.value ,
            password : e.target.password.value
            })
            navigate('/profile') 
        } catch (error) {
            setError("Invalid email or password ❌")
        }
    }

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 px-4">
    
    <div className="w-full max-w-md backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-2xl p-8 text-white">
      
      <h1 className="text-3xl font-bold text-center mb-6 tracking-wide">
        Welcome Back 👋
      </h1>
      {/* 🔴 Error Message */}
      {error && (
        <div className="mb-4 bg-red-500/80 text-white text-sm px-4 py-2 rounded-lg text-center">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">
        
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="w-full px-4 py-2 rounded-lg bg-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white transition"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
            className="w-full px-4 py-2 rounded-lg bg-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white transition"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 rounded-lg bg-white text-purple-600 font-semibold hover:bg-purple-100 transition duration-300 shadow-lg"
        >
          Login
        </button>
      </form>

      <p className="text-center text-sm mt-6 text-white/80">
        Don't have an account?{" "}
        <a href="/register" className="underline hover:text-white">
          Register
        </a>
      </p>

    </div>
  </div>

  )
}

export default Login
