import React from 'react'

const Home = () => {
  return (
    <div className="relative w-full min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1470&q=80')" }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 drop-shadow-xl animate-fadeIn">
          Welcome to MyGuru Platform
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-white mb-8 max-w-3xl drop-shadow-md">
          Discover amazing courses, enhance your skills, and achieve your goals.
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-8 py-4 rounded-lg shadow-lg transition-all">
            Get Started
          </button>
          <button className="bg-transparent border border-white text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:bg-white hover:text-blue-500 transition-all">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home