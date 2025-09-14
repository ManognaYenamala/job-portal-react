import React from 'react'
import { talents } from '../FindTalent/TalentData'
import TalentCard from '../FindTalent/TalentCard'

const CompanyEmp = () => {
  return (
    <div>
        <div className='mt-10 flex flex-wrap gap-5'>

                {
                    talents.map((talent,index)=>{
                        return <TalentCard key={index} {...talent}/>})
                }
        </div>
    </div>
  )
}

export default CompanyEmp