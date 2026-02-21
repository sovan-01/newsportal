import React, { useContext, useEffect, useState } from 'react';
import { FaImage } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import storeContext from './../../context/storeContext';
import { base_url } from '../../config/config';
import axios from 'axios' 
import toast from 'react-hot-toast'

const Profile = () => {
    const navigate = useNavigate();
    const { store } = useContext(storeContext)
     
    const [name, setName] = useState("")
    const [email, setEmail] =  useState("")
    const [category, setCategory] = useState("")
    const [image, setImage] =  useState(null)
    const [message, setMessage] = useState("")
    const [imageUrl, setImageUrl] = useState("") // Current Image 

    const [oldPassword, setOldPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [passwordError, setPasswordError] = useState("")

useEffect(() => {
    // Load profile from store/localStorage
    if (store?.userInfo) {
        setName(store.userInfo.name || '')
        setEmail(store.userInfo.email || '')
        setCategory(store.userInfo.category || 'Technology')
        setImageUrl(store.userInfo.image || 'https://via.placeholder.com/150')
    }
}, [store?.userInfo])


    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setImage(file)
            // Show preview of selected image
            const reader = new FileReader()
            reader.onload = (e) => {
                setImageUrl(e.target.result)
            }
            reader.readAsDataURL(file)
        }
    } 


    /// Handle Profile Update
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const token = store.token || localStorage.getItem('token') || localStorage.getItem('newsToken')
            const userId = store.userInfo?.id || store.userInfo?._id

            const { data } = await axios.put(`${base_url}/api/update-profile/${userId}`, {
                name,
                email,
                category
            }, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            // Update local storage and context
            const updatedUserInfo = {
                ...store.userInfo,
                name,
                email,
                category,
                image: imageUrl
            }

            localStorage.setItem('userInfo', JSON.stringify(updatedUserInfo))

            // Update context if dispatch is available
            if (store.dispatch) {
                store.dispatch({
                    type: 'UPDATE_USER_INFO',
                    payload: updatedUserInfo
                })
            }

            toast.success('Profile updated successfully')
            setMessage("Profile Updated Successfully")

            // Redirect to dashboard after successful update
            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);
        } catch (error) {
            console.log('Profile update error:', error)
            toast.error(error.response?.data?.message || 'Failed to update profile')
            setMessage("Failed to update profile")
        }
    }



    // Handle Password update 
    const handlePasswordChange =  async (e) => {
        e.preventDefault();
        //Validate Input
        if (!oldPassword || !newPassword) {
            setPasswordError("Please fill in both password fields");
            return;
        }
        if (newPassword.length < 6) {
            setPasswordError("New password must be at least 6 characters long");
            return;
        }

        try {
            const response = await axios.post(`${base_url}/api/change-password`,{oldPassword,newPassword},
                 {
                headers: {
                    'Authorization' : `Bearer ${store.token}`
                }
            });
            toast.success("Password Updaetd successfully");
            setOldPassword("")
            setNewPassword("")
            setPasswordError("")
        } catch (error) {
            toast.error(error.response.data.message)
            setPasswordError("Failed to update password")
        } 
    }

    return (
<div className='w-full grid grid-cols-1 lg:grid-cols-2 gap-2 mt-5'>
    
    <div className='bg-white p-6 rounded-lg flex items-center shadow-md'>
        <div className='flex-shrink-0'>
            <div className='relative'>
                {
                    imageUrl ? ( 
                        <div className='relative'>
                            <img src={imageUrl} alt="Profile" className='w-[150px] h-[150px] rounded-full object-cover'/>
                            <label htmlFor="img" className='absolute inset-0 w-[150px] h-[150px] flex flex-col justify-center items-center rounded-full bg-black bg-opacity-50 text-white cursor-pointer opacity-0 hover:opacity-100 transition-opacity duration-300'>
                                <FaImage className='text-2xl' />
                                <span className='mt-1 text-sm'>Change</span>
                            </label>
                        </div>
                    ) : (
                    <label htmlFor="img" className='w-[150px] h-[150px] flex flex-col justify-center items-center rounded-full bg-gray-200 border-2 border-dashed border-gray-300 text-gray-600 cursor-pointer hover:bg-gray-300 transition duration-300'>
                        <FaImage className='text-4xl' />
                        <span className='mt-2'>Select Image</span>
                    </label>
                    )
                }  
                <input type="file" id='img' className='hidden' accept='image/*' onChange={handleFileChange} />
            </div> 
        </div>

        <div className='ml-6 text-gray-700 flex flex-col space-y-2'>
            <label htmlFor="name" className='text-md font-medium text-gray-600'>Name: </label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className='text-xl font-semibold' placeholder="Name" />
         
            <label htmlFor="email" className='text-md font-medium text-gray-600'>Email: </label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className='text-xl font-semibold' placeholder="Email" />
             
            <label htmlFor="category" className='text-md font-medium text-gray-600'>Category: </label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className='text-xl font-semibold p-2 border rounded'>
                <option value="Technology">Technology</option>
                <option value="Sports">Sports</option>
                <option value="Health">Health</option>
                <option value="Business">Business</option>
                <option value="Travel">Travel</option>
                <option value="Education">Education</option>
                <option value="International">International</option>
            </select>

        <form onSubmit={handleSubmit}>
            <div className='mt-6'>
                <button type='submit' className='w-full px-4 py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-800 transition duration-300'>Update Profile</button> 
            </div>
        </form>
        {message && <p className='text-center mt-4'>{message}</p>}
        </div> 
    </div>


<div className='bg-white p-6 rounded-lg shadow-md text-gray-700'>
  <h2 className='text-lg font-bold text-center mb-5'>Change Password</h2>
  <form onSubmit={handlePasswordChange}>
    <div className='space-y-4'>
        <div>
            <label htmlFor="old_password" className='block text-md font-semibold text-gray-600'>Old Password </label>
            <input type="password" id='old_password' name='old_password' value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} placeholder='Enter Old Passowrd' className='w-full px-3 py-2 mt-2 border border-gray-400 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition duration-300' />
        </div>


        <div>
            <label htmlFor="new_password" className='block text-md font-semibold text-gray-600'>New Password </label>
            <input type="password" id='new_password' name='new_password' placeholder='Enter New Passowrd' value={newPassword} onChange={(e) => setNewPassword(e.target.value)}  className='w-full px-3 py-2 mt-2 border border-gray-400 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition duration-300' />
        </div> 
    </div>
    {passwordError && <p className='text-center mt-4'>{passwordError}</p>}
    <div className='mt-6'>
        <button type='submit' className='w-full px-4 py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-800 transition duration-300'>
            Change Password
        </button>

    </div>

  </form>

</div>

    
</div>
    );
};

export default Profile;
