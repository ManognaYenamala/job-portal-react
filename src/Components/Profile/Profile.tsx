import { ActionIcon, Avatar, Button, Divider, FileInput, Overlay, rem, TagsInput, Textarea } from '@mantine/core'
import { IconAdjustments, IconBriefcase, IconDeviceFloppy, IconEdit, IconMapPin, IconPencil, IconPlus } from '@tabler/icons-react'
import React, { useEffect, useState } from 'react'
import ExpCard from './ExpCard'
import CertiCard from './CertiCard'
import { preProcessFile } from 'typescript'
import SelectInput from './SelectInput' 
import { fields } from '../../Data/PostJob'
import ExpInput from './ExpInput'
import CertiInput from './CertiInput'
import {useDispatch, useSelector} from "react-redux";
import { getProfile } from '../../Services/ProfileService'
import { error } from 'console'
import Info from './Info'
import { profile } from '../FindTalent/TalentData'
import { changeProfile, setProfile } from '../../Slices/ProfileSlice'
import About from './About'
import Skills from './Skills'
import Experience from './Experience'
import Certificate from './Certificate'
import { useHover } from '@mantine/hooks'
import { resolve } from 'path'
import { successNotification } from '../../Services/NotificationService'

const Profile = () => {
    const select=fields;
    const dispatch=useDispatch();

    const user=useSelector((state:any)=>state.user);
    const profile=useSelector((state:any)=>state.profile);

//<div className='h-48 w-full'><img className='rounded-t-2xl h-48 w-full' src="banner3.jpeg" alt="" /></div>
                //<img  ref={ref} className='w-48 h-48 rounded-full bottom-[-4rem] left-3 border-mine-shaft-950 border-8 absolute' src="avatar3.jpg" alt="" />
                
    const {hovered,ref}=useHover();
    
    const handleFileChange=async (image:any)=>{
        let picture:any=await getBase64(image);
        let updatedProfile={...profile,picture:picture.split(',')[1]};
        dispatch(changeProfile(updatedProfile));
        successNotification("Success","Profile updated successfully...");
    }
    const getBase64=(file:any)=>{
      return new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.readAsDataURL(file);
        reader.onload=()=>resolve(reader.result);
        reader.onerror=error=>reject(error);
      });
    }
  return (
    <div className='w-4/5 mx-auto'>
            <div className='relative'>
                <img className='rounded-t-2xl' src='banner3.jpeg'/>
                <div ref={ref} className='flex items-center justify-center absolute -bottom-1/3 left-3'>
                  <Avatar className='!w-48 !h-48 border-mine-shaft-950 border-8 rounded-full' src={profile.picture?'data:image/jpeg;base64,${profile.picture}':"avatar3.jpeg"}/>
                  {hovered && <Overlay className='!rounded-full' color='#000' backgroundOpacity={0.5}/>}
                  {hovered && <IconEdit className='absolute z-[300] !w-16 !h-16'/>}

                  {hovered && <FileInput onChange={handleFileChange} className='absolute  w-full z-301 [&_*]:!h-full [&_*]:rounded-full' variant='transparent'  size='lg' radius={"xl"}
                  accept='image/png,image/jpeg'/>}

                </div>
            </div>
            
            <Info {...profile}/>

            

            
            <Divider mx="xs" size="xs" my="xl"  orientation="horizontal" />
              <About/>
            <Divider size="xs" my="xl"  orientation="horizontal" />
              <Skills/>
            <Divider mx="xs" my="xl"/>
              <Experience/>
            <Divider mx="xs" my="xl"/>
            <Certificate/>
            
    </div>
  )
}

export default Profile