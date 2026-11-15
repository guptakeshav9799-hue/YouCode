import { ListFilter } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Difficulty = () => {
    const difficulty = ["Easy","Medium","Hard"]
  return (
    <div className='flex px-12 items-center gap-4 justify-end'>
      <h1 className='text-lg font-semibold flex items-center gap-1.5'> <ListFilter /> Sort By : </h1>
      {difficulty.map((difficult,idx)=>{
        return (
            <Link className='px-4 py-2 text-xl rounded-lg bg-stone-200 shadow-xl text-black' key={idx} to={`/problems/difficulty/${difficult}`}>
                {difficult}
            </Link>
        )
      })}
    </div>
  )
}

export default Difficulty
