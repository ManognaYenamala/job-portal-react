import React from 'react'
import JobCard from '../FindJobs/JobCard'
import { jobList } from '../../Data/Data'

const RecommendedJobs = () => {
  return (
    <div>
        <div className='text-xl font-semibold mb-5'>
            Recommended Jobs
        </div>
        <div className='flex flex-col flex-wrap gap-5 justify-between'>
            {
                jobList.map((talent:any,index:any)=>index<4 && <JobCard {...talent}/>)
            }
        </div>
    </div>
  )
}

export default RecommendedJobs