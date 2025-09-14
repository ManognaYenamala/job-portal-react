import React, { useState } from 'react'

import { IconBriefcase, IconCheck, IconDeviceFloppy, IconMapPin, IconPencil, IconX } from '@tabler/icons-react';
import { ActionIcon } from '@mantine/core';
import SelectInput from './SelectInput';
import { fields } from '../../Data/PostJob';
import { hasLength, isEmail, useForm } from '@mantine/form';
import { useDispatch, useSelector } from 'react-redux';
import { changeProfile } from '../../Slices/ProfileSlice';
import Profile from './Profile';


const Info = () => {


    const select=fields;
    const profile=useSelector((state:any)=>state.profile);
    const [edit,setEdit]=useState(false);
    const dispatch=useDispatch();
    const user=useSelector((state:any)=>state.user);
    const handleSave=()=>{
      setEdit(false);
        let updatedProfile={...profile,...form.getValues()};
        dispatch(changeProfile(updatedProfile));
    }
    const handleClick=()=>{
      if(!edit)
      {
          setEdit(true);
          form.setValues({jobTitle:profile.jobTitle,company:profile.company,location:profile.location});

        }
      else{
        setEdit(false);
      }
        
    }
    const form = useForm({
    mode: 'controlled',
    initialValues: { jobTitle: '', company: '',location:'' },
  });

  return (<>
              <div className=' px-3 mt-28' >
                    <h1 className='flex justify-between text-3xl font-semibold whitespace-nowrap'>{user.name}<div>
                      {edit &&
                      <ActionIcon onClick={()=>handleSave} size={"lg"} color='green.8' variant='subtle'>
                        {edit?<IconCheck className='h-4/5 w-4/5 !mr-0'/>:<IconPencil className='h-4/5 w-4/5 !mr-0'/>}
                    </ActionIcon>}

                      <ActionIcon onClick={()=>handleClick} size={"lg"} color={edit?"red.8":'bright-sun.4'} variant='subtle'>
                        {edit?<IconX className='h-4/5 w-4/5 !mr-0'/>:<IconPencil className='h-4/5 w-4/5 !mr-0'/>}
                    </ActionIcon></div></h1>
                    </div>
              
    
                    {
                  edit?<><div className='flex  gap-10 [&>*]:w-1/2'>
                  <SelectInput form={form} name="jobTitle" {...fields[0]}/>
                  <SelectInput form={form} name="company" {...fields[1]}/>
                  <SelectInput form={form} name="location"  {...fields[4]}/>
                </div>
                
                </>:<div className='w-[50%] flex flex-col'>
                        <div className='text-xl flex gap-1 items-center'>
                          <IconBriefcase className='h-5 w-5'/> {profile.jobTitle} &bull; {profile.company}
                        </div>
                        <div className='flex gap-1 text-lg items-center text-mine-shaft-300'>
                            <IconMapPin className='h-5 w-5' stroke={1.5}/> {profile.location}
                        </div>
                    </div>
                }
    
                    
                    
                </>
  )
}

export default Info