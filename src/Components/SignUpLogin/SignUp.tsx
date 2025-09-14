import { Anchor, Button, Checkbox, Group, LoadingOverlay, PasswordInput, Radio, RadioGroup, rem, TextInput } from '@mantine/core'
import { IconAt, IconCheck, IconLock, IconX } from '@tabler/icons-react'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../../Services/UserService'

//import FormValidation from '../../Services/FormValidation'
import {signupValidation} from '../../Services/FormValidation';
import { error } from 'console'
import { notifications } from '@mantine/notifications'
import { errorNotification, successNotification } from '../../Services/NotificationService'

const form={
  name:"",
  email:"",
  password:"",
  confirmPassword:"",
  accountType:"APPLICANT",
}
const SignUp = () => {

  const navigate=useNavigate();
  const [data,setData]=useState<{[key:string]:string}>(form);
  const [formError,setFormError]=useState<{[key:string]:string}>(form);
  const [loading,setLoading]=useState(false);
  const handleChange=(event:any)=>{
    if (typeof event === "string") {
    setData(prev => ({ ...prev, accountType: event }));
    return;
  }

  const { name, value } = event.target;

  setData(prev => ({ ...prev, [name]: value }));

  // Always validate current field
  setFormError(prev => ({
    ...prev,
    [name]: signupValidation(name, value)
  }));

  // Password & confirmPassword match check
  if (name === "password" && data.confirmPassword !== "") {
    setFormError(prev => ({
      ...prev,
      confirmPassword:
        data.confirmPassword !== value ? "Passwords donot match" : ""
    }));
  }

  if (name === "confirmPassword") {
    setFormError(prev => ({
      ...prev,
      confirmPassword:
        data.password !== value ? "Passwords donot match" : ""
    }));
  }
  }
  const handleSubmit=()=>{

    
    let valid = true;
  let newFormError: { [key: string]: string } = {};

  for (let key in data) {
    if (key === "accountType") continue;

    if (key !== "confirmPassword") {
      // Run your validation function
      newFormError[key] = signupValidation(key, data[key]) || "";
    } else {
      // Special case for confirmPassword
      newFormError[key] =
        data[key] !== data.password ? "Passwords donot match" : "";
    }

    // If any field has an error, mark form invalid
    if (newFormError[key] !== "") valid = false;
  }

  setFormError(newFormError);

  if (valid) {

    setLoading(true);
    registerUser(data)
      .then((res) => {
        console.log(res);
        
        successNotification("Registration successful","Redirecting to login Page...");
        setTimeout(()=>{
            setLoading(false);
            navigate("/login");
        },4000)

      })
      .catch((err) => {
        setLoading(false);
        errorNotification("Registration failed",err.response.data.errorMessage);
        
        console.log(err.response?.data)});
  }
    
  }


  return (<>
    <LoadingOverlay visible={loading}
          overlayProps={{radius:'sm',blur:2}}
          zIndex={1000}
          className='translate-x-1/2'
          loaderProps={{color:"bright-sun.4",type:"bars"}}
        />
    <div className='w-1/2 px-20 flex flex-col justify-center gap-3'>
        <div className='text-2xl font-semibold '>Create account</div>
        <TextInput error={formError.name} name='name' value={data.name} onChange={handleChange} withAsterisk label="Full Name" placeholder='Enter your name' />
        <TextInput error={formError.email} name='email' value={data.email} onChange={handleChange} withAsterisk leftSection={<IconAt style={{width:rem(16),height:rem(16)}}/>} label="Email" placeholder='Enter your email'/>
        <PasswordInput error={formError.password} name='password' value={data.password} onChange={handleChange} withAsterisk leftSection={<IconLock style={{width:rem(18), height:rem(18)}} stroke={1.5}/>} label="Password" placeholder='Set Password'/>
        <PasswordInput error={formError.confirmPassword} name='confirmPassword' value={data.confirmPassword} onChange={handleChange} withAsterisk leftSection={<IconLock style={{width:rem(18), height:rem(18)}} stroke={1.5}/>} label="Confirm Password" placeholder='ConfirmPassword'/>
        <RadioGroup
          
          value={data.accountType}
          onChange={handleChange}
          label="You are ?"
        >
          <Group mt={"xs"} >
            <Radio  className='hover:bg-mine-shaft-900 py-4 px-6 border border-mine-shaft-800 rounded-lg has-[:checked]:border-bright-sun-400 has-[:checked]:bg-bright-sun-400/5' autoContrast value={"APPLICANT"} label="Applicant"/>
            <Radio className='hover:bg-mine-shaft-900 py-4 px-6 border border-mine-shaft-800 rounded-lg has-[:checked]:border-bright-sun-400 has-[:checked]:bg-bright-sun-400/5' autoContrast value={"EMPLOYER"} label="Employer"/>
          </Group>
        </RadioGroup>
        <Checkbox autoContrast label={<>I accept {''} <Anchor> terms & conditions</Anchor></>} />
        <Button onClick={handleSubmit} variant='filled' autoContrast>SignUp</Button>
        <div className='mx-auto'>Have an account <span onClick={()=>(navigate("/login"),setFormError(form),setData(form))}  className='text-bright-sun-400 hover:underline cursor-pointer'>Login</span></div>
    </div>
    </>
  )
}

export default SignUp