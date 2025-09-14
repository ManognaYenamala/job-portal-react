import { Divider } from '@mantine/core'
import React from 'react'
import SearchBar from '../FindTalent/SearchBar'
import Jobs from '../FindJobs/Jobs'
import Talents from '../FindTalent/Talents'

const FindTalent = () => {
  return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins']">
            
            <SearchBar/>
            <Divider size="xs" mx="md" orientation="horizontal" />
            <Talents/>
            <Divider size="xs" mx="md" orientation="horizontal" />


    </div>
  )
}

export default FindTalent