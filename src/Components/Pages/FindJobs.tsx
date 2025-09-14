import React from 'react'
import Footer from '../Footer/Footer'
import Header from '../Header/Header'
import SearchBar from '../FindJobs/SearchBar'
import { Divider } from '@mantine/core'
import Jobs from '../FindJobs/Jobs'

const FindJobs = () => {
  return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins']">
        
        <SearchBar/>
        <Divider size="xs" mx="lg" orientation="horizontal" />
        <Jobs/>
        <div></div>
        
    </div>
  )
}

export default FindJobs