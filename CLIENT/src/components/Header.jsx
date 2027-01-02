
import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const Header = () => {
  const navigate = useNavigate()
  const { user, setShowLogin } = useContext(AppContext)

  return (
    <div className="flex flex-col items-center text-center my-20 px-4">

      {/* Small heading badge */}
      <div className="flex items-center gap-2 border border-blue-200 rounded-full px-5 py-2 mb-8">
                <p className="text-gray-700 text-sm">
          Best text to image generator
        </p>
        <span>🌟</span>
      </div>

      {/* Main heading */}
      <h1 className="text-4xl sm:text-7xl text-black max-w-xl leading-tight">
        Turn text to <span className="text-blue-600">image</span>, in seconds.
      </h1>

      {/* Description */}
      <p className="text-gray-700 max-w-xl mt-6">
        Unleash your creativity with AI. Turn your imagination into visual art in seconds - just type, and watch the magic happen.
      </p>

      {/* Generate button */}
      <button
        onClick={() => (user ? navigate('/result') : setShowLogin(true))}
        className="mt-8 px-8 py-3 rounded-full bg-black text-white flex items-center gap-3 hover:scale-105 transition-all"
      >
        Generate Images <span>✨</span>
      </button>

      {/* Six Image Gallery */}
      <div className="flex flex-wrap justify-center mt-12 gap-3">
        {Array(6).fill('').map((item, index) => (
          <img
            key={index}
            src={
              index % 2 === 0
                ? assets.sample_img_1
                : assets.sample_img_2
            }
            alt={`Imagify sample ${index + 1}`}
            className="rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10 w-[70px]"
          />
        ))}
      </div>

      {/* Gallery Caption */}
      <p className="mt-3 text-neutral-600">
        Generated images from imagify
      </p>

    </div>
  )
}

export default Header
