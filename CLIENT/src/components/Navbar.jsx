
import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

function Navbar() {

  const { user, setUser } = useContext(AppContext)
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-between py-5">

      {/* Logo */}
      <Link to="/" className="text-3xl font-bold text-black">
        Imagify
      </Link>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        {user ? (

          /* Logged In User */
          <div className="flex items-center gap-4">

            <button
              onClick={() => navigate('/buy')}
              className="flex items-center gap-2 bg-black text-white px-5 py-2 rounded-full text-sm"
            >
              <span>⭐</span>
              <span>Credits left: {user.credits ?? 50}</span>
            </button>

            <p className="text-gray-700 text-sm">
              Hi, {user.name ?? 'Arooma'}
            </p>

            {/* Profile and Logout */}
            <div className="relative group">

              <button
                className="w-10 h-10 rounded-full bg-purple-200 text-purple-800 font-bold shadow-md"
                aria-label="User profile"
              >
                {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </button>

              <div className="absolute right-0 top-full pt-2 hidden group-hover:block group-focus-within:block z-50">
                <button
                  onClick={() => setUser(null)}
                  className="bg-white shadow-lg rounded-md px-5 py-2 text-sm text-gray-700 hover:bg-gray-100 whitespace-nowrap"
                >
                  Logout
                </button>
              </div>

            </div>

          </div>

        ) : (

          /* Logged Out User */
          <div className="flex items-center gap-5">

            <p
              onClick={() => navigate('/buy')}
              className="cursor-pointer text-gray-700 hover:text-black text-sm"
            >
              Pricing
            </p>

            <button
              className="bg-black text-white px-7 py-2 rounded-full text-sm hover:bg-gray-800"
            >
              Login
            </button>

          </div>

        )}

      </div>
    </div>
  )
}

export default Navbar
