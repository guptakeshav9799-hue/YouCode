import React from 'react'
import LoginHeader from '../components/LoginHeader';
import RegisterForm from '../components/RegisterForm';
import LoginFooter from '../components/LoginFooter';
import { Navigate } from 'react-router-dom';

const Register = () => {
    const isLoggedIn = document.cookie.includes("curruser");
    if(isLoggedIn){
        alert('You already Have an account')
        return <Navigate to="/problems" />;
    }
  return (
    <div className='w-full h-screen'>
      <LoginHeader heading={'Already Have an account ?'} route={'login'} />
      <RegisterForm />
      <LoginFooter />
    </div>
  )
}

export default Register
