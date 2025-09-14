import { ActionIcon, TagsInput } from '@mantine/core'
import { IconCheck, IconDeviceFloppy, IconPencil, IconX } from '@tabler/icons-react'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { successNotification } from '../../Services/NotificationService';
import { changeProfile } from '../../Slices/ProfileSlice';

const Skills = () => {


    const dispatch=useDispatch();
    const profile=useSelector((state:any)=>state.profile);
    const [skills,setSkills]=useState<string[]>([]);
    const [edit,setEdit]=useState(false);
    const handleClick=()=>{
      if(!edit)
      {
          setEdit(true);
            setSkills(profile.skills);
        }
      else{
        setEdit(false);
      }
        
    }
    const handleSave=()=>{
        setEdit(false);
        let updatedProfile={...profile,skills:skills};
        dispatch(changeProfile(updatedProfile));
        successNotification("Success","Skills Updated successfully");
    }

  return (

    <div className=''>
                  <div className='text-2xl flex justify-between font-semibold mb-3'>Skills

                        <div>
                      {edit &&
                      <ActionIcon onClick={()=>handleSave} size={"lg"} color='green.8' variant='subtle'>
                        {edit?<IconCheck className='h-4/5 w-4/5 !mr-0'/>:<IconPencil className='h-4/5 w-4/5 !mr-0'/>}
                    </ActionIcon>}

                      <ActionIcon onClick={()=>handleClick} size={"lg"} color={edit?"red.8":'bright-sun.4'} variant='subtle'>
                        {edit?<IconX className='h-4/5 w-4/5 !mr-0'/>:<IconPencil className='h-4/5 w-4/5 !mr-0'/>}
                    </ActionIcon></div>

                  </div>
                    
                  {
                    edit?<TagsInput 
                      label="Skills"
                      placeholder='Enter your skill'
                      splitChars={[',','[']}
                      value={skills}
                      onChange={setSkills}
                    />:<div className='flex flex-wrap gap-2'>
    
                    {
                      profile?.skills?.map((skill:any,index:any)=><div className='text-sm font-medium bg-bright-sun-300 bg-opacity-15 rounded-3xl text-bright-sun-400 px-3 py-1'>
                      {skill}
                    </div>)
                    }
                    </div>
                  }
                  
                </div>

  )
}

export default Skills