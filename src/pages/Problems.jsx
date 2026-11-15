import React from 'react'
import Header from '../components/Header'
import Topics from '../components/Topics'
import Difficulty from '../components/Difficulty'
import AllProblems from '../components/AllProblems'

const Problems = () => {


  return (
      <div className='w-full h-screen'>
          <Header route={'/'} name={'Home'} curr={'Problems'} />
          <Topics />
          <Difficulty />
          <AllProblems />
      </div>
  )
}

export default Problems
