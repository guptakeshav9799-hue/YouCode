import React from 'react'
import Header from '../components/Header'
import Middle from '../components/Middle'
import LoginFooter from '../components/LoginFooter'

const LandingPage = () => {
  return (
    <div className='bg-white w-full h-screen '>
      <Header profile={'register'} />
      <Middle />
      <LoginFooter />
    </div>
  )
}

export default LandingPage
