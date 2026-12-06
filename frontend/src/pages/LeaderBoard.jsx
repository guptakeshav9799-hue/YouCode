import React from 'react'
import Header from '../components/Header'
import LeaderBoardList from '../components/LeaderBoardList'
import BarChart from '../components/BarChart'

const LeaderBoard = () => {
  return (
    <div className='h-screen'>
      <Header route={'/'} name={'Home'}  curr={'Leaderboard'} />
      <div className='w-full flex justify-between gap-10'>
        <LeaderBoardList />
        <BarChart />
      </div>
      
    </div>
  )
}

export default LeaderBoard
