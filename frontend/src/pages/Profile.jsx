import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import ProfileCard from '../components/ProfileCard'
import ProfileBar from '../components/ProfileBar'

const Profile = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState({});
    const [data, setData] = useState([]);
    const [rank, setRank] = useState(null);
    const [fundamentals, setFundamentals] = useState([]);

    useEffect(()=>{
        async function fetchdata(){
            const res = await axios.get("http://localhost:3000/loggedin/user/",{
                withCredentials:true
            })
            setUser(res.data)

            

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


            const res2 = await axios.get("http://localhost:3000/leaderboard",{
                withCredentials:true
            })
            res2.data.map((curr,idx)=>{
                if(curr.name === res.data.name){
                    setRank(idx+1)
                }
            })



            const obj = {}
            res.data.submissions.map((problem)=>{
                problem.problem.topics.map((topic)=>{
                    if(topic in obj)
                        obj[topic] += 1 
                    else
                        obj[topic] = 1                   
                })   
            })
            const arr = []
            for(let key in obj){
                arr.push({key,val : obj[key]})
            }
            setFundamentals(arr);
            
        

        }
        fetchdata()
    },[])

    const logout = async ()=>{
        let res = await axios.post("http://localhost:3000/logout",{ 
        },{withCredentials:true})

        setUser({})

        navigate('/login')
    }

  return (
    <div className='w-full h-screen'>
      <Header route={'/'} name={'Home'}  curr={''} />
      <div className='w-full h-86/100 px-12 py-10 flex items-start gap-13'>
            <ProfileCard user={user} logout={logout} rank={rank} />
            <ProfileBar user={user} data={data}  />
            <div id='skill-container' className='w-1/3 h-120  px-8 bg-stone-100 rounded-xl shadow-xl  pt-6 pb-15 overflow-auto'>
                <h1 className='font-semibold text-5xl text-gray-800 text-center mb-6 '>Skills</h1>
                {fundamentals.map((skill,idx)=>{
                    return (
                        <div className='flex items-center gap-3 mb-2  text-white font-semibold' key={idx}>
                            <h1 className='px-4 py-1 rounded-xl bg-emerald-400 text-md'>{skill.key}</h1>
                            <h1 className='px-2 py-1 bg-zinc-500 rounded-xl font-medium text-sm '>x {skill.val}</h1>
                        </div>
                    )
                })}
            </div>
      </div>
    </div>
  )
}

export default Profile
