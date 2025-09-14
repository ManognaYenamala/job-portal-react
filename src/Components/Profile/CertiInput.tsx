import React, { useState } from 'react'
import SelectInput from './SelectInput'
import { fields } from '../../Data/PostJob'
import { Button, Checkbox, Textarea, TextInput } from '@mantine/core';
import { MonthPickerInput } from '@mantine/dates';
import { stringify } from 'querystring';
import { isNotEmpty, useForm } from '@mantine/form';
import { useDispatch, useSelector } from 'react-redux';
import { changeProfile } from '../../Slices/ProfileSlice';
import { successNotification } from '../../Services/NotificationService';

const CertiInput = (props:any) => {

    const [issueDate,setIssueDate]=useState<string|null>(null);
    const profile=useSelector((state:any)=>state.profile);
    const dispatch=useDispatch();
    const form=useForm({
            mode:'controlled',
            validateInputOnChange:true,
            initialValues:{
                name:'',
                issuer:'',
                issueDate:new Date(), 
                certificateId:'',  
            },
            validate:{
                name:isNotEmpty("Title is required"),
                issuer:isNotEmpty("Issuer is required"),
                issueDate:isNotEmpty("Issue Date is required"),
                certificateId:isNotEmpty("Certificate Id is required"),
            }
        })
        const handleSave=()=>{
                form.validate();
                if(!form.isValid())return;
                let certi=[...profile.certifications];
                certi.push(form.getValues());
                certi[certi.length-1].issueDate=certi[certi.length-1].issueDate.toISOString();
                let updatedProfile={...profile,certifications:certi};
                props.setEdit(false);
                dispatch(changeProfile(updatedProfile));
                successNotification("Success","Certificate added successfully");
        }
    
return (
    <div className='flex flex-col gap-3'>
        <div className='text-lg font-semibold'>Add Certificate</div>
        <div className='flex  gap-10 [&>*]:w-1/2'>
            <TextInput {...form.getInputProps("name")} label="Title" withAsterisk placeholder='Enter certificate title'/>
            <SelectInput form={form} name="issuer" {...fields[1]}/>
        </div>
        <div className='flex  gap-10 [&>*]:w-1/2'>
            <MonthPickerInput
                            {...form.getInputProps("issueDate")}
                            label="Start Date"
                            placeholder='Pick Date'
                            value={issueDate}
                            onChange={setIssueDate}
                            
                        />
            <TextInput {...form.getInputProps("certificateId")} label="Certificate ID" withAsterisk placeholder='Enter ID'/>
        </div>

        <div className='flex gap-5'>
                <Button onClick={handleSave} color='green.8' variant="light" >Save</Button>
                <Button onClick={()=>props.setEdit(false)} color='red.8' variant="light" >Cancel</Button>
        </div>
    </div>
  )
}

export default CertiInput