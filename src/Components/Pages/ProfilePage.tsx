import { Divider } from '@mantine/core'
import React from 'react'
import Profile from '../Profile/Profile'
import { profile } from '../FindTalent/TalentData'

const ProfilePage = () => {
  return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] p-4 mx-auto ">
        
        <Profile />
    </div>
  )
}

export default ProfilePage