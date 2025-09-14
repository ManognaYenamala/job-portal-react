import { Tabs, TabsList, TabsPanel, TabsTab } from '@mantine/core'
import React from 'react'
import { activeJobs } from '../../Data/CompanyData'
import PostedJobCard from './PostedJobCard'

const PostedJob = () => {
  return (
    <div className='w-1/6'>
      <div className='text-2xl font-semibold mb-3 mt-5'>Jobs</div>
      <div>
        <Tabs autoContrast variant='pills' defaultValue={"active"}>
          <TabsList className="[&_button[aria-selected='false']]:bg-mine-shaft-900 font-medium">
            <TabsTab value='active'>Active [0]</TabsTab>
            <TabsTab value='draft'>Draft [1]</TabsTab>
            
          </TabsList>

        
          <TabsPanel value='active'>
            <div className='flex flex-col gap-5 mt-5'>
            {
              activeJobs.map((item,index)=><PostedJobCard key={index} {...item}/>)
            }
            </div>
          </TabsPanel>
          <TabsPanel value='draft'>Second Content</TabsPanel>
        </Tabs>
      </div>
    </div>
  )
}

export default PostedJob