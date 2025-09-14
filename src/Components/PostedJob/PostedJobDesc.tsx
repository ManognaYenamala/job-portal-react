import { Badge, Tabs, TabsList, TabsPanel, TabsTab } from '@mantine/core'
import React from 'react'
import JobDesc from '../JobDesc/JobDesc'
import { talents } from '../FindTalent/TalentData'
import TalentCard from '../FindTalent/TalentCard'

const PostedJobDesc = () => {
  return (
    <div className='mt-5 w-3/4 px-5'>
        <div className='text-2xl font-semibold  mt-5 items-center'>Software Engineer<Badge variant='light' ml={"sm"} size='sm' color='bright-sun.4'>Badge</Badge></div>
        <div className='font-medium text-mine-shaft-300 mb-5'>New York, </div>
        <div>
            <Tabs variant='outline' radius={"lg"} defaultValue={"overview"}>
                    <TabsList className="mb-5 [&_button]:text-xl font-semibold [&_button[data-active='true']]:text-bright-sun-400">
                                    <TabsTab value='overview'>Overview</TabsTab>
                                    <TabsTab value='applicants'>Applicants</TabsTab>
                                    <TabsTab value='invited'>Invited</TabsTab>
                    </TabsList>
                                <TabsPanel value='overview' className='[&>div]:w-full'>
                                    <JobDesc option="edit"/>
                                </TabsPanel>
                                <TabsPanel value='applicants'>
                                    <div className='flex mt-10 flex-wrap gap-5'>
                                    {
                                        talents.map((talent,index)=>{
                                            return <TalentCard key={index} {...talent} posted/>})
                                    }
                                    </div>
                                </TabsPanel>
                                <TabsPanel value='invited'>
                                    <div className='flex mt-10 flex-wrap gap-5 justify-around'>
                                    {
                                        talents.map((talent,index)=>{
                                            return <TalentCard key={index} {...talent} invited/>})
                                    }
                                    </div>
                                </TabsPanel>
            </Tabs>
        </div>
    </div>
  )
}

export default PostedJobDesc