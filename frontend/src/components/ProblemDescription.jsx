import React from 'react'
import { Bookmark, Check, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProblemDescription = ({problem,solved}) => {
  return (
    <div id='description-container' className='w-4/9 px-6 py-4 h-full overflow-auto border-zinc-100 border-r-4'>
                <div className='flex items-center justify-between'>
                    <h1 className='text-2xl font-bold mb-2 flex items-center gap-4'>{problem.title} <Bookmark /> </h1>
                    {solved ? <h1 className='text-emerald-400 flex items-center gap-1.5 text-lg font-semibold'>Solved <Check /></h1> : '' }
                    <Link to={`/problems/solutions/${problem._id}`} className='text-white bg-zinc-500 px-4 py-2 flex items-center gap-2 rounded-lg text-lg font-semibold'> <Play /></Link>
                </div>
                <div className='mt-2 flex items-center justify-between'>
                    <h1 className='mx-1 text-lg font-semibold'>Difficulty : <span className={`${problem.difficulty==='Easy' ? 'text-emerald-400' : problem.difficulty === 'Hard' ? 'text-red-500' : 'text-yellow-400'}`}>{problem.difficulty}</span> </h1>
                </div>
                <h1 className='mt-4 text-lg font-medium'>{problem.description}</h1>
                <div className='mt-6'>
                    <h1 className='text-xl font-semibold mb-2'>Examples : </h1>
                    {problem.examples?.map((example,idx)=>{
                        return (
                            <div className='mb-5 px-5 border-l-2 border-zinc-600' key={idx}>
                                <h1 className='text-xl font-semibold'> Input : <span className='ml-6'>{example.input}</span> </h1>
                                <h1 className='text-xl font-semibold'> Output : <span className='ml-6'>{example.output}</span> </h1>
                            </div>
                        )
                    })}
                </div>
                <div className='mt-1'>
                    <h1 className='text-xl font-semibold mt-2'>Constraints : </h1>
                    {problem.constraints?.map((constraint,idx)=>{
                        return (
                            <h1 className='ml-5 text-lg font-medium' key={idx}>{constraint}</h1>
                        )
                    })}
                </div>
                <div className='mt-5'>
                    <h1 className='text-xl font-semibold mb-2.5'>Topics : </h1>
                    {problem.topics?.map((topic,idx)=>{
                        return (
                            <button className='px-4 py-2 mr-3 rounded-lg font-medium bg-stone-100' key={idx}>{topic}</button>
                        )
                    })}
                </div>
    </div>
  )
}

export default ProblemDescription
