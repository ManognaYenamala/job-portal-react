import React from 'react'
import Sort from '../FindJobs/Sort';
import JobCard from '../FindJobs/JobCard';
import { jobList } from '../../Data/Data';
import { talents } from './TalentData';
import TalentCard from './TalentCard';

const Talents = () => {
  return (
    <div className='p-5'>
        <div className='flex justify-between'>
            <div className='text-2xl font-semibold'>Talents</div>
            <Sort/>
        </div>
        <div className='mt-10 flex flex-wrap justify-between gap-5'>

                {
                    talents.map((talent,index)=>{
                        return <TalentCard key={index} {...talent}/>})
                }
        </div>
    </div>
  )
}

export default Talents;