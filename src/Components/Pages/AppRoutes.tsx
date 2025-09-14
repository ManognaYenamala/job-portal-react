import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Header from '../Header/Header'
import { Divider } from '@mantine/core'
import FindJobs from './FindJobs'
import FindTalent from './FindTalent'
import TalentProfile from './TalentProfile'
import JobDescPage from './JobDescPage'
import PostJobPage from './PostJobPage'
import ApplyJobPage from './ApplyJobPage'
import CompanyPage from './CompanyPage'
import PostedJob from '../PostedJob/PostedJob'
import SignUpPage from './SignUpPage'
import ProfilePage from './ProfilePage'
import JobHistoryPage from './JobHistoryPage'
import HomePage from './HomePage'
import Footer from '../Footer/Footer'
import App from '../../App'
import { useSelector } from 'react-redux'

const AppRoutes = () => {

    const user=useSelector((state:any)=>state.user);
    return <BrowserRouter>
          <div className='relative'>
                  <Header/>
                  <Divider size="xs"  orientation="horizontal" />
                  <Routes>
                    <Route path='find-jobs' element={<FindJobs/>}/>
                    <Route path='find-talent' element={<FindTalent/>}/>
                    <Route path='talent-profile' element={<TalentProfile/>}/>
                    <Route path='post-job' element={<PostJobPage/>}/>
                    <Route path='jobs' element={<JobDescPage/>}/>
                    <Route path='apply-job' element={<ApplyJobPage/>}/>
                    <Route path='company' element={<CompanyPage/>}/>
                    <Route path='posted-job' element={<PostedJob/>}/>
                    <Route path='signup' element={user?<Navigate to="/home"/>:<SignUpPage/>}/>
                    <Route path='login' element={user?<Navigate to="/home"/>:<SignUpPage/>}/>
                    <Route path='profile' element={<ProfilePage/>}/>
                    <Route path='job-history' element={<JobHistoryPage/>}/>
                    <Route path='*' element={<HomePage/>}/>
                </Routes>
                  <Footer/>
          </div>
          </BrowserRouter>
}

export default AppRoutes