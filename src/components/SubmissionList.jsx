import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const SubmissionList = () => {
    const [problems, setProblems] = useState([])
    useEffect(()=>{
        async function fetchdata() {
            
            const res = await axios.get("http://localhost:3000/getsubmitted",{
                withCredentials:true
            })

            setProblems(res.data);
        }
        fetchdata()
    },[])
  return (
    <div  className='px-12  h-86/100 w-1/2 '>
      {problems.length ===0 ? <h1 className='text-xl font-medium text-gray-800'>No Problems Solved Yet</h1> : <h1 className='text-xl font-medium text-gray-800 -mt-4 mb-4'>Your Solved Problems</h1> }
        <div id='submitted-container'  className='w-full overflow-auto h-full'>
                {problems?.map((problem,idx)=>{
                    return (
                        <div key={idx} className={`w-full ${idx%2 === 0 ? 'bg-stone-100' : 'bg-white shadow-xl'} p-3 rounded-xl flex items-center justify-between`}>
                            <div className='flex gap-6'>
                                <h1><Bookmark /></h1>
                                <h1 className='text-lg font-semibold'>{problem.problem.title}</h1>
                            </div>
                            <Link to={`/submissions/${problem._id}`} className={`px-3 py-1.5 font-semibold text-lg border-2 border-emerald-400 text-emerald-400 transition hover:bg-emerald-400 hover:text-white rounded-lg `}>View</Link>
                        </div>
                    )
                })}
        </div>
    </div>
  )
}

export default SubmissionList
