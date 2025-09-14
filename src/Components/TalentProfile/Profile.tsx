import { Avatar, Button, Divider } from '@mantine/core'
import { IconBriefcase, IconMapPin } from '@tabler/icons-react'
import React from 'react'
import ExpCard from './ExpCard'
import CertiCard from './CertiCard'
import { preProcessFile } from 'typescript'

const Profile = (props:any) => {
  return (
    <div className='w-2/3'>
            <div className='relative'>
                <div className='h-48 w-full'><img className='rounded-t-2xl h-48 w-full' src="banner3.jpeg" alt="" /></div>
                <img className='w-48 h-48 rounded-full bottom-[-4rem] left-3 border-mine-shaft-950 border-8 absolute' src="avatar3.jpg" alt="" />
                
            </div>
            <div className='flex items-center justify-between px-3 mt-28' >
                <div className='w-[50%] flex flex-col  '>
                    <h1 className='text-3xl font-semibold whitespace-nowrap'>{props.name}</h1>
                    <div className='text-xl flex gap-1 items-center'>
                      <IconBriefcase className='h-5 w-5'/> {props.role} &bull; {props.company}
                    </div>
                    <div className='flex gap-1 text-lg items-center text-mine-shaft-300'>
                        <IconMapPin className='h-5 w-5' stroke={1.5}/> {props.location}
                    </div>
                </div>
                <Button className='w-[50%] mr-5' color='bright-sun.4' variant='light'>Message</Button>
            </div>
            <Divider mx="xs" size="xs" my="xl"  orientation="horizontal" />
            <div className='px-3'>
              <div className='text-2xl font-semibold mb-3'>About</div>
              <div className='text-sm text-mine-shaft-300  text-justify'>
                {props.about}
              </div>
            </div>
            <Divider size="xs" my="xl"  orientation="horizontal" />
            <div className=''>
              <div className='text-2xl font-semibold mb-3'>Skills</div>
              <div className='flex flex-wrap gap-2'>

                {
                  props.skills.map((skill:any,index:any)=><div className='text-sm font-medium bg-bright-sun-300 bg-opacity-15 rounded-3xl text-bright-sun-400 px-3 py-1'>
                  {skill}
                </div>)
                }


                
              </div>
            </div>
            <Divider mx="xs" my="xl"/>
            <div className='px-3 '>
                <div className='text-2xl font-semibold mb-5'>Experience</div>
                <div className='flex flex-col gap-8 justify-between'>
                {
                  props.experience.map((exp:any,index:any)=>
                  <ExpCard {...exp}/>)
                }
                </div>
                
            </div>
            <Divider mx="xs" my="xl"/>
            <div className='px-3'>
                <div className='flex flex-col gap-8 text-2xl font-semibold mb-5'>Certifications</div>
                {
                  props.certifications.map((certi:any,index:any)=>
                  <CertiCard {...certi}/>)
                }
            </div>
            
    </div>
  )
}

export default Profile