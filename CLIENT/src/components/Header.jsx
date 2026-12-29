
import React from 'react'
import { useNavigate } from 'react-router-dom'
import hero from '../assets/hero.png'

const Header = () => {

  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center text-center my-20 px-4">

      {/* Introductory Badge */}
      <div className="flex items-center gap-2 border border-purple-200 rounded-full px-5 py-2 mb-8">
        <span className="text-purple-600">✦</span>
        <p className="text-gray-700 text-sm">
          Best AI Image Generator
        </p>
      </div>

      {/* Main Heading */}
      <h1 className="text-4xl sm:text-6xl font-semibold text-gray-800 max-w-4xl leading-tight">
        Turn your imagination into
        <span className="text-purple-600"> reality </span>
        with AI
      </h1>

      {/* Description */}
      <p className="text-gray-500 text-base sm:text-lg max-w-2xl mt-6 leading-relaxed">
        Create stunning images from simple text descriptions.
        Let artificial intelligence bring your creative ideas to life.
      </p>

      {/* Generate Button */}
      <button
        onClick={() => navigate('/result')}
        className="mt-8 px-8 py-3 rounded-full bg-black text-white flex items-center gap-3 hover:scale-105 transition-all"
      >
        Generate Images
        <span>✦</span>
      </button>

      {/* Hero Image */}
     <div className="mt-12 w-full max-w-2xl mx-auto">
  <img
    src={hero}
    alt="Imagify AI image generation"
    className="w-full h-auto max-h-[280px] rounded-2xl object-contain shadow-lg"
  />
</div>

    </div>
  )
}

export default Header

