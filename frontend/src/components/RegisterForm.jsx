import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const RegisterForm = () => {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate()
    

    const submitHandler = async (e)=>{
        e.preventDefault()

      const res = await axios.post("http://localhost:3000/user/create/",{
        name,
        email,
        password
       },
        { withCredentials: true }
      )

       if(res.data.success){
        navigate('/problems')
       }
       
        setEmail('')
        setName('')
        setPassword('')
        
    }

  return (
    <div className='h-6/10 w-full flex justify-between px-12 py-8'>
        <div className='w-1/2'>
            <h1 className='text-5xl font-semibold text-gray-800 mb-2.5'>Create Yourself at</h1>
            <h1 className='text-5xl font-semibold text-gray-800 mb-2.5'>World's Cool Coding Platform</h1>
            <h1 className='text-5xl font-semibold text-gray-800 mb-2.5'><span className='text-emerald-500 font-bold'>YouCode</span> </h1>
            <h1 className='text-5xl font-semibold text-gray-800 mb-3'>Be Ready to face coding challenges </h1>
        </div>
        <div className='w-1/2 h-8/10'>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }} className='w-8/10 border-4 border-emerald-500 px-4 py-6'>
                <h1 className='text-2xl font-semibold'>Create Your Account</h1>
                <input value={name} onChange={(e)=>{
                    setName(e.target.value)
                }} required className='border-2 border-gray-800 px-4 py-2 mt-4 w-4/5 rounded-xl inline-block outline-none placeholder:text-black' type="text" placeholder='Enter Your Username' />
                <input value={email} onChange={(e)=>{
                    setEmail(e.target.value)
                }} required className='border-2 border-gray-800 px-4 py-2 mt-4 w-4/5 rounded-xl inline-block outline-none placeholder:text-black' type="email" placeholder='Enter Your email' />
                <input value={password} onChange={(e)=>{
                    setPassword(e.target.value)
                }} required className='border-2 border-gray-800 px-4 py-2 mt-3 w-4/5 rounded-xl inline-block outline-none placeholder:text-black' type="password" placeholder='Enter Your password' />
                <div className='mt-6 w-full'>
                    <button className='px-4 py-1.5 border-2 border-emerald-400 bg-emerald-500 text-white text-lg rounded-xl font-semibold inline-block'>Create New Account</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default RegisterForm
