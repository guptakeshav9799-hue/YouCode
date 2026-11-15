import React from 'react'
import LoginHeader from '../components/LoginHeader'
import LoginForm from '../components/LoginForm'
import LoginFooter from '../components/LoginFooter'
import { Navigate } from 'react-router-dom'

const LoginPage = () => {
  const isLoggedIn = document.cookie.includes("curruser");
  if(isLoggedIn){
    alert('You are already Login')
    return <Navigate to="/problems" />;
  }
  return (
    <div className='w-full h-screen bg-white'>
      <LoginHeader heading={'Do not have a account ?'} route={'register'} />
      <LoginForm />
      <LoginFooter />
    </div>
  )
}

export default LoginPage
