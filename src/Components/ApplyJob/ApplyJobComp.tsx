import { Button, CheckIcon, Divider, FileInput, NumberInput, Textarea, TextInput ,Notification, rem, LoadingOverlay} from '@mantine/core'
import { IconCheck, IconPaperclip } from '@tabler/icons-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const ApplyJobComp = () => {
    const [preview,setPreview]=useState(false);
    const [submit,setSubmit]=useState(false);
    const [second,setSecond]=useState(5);
    const navigate=useNavigate();
    const handleSubmit=()=>{
        setSubmit(true);
        let x=5;
        setInterval(()=>{
            x--;
            setSecond(x);
            if(x==0)
            {
                 navigate("/find-jobs");
                 window.scrollTo({top:0,behavior:"smooth"})
            }
               
        },1000)
    }
    const handlePreview=()=>{
        setPreview(!preview);
        window.scrollTo({top:0,behavior:"smooth"})
    }
  return (<div>
    <div className='w-2/3 mx-auto'>
    <LoadingOverlay className='!fixed '
        visible={submit}
        zIndex={1000}
        overlayProps={{radius:'sm', blur:2}}
        loaderProps={{color:'bright-sun.4', type:'bars'}}
    />
        <div className='flex justify-between '>
            <div className='flex gap-2 items-center'>
            <div className='p-3 bg-mine-shaft-800 rounded-lg'>
                <img className='h-14' src={`google.jpg`} alt="" />
            </div>
            <div>
                <div className='font-semibold'>SDE - II</div>
                <div className='text-lh text-mine-shaft-300 '> Google &bull;3 days ago &bull; 100 Applicants</div>
            </div>
            </div>
        </div>
        <Divider my={"xl"}/>
        <div className='text-xl font-semibold mb-5'>Submit your application</div>
        <div className='flex flex-col gap-5'>
            <div className='flex gap-10 [&>*]:w-1/2'>
                <TextInput readOnly={preview} variant={preview?"unstyled":"default"} className='$[preview?"text-mine-shaft-300 font-semibold":]' withAsterisk label="Full Name" placeholder="Enter Full Name"/>
                <TextInput readOnly={preview} variant={preview?"unstyled":"default"} className='$[preview?"text-mine-shaft-300 font-semibold":]' withAsterisk label="Email" placeholder="Enter email"/>
            </div>
            <div className='flex gap-10 [&>*]:w-1/2'>
                <NumberInput readOnly={preview} variant={preview?"unstyled":"default"} className='$[preview?"text-mine-shaft-300 font-semibold":]' withAsterisk label="Mobile Number" placeholder="Enter mobile number" hideControls min={0} max={9999999999} clampBehavior='strict'/>
                <TextInput readOnly={preview} variant={preview?"unstyled":"default"} className='$[preview?"text-mine-shaft-300 font-semibold":]' withAsterisk label="Personal website" placeholder="Enter url"/>
            </div>
            <FileInput  readOnly={preview} variant={preview?"unstyled":"default"} className='$[preview?"text-mine-shaft-300 font-semibold":]'
            withAsterisk
            leftSection={<IconPaperclip stroke={1.5}/>}
            label="Attach your Resume"
            placeholder="Your Resume"

            />
            <Textarea readOnly={preview} variant={preview?"unstyled":"default"} className='$[preview?"text-mine-shaft-300 font-semibold":]' withAsterisk placeholder='Type something about yourself...' label='Cover Letter' minRows={4}/>
            {!preview && <Button onClick={handlePreview} color='bright-sun.4' variant='light'>Preview</Button>}
            {
                preview && <div className='flex gap-10 [&>*]:w-1/2'>
                    <Button fullWidth onClick={handlePreview} color='bright-sun.4' variant='light'>Edit</Button>
                    <Button fullWidth onClick={handleSubmit} color='bright-sun.4' variant='light'>Submit</Button>
                </div>
            }
        </div>
    </div>
    <Notification className={`z-[1001] !border-bright-sun-400 !fixed top-0  left-[35%] transition duration-300 ease-in-out ${submit?"translate-y-0":"-translate-y-20"}`} icon={<IconCheck style={{width:rem(20) , height:rem(20)}}/>} color="teal" withBorder title="Application submitted successfully" mt="md" withCloseButton={false}> Redirecting to Find Jobs in {second} seconds...</Notification>
    </div>
  )
}

export default ApplyJobComp