import { Avatar, Button, Menu, MenuDropdown, MenuItem, MenuLabel, MenuTarget, rem, Switch } from '@mantine/core'
import { IconFileText, IconLogout2, IconMessage2, IconMoon, IconSun, IconTrash, IconUserCircle } from '@tabler/icons-react';
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeUser } from '../../Slices/UserSlice';

const ProfileMenu = () => {
  const dispatch=useDispatch();
  const [checked,setChecked]=useState(false);
  const [opened,setOpened]=useState(false);
  const user=useSelector((state:any)=>state.user);
  const handleLogout=()=>{
      dispatch(removeUser());
  }
  const profile=useSelector((state:any)=>state.profile);
  return (
    <Menu  opened={opened} onChange={setOpened} shadow='md' width={200}>
        <MenuTarget>
            <div>
              <div>{user.name}</div>
              <Avatar src={profile.picture?'data:image/jpeg;base64,${profile.picture}':"avatar3.jpeg"} alt="it's me" />
            </div>
        </MenuTarget>
        <MenuDropdown onChange={()=>setOpened(true)} className='cursor-pointer'>
            <MenuLabel>Applications</MenuLabel>
            <Link to={"/profile"}>
            <MenuItem leftSection={<IconUserCircle style={{width:rem(16),height:rem(16)}}/>}>Profile</MenuItem>
            </Link>
            <MenuItem leftSection={<IconMessage2 style={{width:rem(16),height:rem(16)}}/>}>Messages</MenuItem>
            <MenuItem leftSection={<IconFileText style={{width:rem(16),height:rem(16)}}/>}>Resume</MenuItem>
            <MenuItem rightSection={<Switch checked={checked} onChange={(event)=>setChecked(event.currentTarget.checked)} size='md' color='dark.4' onLabel={<IconSun style={{width:rem(14),height:rem(14)}} stroke={2.5} color="yellow"/>}offLabel={""}/>} leftSection={<IconMoon style={{width:rem(16),height:rem(16)}}/>}>Dark Mode</MenuItem>

            <MenuItem onClick={handleLogout} color='red' leftSection={<IconLogout2 style={{width:rem(14),height:rem(14)}}/>}>Log out</MenuItem>
        </MenuDropdown>
    </Menu>
  )
}

export default ProfileMenu;