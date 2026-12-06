import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginForm = () => {
    const navigate = useNavigate()

    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');

    const submitHandler = async (e)=>{
        e.preventDefault()

        const res = await axios.post("http://localhost:3000/user/login/",{
        email,
        password
       },
        { withCredentials: true }
      )

      if(res.data.success){
        navigate('/problems')
      }else{
        alert("Wrong Credentails")
      }

        setEmail('')
        setPassword('')
        
    }
  return (
        <div className='h-55/100 px-12 py-8 flex justify-between'>
            <div className='w-1/2'>
                <h1 className='text-5xl font-semibold text-gray-800 mb-2.5'>Login Now at</h1>
                <h1 className='text-5xl font-semibold text-gray-800 mb-2.5'><span className='text-emerald-500 font-bold'>YouCode</span> </h1>
                <h1 className='text-5xl font-semibold text-gray-800 mb-3'>to Enter the World of Coding challenges </h1>
            </div>
            <div className='w-1/2 h-8/10'>
                <form onSubmit={(e)=>{
                    submitHandler(e)
                }} className='w-8/10 border-4 border-emerald-500 px-4 py-6'>
                    <h1 className='text-2xl font-semibold'>Login Your Account</h1>
                    <input required onChange={(e)=>{
                        setEmail(e.target.value)
                    }} value={email} className='border-2 border-gray-800 px-4 py-2 mt-4 w-4/5 rounded-xl inline-block outline-none placeholder:text-black' type="email" placeholder='Enter Your email' />
                    <input required onChange={(e)=>{
                        setPassword(e.target.value)
                    }} value={password} className='border-2 border-gray-800 px-4 py-2 mt-3 w-4/5 rounded-xl inline-block outline-none placeholder:text-black' type="password" placeholder='Enter Your password' />
                    <div className='mt-6 w-full'>
                        <button className='px-4 py-1.5 border-2 border-emerald-400 bg-emerald-500 text-white text-lg rounded-xl font-semibold inline-block'>Login</button>
                    </div>
                </form>
            </div>
        </div>
  )
}

export default LoginForm
