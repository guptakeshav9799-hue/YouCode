import React from 'react'
import { Link } from "react-router-dom";
import  Logo  from "../assets/Logo.png";

const Header = (props) => {
  return (
        <div className='px-8 pt-4 justify-between flex items-center border-b-2 border-zinc-200'>
          <Link to='/'>
            <div className='flex gap-3 items-center'>
              <img className='w-20 h-20' src={Logo} alt="" />
              <h1 className='font-semibold text-gray-800 text-3xl'>YouCode</h1>
            </div>
          </Link>
          <div className='flex gap-7 font-medium text-gray-800 text-lg'>
            <Link to={props.route || '/login'} className={`py-1.5 ${props.curr === 'Home' ? 'text-xl font-bold underline' : ''}`}>{props.name || 'Login'}</Link>
            <Link to='/problems' className={`py-1.5 ${props.curr === 'Problems' ? 'text-xl font-bold underline' : ''}`}>Problems</Link>
            <Link to='/submissions' className={`py-1.5 ${props.curr === 'submissions' ? 'text-xl font-bold underline' : ''}`}>Submissions</Link>
            <Link to='/leaderboard' className={`py-1.5 ${props.curr === 'Leaderboard' ? 'text-xl font-bold underline' : ''}`}>Leaderboard</Link>
            <Link to={`/${props.profile ? props.profile : 'profile'}`} className={` ${props.profile ? 'bg-red-500' : 'bg-emerald-400'} px-4 py-1.5 text-white rounded-lg capitalize`}>{props.profile ? props.profile : 'Profile'}</Link>
          </div>
        </div>
  )
}

export default Header
