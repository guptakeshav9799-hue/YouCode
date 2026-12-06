import React from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'

const ProblemSolution = () => {
    const {id} = useParams()
  return (
    <div className='w-full h-screen'>
      <Header curr={''} />
      <div className='w-full h-86/100'>
            <video controls  className='w-full h-full border-2 border-stone-100  object-center' src={`/videos/${id}.mp4`}></video>
      </div>
    </div>
  )
}

export default ProblemSolution
