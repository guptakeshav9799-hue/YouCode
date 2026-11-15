import React from 'react'
import LandingPage from './pages/LandingPage'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import ProctedRoute from './components/ProctedRoute'
import Problems from './pages/Problems'
import Register from './pages/Register'
import LeaderBoard from './pages/LeaderBoard'
import Submissions from './pages/Submissions'
import SubmissionCode from './pages/SubmissionCode'
import Filter from './pages/Filter'
import Code from './pages/Code'
import ProblemSolution from './pages/ProblemSolution'
import Profile from './pages/Profile'
import DifficultyFilter from './pages/DifficultyFilter'





const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<Register />} />
        <Route path='/problems' element={ <ProctedRoute> <Problems /> </ProctedRoute> } />
        <Route path='/problems/:id' element={ <ProctedRoute> <Code /> </ProctedRoute> } />
        <Route path='/problems/filter/:id' element={ <ProctedRoute> <Filter /> </ProctedRoute> } />
        <Route path='/leaderboard' element={ <ProctedRoute> <LeaderBoard /> </ProctedRoute> } />
        <Route path='/submissions' element={ <ProctedRoute> <Submissions /> </ProctedRoute> } />
        <Route path='/submissions/:id' element={ <ProctedRoute><SubmissionCode /></ProctedRoute> } />
        <Route path='/problems/solutions/:id' element={ <ProctedRoute><ProblemSolution /></ProctedRoute> } />
        <Route path='/profile' element={ <ProctedRoute><Profile /></ProctedRoute> } />
        <Route path='/problems/difficulty/:id' element={ <ProctedRoute><DifficultyFilter /></ProctedRoute> } />
      </Routes>
      
    </div>
  )
}

export default App
