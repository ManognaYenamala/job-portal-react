import React from 'react'
import Talents from '../FindTalent/Talents'
import TalentCard from '../FindTalent/TalentCard'
import { talents } from '../FindTalent/TalentData'

const RecommendTalent = () => {
  return (
    <div>
        <div className='text-xl font-semibold mb-5'>
            Recommended Talent
        </div>
        <div className='flex flex-col flex-wrap gap-5'>
            {
                talents.map((talent:any,index:any)=>index<4 && <TalentCard {...talent}/>)
            }
        </div>
    </div>
  )
}

export default RecommendTalent