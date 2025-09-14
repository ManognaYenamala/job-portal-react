import { ActionIcon, Textarea } from '@mantine/core'
import { IconCheck, IconDeviceFloppy, IconPencil, IconX } from '@tabler/icons-react'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { changeProfile } from '../../Slices/ProfileSlice'
import { successNotification } from '../../Services/NotificationService'

const About = () => {

    const dispatch=useDispatch();
    const profile=useSelector((state:any)=>state.profile);
    const [about,setAbout]=useState("");
    const [edit,setEdit]=useState(false);
    const handleClick=()=>{
      if(!edit)
      {
          setEdit(true);
            setAbout(profile.about);
        }
      else{
        setEdit(false);
      }
        
    }
    const handleSave=()=>{
        setEdit(false);
        let updatedProfile={...profile,about:about};
        dispatch(changeProfile(updatedProfile));
        successNotification("Success","About Updated successfully");
    }

  return (
    <div className='px-3'>
                  <div className='text-2xl flex justify-between font-semibold mb-3'>About<div>
                      {edit &&
                      <ActionIcon onClick={()=>handleSave} size={"lg"} color='green.8' variant='subtle'>
                        {edit?<IconCheck className='h-4/5 w-4/5 !mr-0'/>:<IconPencil className='h-4/5 w-4/5 !mr-0'/>}
                    </ActionIcon>}

                      <ActionIcon onClick={()=>handleClick} size={"lg"} color={edit?"red.8":'bright-sun.4'} variant='subtle'>
                        {edit?<IconX className='h-4/5 w-4/5 !mr-0'/>:<IconPencil className='h-4/5 w-4/5 !mr-0'/>}
                    </ActionIcon></div></div>
                    {
                      edit?<Textarea autosize minRows={3} placeholder='Enter about yourself..' value={about} onChange={(event)=>setAbout(event.currentTarget.value)}/>:<div className='text-sm text-mine-shaft-300  text-justify'>
                    {profile?.about}
                  </div>
                    }
                  
    </div>
  )
}

export default About