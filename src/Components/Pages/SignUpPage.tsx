import { Button, Divider } from '@mantine/core'
import { IconBriefcase } from '@tabler/icons-react'
import React from 'react'
import SignUp from '../SignUpLogin/SignUp'
import Login from '../SignUpLogin/Login'
import { useLocation, useNavigate } from 'react-router-dom'

const SignUpPage = () => {
    const location=useLocation();
    const navigate=useNavigate();
  return (
    <div className="relative min-h-[100vh] bg-mine-shaft-950 font-['poppins'] p-4  overflow-hidden">
        <Button className="!absolute left-7 z-10 top-7" onClick={()=>navigate("/")} color='bright-sun.4' variant='light' >Home</Button>
      
        <div className={`transition-all duration-1000 ease-in-out w-[100vm] h-[100vh] flex [&>*]:flex-shrink-0 ${location.pathname=="/signup"?"-translate-x-1/2":"translate-x-0"}`}>
                <Login/>

                <div className={`transition-all duration-1000 ease-in-out w-1/2 h-full ${location.pathname=="/signup"?"rounded-r-[200px]":"rounded-l-[200px]"}  bg-mine-shaft-900 flex flex-col items-center justify-center gap-5`}>
                    <div className=' flex gap-3 items-center text-bright-sun-400'>
                        <IconBriefcase className='h-16 w-16' stroke={2.5}/> 
                        <div className='text-6xl font-semibold'>HireMe</div>
                    </div>
                    <div className='font-semibold text-2xl text-mine-shaft-200'>Find the job made for you</div>
                </div>
                <SignUp/>
        </div>
            
    
    
    </div>
  )
}

export default SignUpPage