import React from 'react'
import { stepsData } from '../assets/assets'

const Steps = () => (
  <section className="flex flex-col items-center my-28">
    <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800">How it works</h2>
    <p className="text-gray-500 mt-2 mb-8">Transform Words Into Stunning Images</p>
    {stepsData.map((step) => (
      <div key={step.title} className="flex items-center gap-4 w-full max-w-3xl bg-white/60 border border-gray-200 rounded-lg shadow-md p-5 px-7 mb-4">
        <span className="bg-indigo-100 rounded-lg p-2"><img src={step.icon} alt="" className="w-6" /></span>
        <div>
          <h3 className="text-xl font-medium">{step.title}</h3>
          <p className="text-gray-500">{step.description}</p>
        </div>
      </div>
    ))}
  </section>
)

export default Steps
