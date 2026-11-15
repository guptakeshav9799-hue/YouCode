import React from 'react'

const ProfileBar = ({user,data}) => {
  return (
    <div className='w-1/3  px-8 bg-stone-100 rounded-xl shadow-xl  pt-6 pb-15'>
        <h1 className='text-2xl underline text-gray-800  font-semibold'>Your Performance</h1>
        <div className='flex items-end justify-center gap-12 h-80'>
            {data.map((elem,idx)=>{
                return (
                    <div key={idx} style={{ height: `${(elem.val / elem.maxi) * 290}px` }} className={`w-1/5 shadow-xl rounded ${elem.name === 'Hard' ? 'bg-red-500 ' : elem.name === 'Easy' ? 'bg-emerald-500' : 'bg-yellow-400'}`}>
                    </div>
                )
            })}
        </div>
        <div className='flex items-center justify-center gap-10 text-lg mt-4'>
            {data.map((elem,idx)=>{
                return (
                    <h1 className='text-sm' key={idx}>{elem.name} ( {Math.round(elem.val/elem.maxi*100)} %)</h1>
                )
            })}
        </div>
    </div>
  )
}

export default ProfileBar
