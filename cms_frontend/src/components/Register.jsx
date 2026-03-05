import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthProvider'

const Register = () => {
    const { registerUser } = useAuth();
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    async function handleSubmit(e) {
        e.preventDefault()
        setError("")
        setSuccess("")

        const formData = new FormData()
        formData.append("username", e.target.username.value)
        formData.append("email", e.target.email.value)
        formData.append("role", e.target.role.value)
        formData.append("password", e.target.password.value)
        formData.append("password2", e.target.password2.value)
        formData.append("bio", e.target.bio.value)

        if (e.target.avatar.files[0]){
            formData.append("avatar", e.target.avatar.files[0])
        }

        try {
            await registerUser(formData)
            setSuccess("Registration successful! 🎉 You can now login.");
        } catch (err) {
            if (err.response?.data) {
                const errors = err.response.data
                const firstError = Object.values(errors)[0]
                setError(Array.isArray(firstError) ? firstError[0] : "Registration failed")
            } else {
                setError("Something went wrong ❌")
            }

        }
        
    }

  return (

  <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-500 via-purple-500 to-blue-300 px-4 py-10">

    <div className="w-full max-w-lg backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-8 text-white">
      
      <h1 className="text-3xl font-bold text-center mb-8 tracking-wide">
        Create Account 🚀
      </h1>
       {/* 🔴 Error */}
      {error && (
        <div className="mb-4 bg-red-500/80 text-white text-sm px-4 py-2 rounded-lg text-center">
          {error}
        </div>
      )}

      {/* 🟢 Success */}
      {success && (
        <div className="mb-4 bg-green-500/80 text-white text-sm px-4 py-2 rounded-lg text-center">
          {success}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Username */}
        <div>
          <input
            type="text"
            name="username"
            placeholder="Username"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white transition"
          />
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white transition"
          />
        </div>

        {/* Role */}
        <div>
          <select
            name="role"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white transition"
          >
            <option value="student" className="text-black">Student</option>
            <option value="instructor" className="text-black">Instructor</option>
          </select>
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white transition"
          />
        </div>

        {/* Confirm Password */}
        <div>
          <input
            type="password"
            name="password2"
            placeholder="Confirm Password"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white transition"
          />
        </div>

        {/* Bio */}
        <div>
          <textarea
            name="bio"
            placeholder="Short Bio (optional)"
            rows="3"
            className="w-full px-4 py-3 rounded-xl bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white transition resize-none"
          ></textarea>
        </div>

        {/* Avatar Upload */}
        <div>
          <label className="block mb-2 text-sm">Upload Avatar</label>
          <input
            type="file"
            name="avatar"
            className="w-full text-sm bg-white/30 rounded-xl p-2 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-white file:text-purple-600 hover:file:bg-purple-100"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-white text-purple-600 font-semibold hover:bg-purple-100 transition duration-300 shadow-lg"
        >
          Register
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-white/80">
        Already have an account?{" "}
        <a href="/login" className="underline hover:text-white">
          Login
        </a>
      </p>

    </div>
  </div>

  )
}

export default Register
