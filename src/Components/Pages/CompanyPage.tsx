import { Button, Divider } from '@mantine/core'
import { IconArrowLeft } from '@tabler/icons-react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Profile from '../TalentProfile/Profile'
import RecommendTalent from '../TalentProfile/RecommendTalent'
import { profile } from '../FindTalent/TalentData'
import Company from '../CompanyProfile/Company'
import SimilarCompanies from '../CompanyProfile/SimilarCompanies'

const CompanyPage = () => {
    const navigate=useNavigate();
  return (
    
        <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] p-4">
            
            <div className='my-5 inline-block'>
                <Button onClick={()=>navigate(-1)} leftSection={<IconArrowLeft size={20}/>} color='bright-sun.4' my={"md"} variant='light' >Back</Button>
            </div>
            
            <div className='flex justify-between gap-5'>
                <Company/>
                <SimilarCompanies/>
            </div>


    </div>
    
  )
}

export default CompanyPage