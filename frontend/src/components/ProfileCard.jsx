import React from 'react'

const ProfileCard = ({user,logout,rank}) => {
  return (
            <div className='w-1/4 h-85/100 bg-stone-100 rounded-xl shadow-xl'>
                <div className='flex items-center justify-center py-4'>
                    <div className='w-30 h-30 rounded-full overflow-hidden'>
                        <img className='object-fit' src="https://static0.howtogeekimages.com/wordpress/wp-content/uploads/2023/08/tiktok-no-profile-picture.png" alt="" />
                    </div>
                </div>
                <div className='py-4'>
                    <h1 className='text-3xl text-center font-semibold'>{user.name}</h1>
                    <h1 className='text-xl text-center font-medium mt-2 mb-4'>{user.email}</h1>
                    <h1 className='text-center text-lg font-semibold'>Rank : {rank}</h1>
                    <h1 className='text-center text-lg font-semibold mt-4'>Total Questions Solved : {user.submissions?.length}</h1>
                </div>
                <div className='flex items-center justify-center py-8'>
                    <button onClick={()=>{
                        logout()
                    }} className=' px-4 py-2 rounded-lg text-white bg-red-500'>LogOut</button>
                </div>
            </div>
  )
}

export default ProfileCard
