import { Button, Checkbox, LoadingOverlay, PasswordInput, rem, TextInput } from '@mantine/core';
import { IconAt, IconCheck, IconLock, IconX } from '@tabler/icons-react';
import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../../Services/UserService';
import { notifications } from '@mantine/notifications';
import { error } from 'console';
import { loginValidation } from '../../Services/FormValidation';
import { useDisclosure } from '@mantine/hooks';
import ResetPassword from './ResetPassword';
import { useDispatch } from 'react-redux';
import { errorNotification, successNotification } from '../../Services/NotificationService';
import { setUser } from '../../Slices/UserSlice';

const form={
  
  email:"",
  password:"",
  
}

const Login= () => {


  const dispatch=useDispatch();
  const [loading,setLoading]=useState(false);

  const navigate=useNavigate();
  const [data,setData]=useState<{[key:string]:string}>(form);
  const [formError,setFormError]=useState<{[key:string]:string}>(form);
  const [opened,{open,close}]=useDisclosure(false);

  
    const handleChange=(event:any)=>{
      setFormError({...formError,[event.target.name]:""})
        setData({...data,[event.target.name]:event.target.value});
    }
    const handleSubmit=()=>{

      
      let valid = true;
      let newFormError: { [key: string]: string } = {};

      for (let key in data) {
            

            
              // Run your validation function
            newFormError[key] = loginValidation(key, data[key]) || "";
            
            
            // If any field has an error, mark form invalid
            if (newFormError[key] !== "") valid = false;
      }

          setFormError(newFormError);
          if(valid){
              setLoading(true);
              loginUser(data).then((res)=>{
                console.log(res);
                successNotification("Login Successful","Redirecting to Home page...");

                setTimeout(()=>{
                    setLoading(false);
                    dispatch(setUser(res));
                    navigate("/home");
                },4000)
              }).catch((err)=>{
                setLoading(false);
                errorNotification("Login Failed","");
              
                setTimeout(()=>{
                    navigate("/login");
                },4000)
                console.log(err.response?.data)})
            }
          }

    
  return (
    <><LoadingOverlay visible={loading}
      overlayProps={{radius:'sm',blur:2}}
      zIndex={1000}
      loaderProps={{color:"bright-sun.4",type:"bars"}}
    />
    <div className='w-1/2 px-20 flex flex-col justify-center gap-3'>
            <div className='text-2xl font-semibold '>LogIn</div>
            <TextInput error={formError.email} name='email' value={data.email} onChange={handleChange}  withAsterisk leftSection={<IconAt style={{width:rem(16),height:rem(16)}}/>} label="Email" placeholder='Enter your email'/>
            <PasswordInput error={formError.password} name='password' value={data.password} onChange={handleChange}  withAsterisk leftSection={<IconLock style={{width:rem(18), height:rem(18)}} stroke={1.5}/>} label="Password" placeholder='Set Password'/>
            <Button loading onClick={handleSubmit} variant='filled' autoContrast>Log In</Button>
            <div className='mx-auto'>Dont't have an account <span onClick={()=>{navigate("/signup")}} className='text-bright-sun-400 hover:underline cursor-pointer'>SignUp</span></div>
            <div onClick={open} className='text-bright-sun-400 hover:underline cursor-pointer text-center'>Forgot Password?</div>
    </div>
    <ResetPassword opened={opened} close={close}/>
    </>
  )
}

export default Login;