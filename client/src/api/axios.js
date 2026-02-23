import axios from 'axios'
import { toast } from 'react-toastify';

const API=axios.create({
    baseURL:'http://localhost:5000/api',
    withCredentials:true,
});
//Request Intercept 
API.interceptors.request.use((req)=>{
    const user=JSON.parse(localStorage.getItem('user'))
     if (user?.token) {
    req.headers.Authorization = `Bearer ${user.token}`;
  }
    return req;
});
//Response   Intercepter   
API.interceptors.response.use(
    (response)=>response,
    (error)=>{
        const message=
        error.response?.data?.message||
        error.message||
        'Something Went Wrong'

        toast.error(message)

        return Promise.reject(error)
    }
);

export default API