import React from 'react'
import Header from '../components/Header'
import SubmissionList from '../components/SubmissionList'

const Submissions = () => {
  return (
    <div className='h-screen'>
      <Header curr={'submissions'} route={'/'} name={'Home'} />
      <div className='w-full h-full flex items-center'>
        <SubmissionList />
      </div>
    </div>
  )
}

export default Submissions
