import React from 'react'

const LoginFooter = () => {
  return (
    <div className='flex w-full items-center justify-center gap-8 text-white'>
      <div className='border-2 w-9/100 border-emerald-400 bg-emerald-500 rounded-lg px-6 py-5 '>
        <h1 className='text-2xl font-bold text-center'>100+</h1>
        <h2 className='text-xl text-center font-semibold'>Questions</h2>
      </div>
      <div className='border-2 w-9/100 border-emerald-400 bg-emerald-500 rounded-lg px-6 py-5 '>
        <h1 className='text-2xl font-bold text-center'>20K+</h1>
        <h2 className='text-2xl text-center font-semibold'>Users</h2>
      </div>
      <div className='border-2 border-emerald-400 bg-emerald-500 rounded-lg px-6 py-5 '>
        <h1 className='text-2xl font-bold text-center'>Video </h1>
        <h2 className='text-xl font-semibold'>Solutions</h2>
      </div>
    </div>
  )
}

export default LoginFooter
