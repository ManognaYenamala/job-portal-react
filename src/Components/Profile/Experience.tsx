import { ActionIcon } from '@mantine/core'
import { IconDeviceFloppy, IconPencil, IconPlus, IconX } from '@tabler/icons-react'
import React, { useState } from 'react'
import ExpCard from './ExpCard'
import ExpInput from './ExpInput'
import { useSelector } from 'react-redux'

const Experience = () => {

    const [edit,setEdit]=useState(false);
    const [addExp,setAddExp]=useState(false);
    const profile=useSelector((state:any)=>state.profile);
    const handleClick=()=>{
        setEdit(!edit);
    }

  return (
    
        <div className='px-3 '>
            <div className='text-2xl flex justify-between font-semibold mb-5'>Experience
                <div className='flex gap-2'><ActionIcon onClick={()=>setAddExp(true)} size={"lg"} color='bright-sun.4' variant='subtle'>
                    <IconPlus className='h-4/5 w-4/5 !mr-0'/>
                    </ActionIcon> 
                    <ActionIcon onClick={()=>handleClick} size={"lg"} color={edit?"red.8":"bright-sun.4"} variant='subtle'>
                                {edit?<IconX className='h-4/5 w-4/5 !mr-0'/>:<IconPencil className='h-4/5 w-4/5 !mr-0'/>}
                    </ActionIcon>
                </div>
                </div>
                <div className='flex flex-col gap-8 justify-between'>
                    {
                          profile?.experiences?.map((exp:any,index:number)=>
                          <ExpCard {...exp} index={index} edit={edit}/>)
                    }
                    {addExp && <ExpInput add setEdit={setAddExp}/>}
                </div>
                        
        </div>

  )
}

export default Experience