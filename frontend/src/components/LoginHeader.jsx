import React from 'react'
import { Link } from 'react-router-dom'
import  Logo  from "../assets/Logo.png";

const LoginHeader = (props) => {

  
  return (
    <div className='px-8 pt-4 justify-between flex items-center border-b-2 border-zinc-200'>
          <Link to='/'>
            <div className='flex gap-3 items-center'>
            <img className='w-20 h-20' src={Logo} alt="" />
            <h1 className='font-semibold text-gray-800 text-3xl'>YouCode</h1>
          </div>
          </Link>
          <div className='flex font-medium text-gray-800 text-lg items-center gap-4'>
                <p className='text-sm text-gray-800 font-medium py-1.5'>{props.heading || ''}</p>
                <Link to={`/${props.route}`} className='text-white bg-red-500 px-4 py-1.5 capitalize rounded-lg border-2 border-red-400 hover:bg-red-400'>{props.route}</Link>
          </div>
        </div>
  )
}

export default LoginHeader
