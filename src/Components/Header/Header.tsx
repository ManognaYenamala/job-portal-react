import React, { useEffect } from 'react'
import  {IconBriefcase,IconBell,IconUserCircle,IconSettings} from '@tabler/icons-react';
import { Avatar,Button,Indicator } from '@mantine/core';
import NavLinks from './NavLinks';
import { Link, useLocation } from 'react-router-dom';
import ProfileMenu from './ProfileMenu';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile } from '../../Services/ProfileService';
import { setProfile } from '../../Slices/ProfileSlice';
const Header = () => {
  const location=useLocation();
  const dispatch=useDispatch();

  const user=useSelector((state:any)=>state.user);

  useEffect(()=>{
          getProfile(user.id).then((data:any)=>{
              dispatch(setProfile(data));
          }).catch((error:any)=>{
            console.log(error);
          })
      },[])

  return location.pathname!="/signup" && location.pathname!="/login"? (
    <div className='w-full bg-mine-shaft-950 text-white h-20 flex justify-between px-6 items-center'>
       <div className=' flex gap-3 items-center text-bright-sun-400'>
        <IconBriefcase className='h-16 w-16'/> 
        <div className='text-2xl font-semibold'>HireMe</div>
       </div>

        {NavLinks()}

       <div className='flex gap-4 items-center cursor-pointer'>
          
            
          {user ?<ProfileMenu/>:<Link to={"/login"}>
          
            <Button variant="subtle" color="bright-sun.4">Login</Button>
          </Link>}
          

          <div className='bg-mine-shaft-900 p-1.5 rounded-full'>
            <Indicator color="bright-sun.4" radius="md" size="7" processing>
            <IconBell/></Indicator>
          </div>
          
          <div className='bg-mine-shaft-900 p-1.5 rounded-full'>
            <IconSettings/>
          </div>
       </div>
    </div>
  ):<></>
}

export default Header