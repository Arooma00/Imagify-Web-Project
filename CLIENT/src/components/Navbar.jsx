import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

  const { user, setUser } = useContext(AppContext)
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-between py-5">

      {/* Left side logo */}
      <Link to="/" className="text-3xl font-bold text-gray-800">
        Imagify
      </Link>

      {/* Right side navigation */}
      {user ? (

        <div className="flex items-center gap-5">

          <button
            onClick={() => navigate('/buy')}
            className="bg-white px-5 py-2 rounded-full border"
          >
            Credit Left
          </button>

          <p className="text-gray-700">
            Hi, {typeof user === 'string' ? user : 'User'}
          </p>

          <div className="relative group">

            <button className="bg-purple-600 text-white rounded-full w-10 h-10">
              U
            </button>

            <div className="hidden group-hover:block absolute right-0 top-full pt-2 z-10">
              <button
                onClick={() => setUser(null)}
                className="bg-white border shadow-md rounded-lg px-5 py-2"
              >
                Logout
              </button>
            </div>

          </div>

        </div>

      ) : (

        <div className="flex items-center gap-5">

          <button
            onClick={() => navigate('/buy')}
            className="text-gray-700"
          >
            Pricing
          </button>

          <button className="bg-black text-white px-6 py-2 rounded-full">
            Login
          </button>

        </div>

      )}

    </div>
  )
}

export default Navbar