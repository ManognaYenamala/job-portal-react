import { Button, Divider } from '@mantine/core'
import React from 'react'
import SearchBar from '../FindTalent/SearchBar'
import Jobs from '../FindJobs/Jobs'
import Talents from '../FindTalent/Talents'
import { Link } from 'react-router-dom'
import { IconArrowLeft } from '@tabler/icons-react'
import Profile from '../TalentProfile/Profile'
import { profile } from '../FindTalent/TalentData'
import RecommendTalent from '../TalentProfile/RecommendTalent'
import JobDesc from '../JobDesc/JobDesc'
import RecommendedJobs from '../JobDesc/RecommendedJobs'




const JobDescPage = () => {
  return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] p-4">
            <Link className='my-5 inline-block' to={"/find-jobs"}>
                <Button leftSection={<IconArrowLeft size={20}/>} color='bright-sun.4' variant='light' >Back</Button>
            </Link>
            
            <div className='flex gap-5 justify-around'>
                <JobDesc/>
                <RecommendedJobs/>
            </div>


    </div>
  )
}

export default JobDescPage;