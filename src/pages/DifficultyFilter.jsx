import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Topics from '../components/Topics'
import Difficulty from '../components/Difficulty'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import { Bookmark } from 'lucide-react'

const DifficultyFilter = () => {
    const {id} = useParams()
    
    const [problems, setProblems] = useState([]);
    const [solved, setSolved] = useState([]);
    useEffect(()=>{
        async function fetchdata()
        {
            const res = await axios.get(`http://localhost:3000/problems/difficulty/${id}`,{
                withCredentials:true
            })

            setProblems(res.data.problems);
            setSolved(res.data.solved)
            
        }   
        fetchdata()
    },[id])
  return (
    <div className='w-full h-screen'>
      <Header route={'/'} name={'Home'} curr={'Problems'} />
      <Topics />
      <Difficulty />
      <div id='problems-container' className='h-48/100 mt-1.5 overflow-auto'>
        {problems?.map((problem,idx)=>{
            return (
                <div key={idx} className={`px-12 py-2  shadow-xl w-full border-2 border-slate-50 flex items-center justify-between ${idx%2 === 0 ? 'bg-stone-100' : 'bg-white'}`}>
                    <div>
                        <div className='flex gap-4 items-center'>
                            <Bookmark />
                            <h1 className='text-xl font-semibold text-gray-800 py-1.5'>{problem.title}</h1>
                            <p className={`px-4 py-1.5 rounded-lg text-lg font-medium text-white ${problem.difficulty == 'Medium' ?'bg-yellow-300' : problem.difficulty == 'Easy' ? 'bg-emerald-400' : 'bg-red-400' }`}>{problem.difficulty}</p>
                        </div>
                        <div className='mt-1.5'>
                            {problem.topics?.map((topic,idx)=>{
                                return (
                                    <button key={idx} className='bg-slate-200 rounded-xl mr-2.5 px-4 py-1.5'>{topic}</button>
                                )
                            })}
                        </div>
                    </div>
                    <div>
                        <Link to={`/problems/${problem._id}`} className={` border-2 ${solved[idx] ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-emerald-500 text-emerald-500 border-2 bg-transparent hover:text-white hover:bg-emerald-500'}  shadow-xl px-4 py-1.5 rounded-lg font-semibold text-lg`}>{solved[idx] ? 'Solved' : 'Solve' }</Link>
                    </div>
                </div>
            )
        })}
      </div>

    </div>
  )
}

export default DifficultyFilter
