import React from 'react'
import { Link } from 'react-router-dom'

const Middle = () => {
  return (
    <div className='flex justify-between w-full h-70/100'>
       <div className='w-4/10 px-15 py-7'>
        <h1 className='text-5xl font-semibold text-gray-800 mb-2.5'>Level Up Your <span className='text-emerald-500 font-bold'>Coding</span> </h1>
        <h1 className='text-5xl font-semibold text-gray-800 mb-2.5 ml-4'>Journey Now at</h1>
        <h1 className='text-5xl font-bold text-emerald-500 ml-20'> YouCode</h1>
        <p className='text-lg mt-6 font-medium'>where You will be face real coding challenges.</p>
        <p className='text-lg  font-medium'>Time to <span className='text-emerald-500 font-semibold'>Grow</span> Yourself</p>
        <h2 className='mt-6 text-3xl font-semibold'>Solve Coding Challenges</h2>
        <h2  className='text-2xl font-semibold mb-6'>& Sharpen Your Skills</h2>
        <Link to='/problems' className='px-4 border-2 border-emerald-200 py-2 text-lg font-semibold rounded-lg ml-20 hover:bg-emerald-400 bg-emerald-500 text-white'>Start Now</Link>
       </div>
        <div className='w-6/10 gap-3.5 flex overflow-hidden h-9/10 px-10 py-7'>
          <div className="group relative h-full w-35/100 hover:w-260 transition-all duration-500 cursor-pointer">
            <img
              src="/images/6.png"
              className="h-full w-full object-cover object-left rounded-3xl shadow-2xl"
            />
          </div>
          <div className="group relative h-full w-35/100 hover:w-260 transition-all duration-500 cursor-pointer">
            <img
              src="/images/1.png"
              className="h-full w-full object-cover object-left rounded-3xl shadow-2xl"
            />
          </div>
          <div className="group relative h-full w-35/100 hover:w-260 transition-all duration-500 cursor-pointer">
            <img
              src="/images/2.png"
              className="h-full w-full object-cover object-left rounded-3xl shadow-2xl"
            />
          </div>
          <div className="group relative h-full w-35/100 hover:w-260 transition-all duration-500 cursor-pointer">
            <img
              src="/images/3.png"
              className="h-full w-full object-cover object-left rounded-3xl shadow-2xl"
            />
          </div>
          <div className="group relative h-full w-35/100 hover:w-260 transition-all duration-500 cursor-pointer">
            <img
              src="/images/4.png"
              className="h-full w-full object-cover object-left rounded-3xl shadow-2xl"
            />
          </div>
          <div className="group relative h-full w-35/100 hover:w-260 transition-all duration-500 cursor-pointer">
            <img
              src="/images/5.png"
              className="h-full w-full object-cover object-left rounded-3xl shadow-2xl"
            />
          </div>
        </div>
    </div>
  )
}

export default Middle
