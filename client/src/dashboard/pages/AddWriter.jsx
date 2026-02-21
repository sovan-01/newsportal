import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { base_url } from '../../config/config';
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import storeContext from '../../context/storeContext';

const AddWriter = () => {


    const [loader, setLoader] = useState(false);

    const navigate = useNavigate()
    const { store } = useContext(storeContext)

    const [state, setState] = useState({
        name: "",
        email: "",
        role: "",
        category: ""
    })
   console.log(state)

    const inputHandle = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        })
    }

    const submit = async (e) => {
        e.preventDefault() 
        console.log('Submitting writer:', state)
        
        try {
            setLoader(true)
            const token = store.token || localStorage.getItem('token') || localStorage.getItem('newsToken')
            console.log('Using token:', token)
            
            const { data } = await axios.post(`${base_url}/api/writer/add`, state, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            })
            
            console.log('Writer saved to MongoDB:', data)
            setLoader(false) 
            toast.success(data.message)
            navigate('/dashboard/writers') 
        } catch (error) {
            setLoader(false)
            console.log('MongoDB save failed:', error)
            const message = error.response?.data?.message || 'Failed to add writer'
            toast.error(message)
        }
    }


    return (
<div className='h-full'>
    <div className='flex justify-between px-6 py-6 mb-6 mt-4'>
        <h2 className='text-3xl font-bold text-gray-800 ml-2'>Add Writers</h2>
        <Link className='px-6 py-3 bg-blue-500 rounded-md text-white hover:bg-blue-800 mr-2' to='/dashboard/writers'>
        Writers
        </Link> 
    </div>

<div className='bg-white rounded-lg shadow-md p-6'>
    <form onSubmit={submit}>
        <div className='grid grid-cols-2 gap-x-8 mb-3'>
            
            <div className='flex flex-col gap-y-2'>
            <label htmlFor="name" className='text-md font-semibold text-gray-600'>Name</label>
            <input onChange={inputHandle} value={state.name} required type="text" placeholder='Name' name='name' className='px-3 py-2 rounded-md outline-0 border border-gray-300 focus:border-blue-500 h-10' id='name' /> 
            </div>
 
            <div className='flex flex-col gap-y-2'>
            <label htmlFor="name" className='text-md font-semibold text-gray-600'>Category</label>
            <select  onChange={inputHandle} value={state.category} required name="category" id='category' className='px-3 py-2 rounded-md outline-0 border border-gray-300 focus:border-blue-500 h-10'>
            <option value="">--- Select Category ---</option>
            <option value="Education">Education</option>
            <option value="Travel">Travel</option>
            <option value="Health">Health</option>
            <option value="International">International</option>
            <option value="Sports">Sports</option>
            <option value="Technology">Technology</option>
            <option value="Business">Business</option>
            </select> 
            </div> 
        </div> 

    <div className='grid grid-cols-2 gap-x-8 mb-3'>
        
        <div className='flex flex-col gap-y-2'>
        <label htmlFor="email" className='text-md font-semibold text-gray-600'>Email</label>
        <input onChange={inputHandle} value={state.email} required type="email" placeholder='Email' name='email' className='px-3 py-2 rounded-md outline-0 border border-gray-300 focus:border-blue-500 h-10' id='email' /> 
        </div>

        <div className='flex flex-col gap-y-2'>
        <label htmlFor="role" className='text-md font-semibold text-gray-600'>Role</label>
        <select onChange={inputHandle} value={state.role} required name="role" id='role' className='px-3 py-2 rounded-md outline-0 border border-gray-300 focus:border-blue-500 h-10'>
        <option value="">--- Select Role ---</option>
        <option value="admin">Admin</option>
        <option value="writer">Writer</option>
        </select> 
        </div> 
    </div>

    <div className='mt-4'>
        <button disabled={loader} className='px-3 py-[6px] bg-blue-500 rounded-md text-white hover:bg-blue-800'>
        {loader ? 'Loading...' : 'Add Writer'}
        </button>

    </div>

    </form>

</div>

    
</div>
    );
};

export default AddWriter;