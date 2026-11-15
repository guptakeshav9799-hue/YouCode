import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom';
import axios from 'axios';

import ProblemDescription from '../components/ProblemDescription';
import { Editor } from '@monaco-editor/react';
import { toast, ToastContainer, Zoom } from 'react-toastify';

const Code = () => {
    const {id} = useParams()
    const [problem, setProblem] = useState({});

    const [results, setResults] = useState([]);
    const [code, setCode] = useState("");
    const [solved, setSolved] = useState(null);

    useEffect(()=>{
        async function fetchdata (){
            let res = await axios.get(`http://localhost:3000/problem/${id}`,{
                withCredentials:true
            })

            

            setProblem(res.data.problem)
            setCode(res.data.problem.boilerPlate);
            setSolved(res.data.solved)
        }
        fetchdata()
    },[id])

    const runHandler = async  ()=>{
        let res = await axios.post("http://localhost:3000/runcode",{
            code,testCases:problem.testCases,id:problem._id
        },
        {withCredentials:true}
        )

        console.log(res.data.results);

        setResults(res.data.results)
        
    }

    const submitHandler = async () => {
        let res = await axios.post("http://localhost:3000/submitcode",{
            code,id:problem._id
        },
        {withCredentials:true}
        )

        console.log(res.data);

        if(res.data.status === "AC"){
            toast.success("Submitted ✅",{
                position : "top-center",
                autoClose : 2000,
                hideProgressBar : false,
                closeOnClick:true,
                pauseOnHover:false,
                draggable:true,
                progress:undefined,
                theme:"dark",
                transition:Zoom
            })
        }
        else{
            toast.error("Wrong Answer 💀" ,{
                position : "top-center",
                autoClose : 2000,
                hideProgressBar : false,
                closeOnClick:true,
                pauseOnHover:false,
                draggable:true,
                progress:undefined,
                theme:"dark",
                transition:Zoom
            })
        }
        
    }


  return (
    <div className='w-full h-screen'>
        <Header route={'/'} name={'Home'}  curr={'Problems'} />

        <div className='w-full h-86/100 flex justify-between'>
            <ProblemDescription problem={problem} solved={solved} />

            <div className='w-5/9'>
                <div className='py-2 flex items-center justify-center gap-8 border-b-2 border-zinc-200'>
                    <button onClick={runHandler} className='px-4 py-2 bg-blue-400 text-white text-lg font-semibold rounded-lg'>Run</button>
                    <button onClick={submitHandler} className='px-4 py-2 bg-red-400 text-white text-lg font-semibold rounded-lg'>Submit</button>
                </div>
                <div>
                    <Editor 
                        className='border-2 border-stone-100'
                        height="380px"
                        language="cpp"
                        theme="light"
                        value={code}
                        onChange={(value) => {
                            setCode(value)
                        }}
                        options={{
                            fontSize: 14,
                            minimap: { enabled: false },
                            smoothScrolling: true,
                            cursorBlinking: "smooth",
                            automaticLayout: true,
                        }}
                    />
                </div>
                <div className='bg-stone-100 rounded shadow-3xl h-50 w-full flex'>
                        <div id='testcase-container' className='w-1/2 h-full border-r-2 border-zinc-300 px-2 py-4 overflow-auto'>
                            <h1 className='text-xl text-zinc-700 font-semibold mb-4'>TestCases : </h1>
                            {problem.testCases?.slice(0,3).map((testcase,idx)=>{
                                return (
                                    <div key={idx}>
                                        <pre className="text-sm">{testcase.input}</pre>
                                        <br />
                                    </div>
                                )
                            })}
                        </div>
                        <div id='result-container'  className='w-1/2 h-full px-2 py-4 overflow-auto'>
                            <h1 className='text-xl text-zinc-700 font-semibold mb-4'>Result : </h1>
                            {results?.slice(0,3).map((res,idx)=>{
                                return (
                                    <div key={idx} className='w-full'>
                                        {res.output === "'code.exe' is not recognized as an internal or external command, operable program or batch file." ? <h1 className={`${idx === 0 ? '' : 'hidden'} text-sm font-normal`}> <span className='text-2xl font-bold text-red-500 '>COMPILATION ERROR</span><pre className='px-2 py-4 w-full '>{res.error}</pre> <br /></h1>  : <div className={`mb-3 px-4 py-3 rounded-xl text-white ${res.passed ? 'bg-emerald-500' : 'bg-red-500'}`}>
                                            <h1 className='font-semibold'>Testcase {idx+1} : {res.passed ? 'passed ✅' : 'Failed ❌'} </h1>
                                            {!res.passed && (
                                                <p className="text-sm mt-1">
                                                    Output: {res.output} | Expected: {res.expected}
                                                </p>
                                            )}
                                        </div>}
                                    </div>
                                )
                            })}
                        </div>
                </div>
            </div>
        </div>
        <ToastContainer />
    </div>
  )
}

export default Code

