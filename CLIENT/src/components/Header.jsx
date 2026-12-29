
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Header = () => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center text-center my-20 px-4">

      {/* Small heading badge */}
      <div className="flex items-center gap-2 border border-blue-200 rounded-full px-5 py-2 mb-8">
        <span className="text-blue-600">✦</span>
        <p className="text-gray-700 text-sm">
          Best AI Image Generator
        </p>
      </div>

      {/* Main heading */}
      <h1 className="text-4xl sm:text-6xl font-semibold text-gray-800 max-w-4xl leading-tight">
        Turn your imagination into
        <span className="text-blue-600"> reality </span>
        with AI
      </h1>

      {/* Description */}
      <p className="text-gray-500 text-base sm:text-lg max-w-2xl mt-6 leading-relaxed">
        Create stunning images from simple text descriptions.
        Let artificial intelligence bring your creative ideas to life.
      </p>

      {/* Generate button */}
      <button
        onClick={() => navigate('/result')}
        className="mt-8 px-8 py-3 rounded-full bg-black text-white flex items-center gap-3 hover:scale-105 transition-all"
      >
        Generate Images <span>✦</span>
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
