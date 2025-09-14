import { Divider, Tabs, TabsList, TabsPanel, TabsTab } from '@mantine/core'
import React from 'react'
import PostedJob from '../PostedJob/PostedJob'
import PostedJobDesc from '../PostedJob/PostedJobDesc'
import { jobList } from '../../Data/Data'
import JobCard from '../FindJobs/JobCard'
import Card from './Card'

const JobHistory = () => {
  return (
    <div className=''>
        <div className='text-2xl font-semibold mb-5 mt-5'>Job History</div>
        <div>
                        <Tabs variant='outline' radius={"lg"} defaultValue={"About"}>
                            <TabsList className="mb-5 [&_button]:text-xl font-semibold [&_button[data-active='true']]:text-bright-sun-400">
                                <TabsTab value='Applied'>Applied</TabsTab>
                                <TabsTab value='Saved'>Saved</TabsTab>
                                <TabsTab value='Offered'>Offered</TabsTab>
                                <TabsTab value='Interviewing'>Interviewing</TabsTab>
                            </TabsList>
                            <TabsPanel value='Applied' className='[&>div]:w-full'>
                                <div className='!flex flex-wrap gap-5 justify-around'>
                                {
                                    jobList.map((job,index)=> <Card key={index} {...job} applied/>)
                                }
                               </div>
                            </TabsPanel>
                            <TabsPanel value='Saved'>
                                <div className='!flex flex-wrap gap-5 justify-around'>
                                {
                                    jobList.map((job,index)=> <Card key={index} {...job} saved/>)
                                }
                                </div>
                            </TabsPanel>
                            <TabsPanel value='Offered'>
                                <div className='!flex flex-wrap gap-5 justify-around'>
                                {
                                    jobList.map((job,index)=> <Card key={index} {...job} offered/>)
                                }
                                </div>
                            </TabsPanel>
                            <TabsPanel value='Interviewing'>
                                <div className='!flex flex-wrap gap-5 justify-around'>
                                {
                                    jobList.map((job,index)=> <Card key={index} {...job} interview/>)
                                }
                                </div>
                            </TabsPanel>
                        </Tabs>
                    </div>
    </div>
  )
}

export default JobHistory;