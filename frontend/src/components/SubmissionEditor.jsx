import { Editor } from '@monaco-editor/react';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

const SubmissionEditor = () => {
    const {id} = useParams()
     

    const [problems, setProblems] = useState([])
    const [code, setCode] = useState();
    const [title, setTitle] = useState('');
        useEffect(()=>{
            async function fetchdata() {
                
                const res = await axios.get("http://localhost:3000/getsubmitted",{
                    withCredentials:true
                })
                setProblems(res.data);
                res.data.map((problem)=>{
                    if(problem._id == id){
                        setCode(problem.code)
                        setTitle(problem.problem.title)                        
                    }
                })
            }
            fetchdata()
        },[id])
  return (
    <div className='w-1/2  px-8 '>
        <div className='justify-center flex items-center'>
            <h1 className='text-2xl font-semibold w-fit rounded-lg'>{title}</h1>
        </div>
      <Editor 
        className=' px-4 '
            height="580px"
            language="cpp"
            theme="light"
            value={code}
            
        options={{
            readOnly : true,
            fontSize: 14,
            minimap: { enabled: false },
            smoothScrolling: true,
            cursorBlinking: "smooth",
            automaticLayout: true,
        }}
        />
    </div>
  )
}

export default SubmissionEditor
