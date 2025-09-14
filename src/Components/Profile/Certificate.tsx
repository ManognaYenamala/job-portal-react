import { ActionIcon } from '@mantine/core'
import { IconDeviceFloppy, IconPencil, IconPlus } from '@tabler/icons-react'
import React, { useState } from 'react'
import CertiCard from './CertiCard'
import CertiInput from './CertiInput'
import { useSelector } from 'react-redux'

const Certificate = () => {

  const profile=useSelector((state:any)=>state.profile);
  const [edit,setEdit]=useState(false);
  const [addCerti,setAddCerti]=useState(false);
  const handleClick=(index:any)=>{
        
      setEdit(!edit);
        
    }
  

  return (
    <div className='px-3'>
              <div className='flex justify-between font-semibold text-2xl mb-5'>Certifications <div className='flex gap-2'><ActionIcon onClick={()=>setAddCerti(true)} size={"lg"} color='bright-sun.4' variant='subtle'>
                    <IconPlus className='h-4/5 w-4/5 !mr-0'/>
                    </ActionIcon> 
                    <ActionIcon onClick={handleClick} size={"lg"} color={edit?"red.8":"bright-sun.4"} variant='subtle'>
                        {edit?<IconDeviceFloppy className='h-4/5 w-4/5 !mr-0'/>:<IconPencil className='h-4/5 w-4/5 !mr-0'/>}
                    </ActionIcon></div></div>
                <div className='flex flex-col gap-8 text-2xl font-semibold mb-5'>
                {
                  profile?.certifications?.map((certi:any,index:number)=>
                  <CertiCard edit={edit} index={index} {...certi}/>)
                }
                {addCerti&&<CertiInput setEdit={setAddCerti}/>}
                </div>
    </div>
  )
}

export default Certificate