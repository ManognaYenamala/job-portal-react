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




const TalentProfile = () => {
  return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] p-4">
            <Divider size="xs"  orientation="horizontal" />
            <Link className='my-5 inline-block' to={"/find-talent"}>
                <Button leftSection={<IconArrowLeft size={20}/>} color='bright-sun.4' variant='light' >Back</Button>
            </Link>
            
            <div className='flex gap-5'>
                <Profile {...profile}/>
                <RecommendTalent/>
            </div>


    </div>
  )
}

export default TalentProfile;