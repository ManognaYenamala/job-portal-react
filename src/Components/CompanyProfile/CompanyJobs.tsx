import React from 'react'
import { jobList } from '../../Data/Data'
import JobCard from '../FindJobs/JobCard'

const CompanyJobs = () => {
  return (
    <div>
        <div className='mt-10 flex flex-wrap gap-5'>
                {
                  jobList.map((job,index)=> <JobCard key={index} {...job}/>)
                }
        </div>
    </div>
  )
}

export default CompanyJobs