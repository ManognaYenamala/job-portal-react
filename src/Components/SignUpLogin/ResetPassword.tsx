import { Button, Modal, PasswordInput, PinInput, rem, TextInput } from '@mantine/core'
import { IconAt, IconLock } from '@tabler/icons-react';
import React, { useState } from 'react'
import { changePass, sendOtp, verifyOtp } from '../../Services/UserService';
import { signupValidation } from '../../Services/FormValidation';
import { errorNotification, successNotification } from '../../Services/NotificationService';
import { useInterval } from '@mantine/hooks';

const ResetPassword = (props:any) => {
    const [email,setEmail]=useState("");
    const [otpSent,setOtpSent]=useState(false);
    const [otpSending,setotpSending]=useState(false);
    const [verified,setVerified]=useState(false);
    const [passError,setPassError]=useState("");
    const [password,setPassword]=useState("");
    const [resendLoader,setResendLoader]=useState(false);
   
    const [seconds,setSeconds]=useState(60);
    const interval=useInterval(()=>{
      
      if(seconds===0)
      {
        setResendLoader(false);
        setSeconds(60);
        interval.stop();
      }
      else
        setSeconds((s)=>s-1)
      
      },1000);
   
   
   
    const handleverifyOtp=(otp:string)=>{
      verifyOtp(email,otp).then((res)=>{
        console.log(res);
        successNotification("OTP verified","Enter new Password");
        setVerified(true);
      }).catch((err)=>{
        errorNotification("OTP verification failed",err.response.data.errorMessage);
        console.log(err);
      })
    }
    const handleSendOtp=()=>{
        setotpSending(true);
       sendOtp(email).then((res)=>{
            successNotification("OTP sent successfullly","Enter otp to reset");
            setOtpSent(true);
            setotpSending(false);
            setResendLoader(true);
            interval.start();
       }).catch((err)=>{
            console.log(err);
            errorNotification("OTP sending failed",err.response.data.errorMessage);
            setotpSending(false);
       })
    }
    const reSendOtp=()=>{
        if(resendLoader)
            return;
        handleSendOtp();
    }
    const changeEmail=()=>{

        setOtpSent(false);
        setResendLoader(false);
        setSeconds(60);
        setVerified(false);
        interval.stop();
    }
    const handleResetPassword=()=>{
        changePass(email,password).then((res)=>{
          console.log(res);
          successNotification("Password Changed","Login with new password");
          props.close();
        }).catch((err)=>{
          errorNotification("Password Reset failed","Try again");
        })
    }
  return (
    <Modal opened={props.opened} onClose={props.close} title="Reset Password">
        {
            <div className='flex flex-col gap-6'>
                <TextInput size='md' rightSectionWidth={"xl"} rightSection={<Button loading={otpSending && !otpSent} size='xs' className='mr-1' onClick={handleSendOtp} variant='filled' autoContrast disabled={email==="" || otpSent==true}>Send Otp</Button>}  name='email' value={email}  onChange={(e)=>setEmail(e.target.value)}  withAsterisk leftSection={<IconAt style={{width:rem(16),height:rem(16)}}/>} label="Email" placeholder='Enter your email'/>
                {otpSent&& <PinInput onComplete={handleverifyOtp} length={6} className='mx-auto' size='md' gap={"lg"} type="number"/>}
                {otpSent&& <TextInput leftSection={<IconAt size={16}/>} label="OTP" withAsterisk placeholder='Enter OTP'/>}
                {otpSent && !verified && <div className='text-center'>
                  OTP has been sent to your email
                  <div className='flex gap-2'>
                  <Button color='bright-sun.4' fullWidth loading={otpSending} size='' className='mr-1' onClick={reSendOtp} variant='light' autoContrast >{resendLoader?seconds:"Resend Otp"}</Button>
                  <Button fullWidth loading={otpSending} size='' className='mr-1' onClick={changeEmail} variant='filled' autoContrast >Change Email</Button>
                  </div>
                  </div>}
                  {verified && <PasswordInput error={passError} name='password' value={password} onChange={(e)=>{setPassword(e.target.value);setPassError(signupValidation("password",e.target.value))}}  withAsterisk leftSection={<IconLock style={{width:rem(18), height:rem(18)}} stroke={1.5}/>} label="Password" placeholder='Set Password'/>}                 {verified && <Button onClick={handleResetPassword} autoContrast variant='filled'>Change Password</Button> }
            </div>
        }
    </Modal>
  )
}

export default ResetPassword