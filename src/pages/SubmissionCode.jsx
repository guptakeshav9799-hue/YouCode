import React from 'react'
import SubmissionList from '../components/SubmissionList'
import Header from '../components/Header'
import SubmissionEditor from '../components/SubmissionEditor'

const SubmissionCode = () => {
  return (
    <div className='h-screen'>
      <Header curr={'submissions'} route={'/'} name={'Home'} />
      <div className='w-full flex h-full items-start py-6 justify-between'>
        <SubmissionList />
        <SubmissionEditor />
      </div>
    </div>
  )
}

export default SubmissionCode
