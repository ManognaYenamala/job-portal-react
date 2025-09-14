import React from 'react'
import Talents from '../FindTalent/Talents'
import TalentCard from '../FindTalent/TalentCard'
import { talents } from '../FindTalent/TalentData'
import { similar } from '../../Data/CompanyData'
import CompanyCard from './CompanyCard'

const SimilarCompanies = () => {
  return (
    <div className='w-1/4'>
        <div className='text-xl font-semibold mb-5'>
            Similar Companies
        </div>
        <div className='flex flex-col flex-wrap gap-5'>
            {
                similar.map((company:any,index:any)=>index<4 && <CompanyCard {...company}/>)
            }
        </div>
    </div>
  )
}

export default SimilarCompanies;