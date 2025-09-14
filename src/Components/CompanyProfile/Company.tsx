import { Avatar, AvatarGroup, Button, Divider, Tabs, TabsList, TabsPanel, TabsTab } from '@mantine/core'
import { IconBriefcase, IconMapPin } from '@tabler/icons-react'
import React from 'react'
import About from './About';
import CompanyJobs from './CompanyJobs';
import CompanyEmp from './CompanyEmp';

const Company = (props:any) => {
const section=["About",""];

  return (
    <div className='w-3/4'>
    <div className='relative'>
                <div className='h-48 w-full'><img className='rounded-t-2xl h-48 w-full' src="banner3.jpeg" alt="" /></div>
                <img className='w-36 h-36 rounded-3xl bottom-[-4rem] left-3 border-mine-shaft-950 border-8 absolute !bg-mine-shaft-950 p-2 -bottom-1/4 left-5' src="meta.png" alt="" />
                
            </div>
            <div className=' px-3 mt-12' >
                <div className=' flex justify-between '>
                    <h1 className='text-3xl font-semibold whitespace-nowrap'>Meta</h1>

                    <AvatarGroup className='mr-0'>
                        <Avatar src={"avatar1.jpg"}/>
                        <Avatar src={"avatar2.png"}/>
                        <Avatar src={"avatar3.jpg"}/>
                        <Avatar>10K+</Avatar>
                    </AvatarGroup>
                </div>
                <div className='flex gap-1 text-lg items-center text-mine-shaft-300'>
                        <IconMapPin className='h-5 w-5' stroke={1.5}/> New York, United States
                </div>
             </div>
            
            <Divider mx="xs" size="xs" my="xl"  orientation="horizontal" />
            <div>
                <Tabs variant='outline' radius={"lg"} defaultValue={"About"}>
                    <TabsList className="mb-5 [&_button]:text-xl font-semibold [&_button[data-active='true']]:text-bright-sun-400">
                        <TabsTab value='About'>About</TabsTab>
                        <TabsTab value='Jobs'>Jobs</TabsTab>
                        <TabsTab value='employees'>Employees</TabsTab>
                    </TabsList>
                    <TabsPanel value='About'><About/></TabsPanel>
                    <TabsPanel value='Jobs'><CompanyJobs/></TabsPanel>
                    <TabsPanel value='employees'><CompanyEmp/></TabsPanel>
                </Tabs>
            </div>
    </div>
  )
}

export default Company