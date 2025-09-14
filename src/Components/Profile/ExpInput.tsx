import React, { useEffect, useState } from 'react'
import SelectInput from './SelectInput'
import { fields } from '../../Data/PostJob'
import { Button, Checkbox, Textarea } from '@mantine/core';
import { MonthPickerInput } from '@mantine/dates';
import { useDispatch, useSelector } from 'react-redux';
import { isNotEmpty, useForm } from '@mantine/form';
import { changeProfile } from '../../Slices/ProfileSlice';
import { successNotification } from '../../Services/NotificationService';

const ExpInput = (props:any) => {

    const dispatch=useDispatch();
    const handleSave=()=>{
        form.validate();
        if(!form.isValid())
        {
            return;
        }
        let exp=[...profile.experiences];
        if(props.add) {
            exp.push(form.getValues());
            exp[exp.length-1].startDate=exp[exp.length-1].startDate.toISOString();
            exp[exp.length-1].startDate=exp[exp.length-1].endDate.toISOString();
        }
        else {
            exp[props.index]=form.getValues();
            exp[exp.length-1].startDate=exp[exp.length-1].startDate.toISOString();
            exp[exp.length-1].startDate=exp[exp.length-1].endDate.toISOString();
        }
        let updatedProfile={...profile,experiences:exp};
        props.setEdit(false);
        dispatch(changeProfile(updatedProfile));
        successNotification("Success",`Experience ${props.add?"Added":"Updated"}`);
    }

    const profile=useSelector((state:any)=>state.profile);
    const [desc,setDesc]=useState("As a Software Engineer at Google, I specialize in building scalable and high-performance applications. My expertise lies in integrating front-end and back-end technologies to deliver seamless user experiences.");
    
    useEffect(()=>{
        if(!props.add)form.setValues({title:props.title,company:props.company,location:props.location,description:props.description
            ,startDate:new Date(props.startDate),endDate:new Date(props.endDate),working:props.working
        })
    },[])
    const form=useForm({
        mode:'controlled',
        validateInputOnChange:true,
        initialValues:{
            title:'',
            company:'',
            location:'',
            description:'',
            startDate:new Date(), 
            endDate:new Date(),
            working:false,   
        },
        validate:{
            title:isNotEmpty("Title is required"),
            company:isNotEmpty("Company is required"),
            location:isNotEmpty("Title is required"),
            description:isNotEmpty("Title is required"),
        }
    })
 
    return (
    <div className='flex flex-col gap-3'>
        <div className='text-lg font-semibold'>{props.add?"Add":"Edit"} Experience</div>
        <div className='flex  gap-10 [&>*]:w-1/2'>
                      <SelectInput form={form} name="title" {...fields[0]}/>
                      <SelectInput form={form} name="company" {...fields[1]}/>
                      <SelectInput form={form} name="location"  {...fields[4]}/>
        </div>
        <Textarea {...form.getInputProps('description')} label="Summary" autosize minRows={3} placeholder='Enter summary..' value={desc} onChange={(event)=>setDesc(event.currentTarget.value)}/>
        <div className='flex  gap-10 [&>*]:w-1/2'>
            <MonthPickerInput
                {...form.getInputProps("startDate")}
                label="Start Date"
                placeholder='Pick Date'
                maxDate={form.getValues().endDate || undefined}
            />
            <MonthPickerInput
            {...form.getInputProps("endDate")}
                disabled={form.getValues().working}
                label="End Date"
                placeholder='Pick Date'
                maxDate={new Date()}
                minDate={form.getValues().startDate|| undefined}
            />
        </div>
        <Checkbox {...form.getInputProps("working")} checked={form.getValues().working} onChange={(event)=>form.setFieldValue("working",event.currentTarget.checked)} autoContrast label={"Currently working here"}/>
        <div className='flex gap-5'>
        <Button onClick={handleSave} color='green.8' variant="light" >Save</Button>
        <Button onClick={()=>props.setEdit(false)} color='red.8' variant="light" >Cancel</Button>
        </div>
    </div>
  )
}

export default ExpInput