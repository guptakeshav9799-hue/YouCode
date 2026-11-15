import axios from 'axios'
import React, { useEffect, useState } from 'react'

const BarChart = () => {
    const [curruser, setCurruser] = useState(null);
    const [data, setData] = useState([]);
    useEffect(()=>{
        async function fetchdata(){
            const res = await axios.get("http://localhost:3000/loggedin/user/",{
                withCredentials:true
            })
            setCurruser(res.data.name)

            let easy = 0 , medium = 0 , hard = 0

            res.data.submissions.map((problem)=>{
                if(problem.problem.difficulty === 'Easy')
                    easy += 1
                else if(problem.problem.difficulty === 'Medium')
                    medium += 1
                else
                    hard += 1
                
            })

            const temp = [
                {name:'Easy',val:easy,maxi:9},
                {name:'Medium',val:medium,maxi:7},
                {name:'Hard',val:hard,maxi:3}
            ]
            setData(temp)
        }
        fetchdata()
    },[])
  return (
    <div className='w-1/3  mt-20 px-8 border-2 border-stone-50 rounded-2xl mr-2 bg-stone-50 shadow-xl  pt-6 pb-15'>
        <h1 className='text-2xl underline text-gray-800  font-semibold'>Your Performance</h1>
        <div className='flex items-end justify-center gap-12 h-100'>
            {data.map((elem,idx)=>{
                return (
                    <div key={idx} style={{ height: `${(elem.val / elem.maxi) * 370}px` }} className={`w-1/5 shadow-xl rounded ${elem.name === 'Hard' ? 'bg-red-500 ' : elem.name === 'Easy' ? 'bg-emerald-500' : 'bg-yellow-400'}`}>
                    </div>
                )
            })}
        </div>
        <div className='flex items-center justify-center gap-15 text-lg mt-4'>
            {data.map((elem,idx)=>{
                return (
                    <h1 className='text-sm' key={idx}>{elem.name} ( {Math.round(elem.val/elem.maxi*100)} %)</h1>
                )
            })}
        </div>
    </div>
  )
}

export default BarChart


// h-(elem.val / 33 )*80 
