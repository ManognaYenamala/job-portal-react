import axios from 'axios';
import { error } from 'console';
const base_url="http://localhost:8080/profiles/";

const getProfile=async(id:number)=>{

    return axios.post(`${base_url}get/${id}`)
    .then(result=>result.data)
    .catch(error=>{throw error;});
}
const updateProfile=async(profile:any)=>{

    return axios.post(`${base_url}update`,profile)
    .then(res=>res.data)
    .catch(error=>{throw error;});
}

export {getProfile,updateProfile};