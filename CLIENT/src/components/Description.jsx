import React from 'react'
import { assets } from '../assets/assets'

const Description = () => (
  <section className="my-24 flex flex-col items-center px-4">
    <h2 className="text-3xl sm:text-4xl font-semibold mb-2">Create AI Images</h2>
    <p className="text-gray-500 mb-8">Turn your imagination into visuals</p>
    <div className="flex flex-col md:flex-row items-center justify-center gap-10">
      <img src={assets.sample_img_1} alt="AI generated sample" className="w-full max-w-xs rounded-lg" />
      <div className="max-w-lg text-gray-600">
        <h3 className="text-2xl font-medium text-gray-900 mb-4">Introducing the AI-Powered Text to Image Generator</h3>
        <p className="mb-4">Easily bring your ideas to life with our free AI image generator. Whether you need stunning visuals or unique imagery, our tool transforms your text into eye-catching images with just a few clicks. Imagine it, describe it, and watch it come to life instantly.</p>
        <p>Simply type in a text prompt, and our cutting-edge AI will generate high-quality images in seconds. From product visuals to character designs and portraits, even concepts that don’t yet exist can be visualized effortlessly. Powered by advanced AI technology, the creative possibilities are limitless!</p>
      </div>
    </div>
  </section>
)

export default Description
