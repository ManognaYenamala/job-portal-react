import React from 'react'
import { TextInput,Avatar } from '@mantine/core'
import { IconSearch } from '@tabler/icons-react'
//Landing Page creation
const DreamJob = () => {
  return (
    <div className='flex items-center px-16'>
        <div className='flex flex-col w-[45%] gap-3'>
            <div className='text-5xl font-bold text-mine-shaft-100 leading-tight'>
                Find your <span className='text-bright-sun-400'>dream job</span> with us
            </div>
            <div className='text-lg text-mine-shaft-200'>
                Good life begins with a good company. Start explore thousands of jobs in one place.
            </div>
            <div className='flex gap-3 mt-5'>
                 <TextInput className='[&_input]:!text-mine-shaft-100 bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100' variant='unstyled' label="Job Title"  placeholder="Software Engineer"/>
                <TextInput className='[&_input]:!text-mine-shaft-100 bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100' variant='unstyled' label="Job Type"  placeholder="Fulltime"/>
                <div className='flex items-center justify-center h-full w-20 bg-bright-sun-400 text-mine-shaft-100 rounded-lg p-3 hover:bg-bright-sun-500 cursor-pointer'>
                    <IconSearch className='h-[85%] w-[85%] color-white'/>
                </div>
            </div>
        </div>
        <div className='w-[55%] flex items-center justify-center'>
            <div className='w-[30rem] mt-6 relative'>
                <img className='bg-blend-multiply' src="job_image.jpg" alt="girl"/><br/>
                <div className='w-fit right-10 mb-8  absolute top-[50%] border-bright-sun-400 border rounded-lg p-2 backdrop-blur-md'>
                    <div className='text-center text-sm  mb-1 text-mine-shaft-100'>10K+ got job</div>
                    <Avatar.Group >
                        <Avatar src="avatar1.jpg" />
                        <Avatar src="avatar2.png" />
                        <Avatar src="avatar3.jpg" />
                        <Avatar >+9K</Avatar>
                    </Avatar.Group>
                </div>

                <div className='flex flex-col gap-1 w-fit  mb-8 left-[5%] absolute top-[5%] border-bright-sun-400 border rounded-lg p-2 backdrop-blur-md'>
                    <div className='flex gap-2 items-center'>
                        <div className='w-10 h-10 p-1 bg-mine-shaft-900 rounded-lg'>
                            <img className='rounded-full' src="google1.jpg" alt="" />
                        </div>
                        <div className='text-sm text-mine-shaft-100'>
                            <div>Software Engineer</div>
                            <div className='text-mine-shaft-200 text-xs'>New York</div>
                        </div>
                    </div>
                    <div className='flex gap-2 justify-around mt-5 text-mine-shaft-200 text-xs'>
                        <span>1 day ago</span>
                        <span>120 Applicants</span>
                    </div>
                </div>

            </div>
        </div>
    </div>
  )
}

export default DreamJob