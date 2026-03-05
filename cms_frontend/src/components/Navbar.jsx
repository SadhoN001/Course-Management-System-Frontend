import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthProvider';

const Navbar = () => {
  const { user } = useAuth();
    const { islogged, logoutUser } = useAuth()
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    async function logout() {
        await logoutUser();
        navigate('/login')
    }

  return (
<nav className="sticky top-0 z-50 backdrop-blur-lg bg-linear-to-r from-purple-500 via-sky-400 to-indigo-500 shadow-lg">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between h-16 items-center">

      {/* Logo */}
      <div className="shrink-0 flex items-center gap-3">
  {/* Logo Image */}
  <img
    src="https://res.cloudinary.com/dzxedt25u/image/upload/v1772695801/t-myguru_ilac5t.png"
    alt="MyGuru Logo"
    className="w-15 h-15 object-contain"
  />

  {/* Site Name - hidden on small screens */}
  <Link
    to="/"
    className="hidden sm:inline text-2xl font-extrabold text-white tracking-wide hover:scale-105 transition duration-300"
  >
    MyGuru
  </Link>
</div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-8 text-white font-medium">

        <Link to="/" className="relative group">
          Home
          <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
        </Link>

        <Link to="/course-list" className="relative group">
          Courses
          <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
        </Link>

        {user?.role === "student" && (
          <Link to="/my-learning" className="relative group">
            My Learning
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
          </Link>
        )}

        <Link to="/about" className="relative group">
          About
          <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
        </Link>

        

        {!islogged ? (
          <>
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg bg-white text-purple-600 font-semibold hover:bg-purple-100 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-4 py-2 rounded-lg border border-white hover:bg-white hover:text-purple-600 transition"
            >
              Register
            </Link>
          </>
        ) : (<>
          <Link to="/profile" className="relative group">
          Profile
          <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
        </Link>
          <button
            onClick={logout}
            className="px-4 py-2 rounded-lg bg-white text-purple-600 font-semibold hover:bg-purple-100 transition"
          >
            Logout
          </button>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center text-white">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

    </div>
  </div>

  {/* Mobile Menu */}
  {isOpen && (
    <div className="md:hidden bg-white/20 backdrop-blur-lg px-4 pb-4 space-y-2 text-white">

      <Link to="/" onClick={() => setIsOpen(false)} className="block py-2">
        Home
      </Link>

      <Link to="/course-list" onClick={() => setIsOpen(false)} className="block py-2">
        Courses
      </Link>

      {user?.role === "student" && (
          <Link to="/my-learning" className="relative group">
            My Learning
            <span className="block py-2"></span>
          </Link>
        )}

      <Link to="/about" onClick={() => setIsOpen(false)} className="block py-2">
        About
      </Link>

     

      {!islogged ? (
        <>
          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="block bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold"
          >
            Login
          </Link>

          <Link
            to="/register"
            onClick={() => setIsOpen(false)}
            className="block border border-white px-4 py-2 rounded-lg"
          >
            Register
          </Link>
        </>
      ) : (<>
       <Link to="/profile" onClick={() => setIsOpen(false)} className="block py-2">
        Profile
       </Link>
        <button
          onClick={logout}
          className="block w-full text-left bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold"
        >
          Logout
        </button>
        </>
      )}
    </div>
  )}
</nav>
  )
}

export default Navbar
