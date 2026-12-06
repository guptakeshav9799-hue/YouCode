import axios from 'axios';
import React, { useEffect, useState } from 'react'

const LeaderBoardList = () => {
    const [users, setUsers] = useState([]);
    const [curruser, setCurruser] = useState(null);
    const [Easy, setEasy] = useState([]);
    const [Medium, setMedium] = useState([]);
    const [Hard, setHard] = useState([]);
    useEffect(()=>{
        async function fetchdata(){
            const res1 = await  axios.get("http://localhost:3000/leaderboard",{
                withCredentials:true
            })
            setUsers(res1.data);  

            const n = res1.data.length
            let hard = new Array(n).fill(0);
            let easy = new Array(n).fill(0);
            let medium = new Array(n).fill(0);

            res1.data.map((user,idx)=>{
                user.submissions.map((problem)=>{
                    if(problem.problem.difficulty === 'Easy')
                        easy[idx] += 1
                    else if(problem.problem.difficulty === 'Medium')
                        medium[idx]++;
                    else
                        hard[idx]++;
                })
            })
            
            setEasy(easy)
            setMedium(medium)
            setHard(hard)
            
            
            

            const res2 = await axios.get("http://localhost:3000/loggedin/user/",{
            withCredentials:true
            })
            setCurruser(res2.data.name) 
             
        }
        fetchdata()
    },[])
  return (
    <div className='py-5 w-2/3 h-84/100'>
        <div className='px-15 py-1.5 flex items-center justify-between border-zinc-200 mb-5'>
            <div className='flex items-center gap-20 text-2xl font-bold text-gray-800'>
                <h1 className='w-42 text-center'>UserName</h1>
                <h1 className='w-30 text-center'>Rank</h1>
            </div>
            <div className='flex items-center gap-15 text-xl font-bold'>
                <h1 className='w-40text-center'>Problems Solved</h1>
                <h1 className='text-emerald-500 w-6 text-center'>Easy</h1>
                <h1 className='text-yellow-400 w-12 text-center'>Medium</h1>
                <h1 className='text-red-500 w-8 text-center'>Hard</h1>
            </div>
        </div>
        <div className='leaderboard-container overflow-auto h-98/100'>
            {users.map((user,idx)=>{
                return (
                    <div key={idx} className={`px-15 py-1.5  border-2 border-slate-50 flex items-center justify-between rounded-lg ${idx%2 === 0 && curruser !== user.name ? 'bg-stone-100 shadow-xl text-gray-800' : ''} ${curruser === user.name ? 'bg-emerald-400 text-white' : ''}`}>
                        <div className='flex items-center gap-20 text-2xl font-semibold  mt-0.5'>
                            <h1 className='w-42 text-center'>{user.name}</h1>
                            <h1 className='w-30 text-center'>{user.submissions.length ? `${idx+1}` : <span className='text-gray-400'>-</span> }</h1>
                        </div>
                        <div className='flex items-center gap-15 text-2xl font-bold'>
                            <h1 className='w-40 text-center'>{user.submissions.length ? user.submissions.length :<span className='text-gray-400'>-</span> }</h1>
                            <h1 className=' w-6 text-center'>{Easy[idx] ? Easy[idx] : <span className='text-gray-400'>-</span> }</h1>
                            <h1 className=' w-12 text-center'>{Medium[idx] ? Medium[idx] : <span className='text-gray-400'>-</span>}</h1>
                            <h1 className=' w-8 text-center'>{Hard[idx] ? Hard[idx] : <span className='text-gray-400'>-</span>}</h1>
                        </div>
                    </div>
                )
            })}
        </div>
    </div>
    
  )
}

export default LeaderBoardList
