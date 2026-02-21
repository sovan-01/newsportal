import React, { useContext, useState } from 'react';
import { base_url } from '../../config/config';
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import storeContext from '../../context/storeContext';

const Login = () => {

    const navigate = useNavigate();
    const [loader, setLoader] = useState(false);
    const { dispatch } = useContext(storeContext);

    const [state, setState] = useState({
        email: "",
        password: ''
    })

    const inputHandle = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        })
    }

    const submit = async (e) => {
        e.preventDefault();
        setLoader(true);

        // Only allow admin email
        if (state.email !== 'admin@gmail.com') {
            setLoader(false);
            toast.error('Access denied. Only admin can login here.');
            return;
        }

        try {
            const { data } = await axios.post(`${base_url}/api/login`, state);

            setLoader(false);

            // ✅ CREATE userInfo (VERY IMPORTANT)
            const userInfo = {
                name: 'Sovan Subedi',
                email: state.email,
                role: 'admin'
            };

            // ✅ SAVE CONSISTENT KEYS
            localStorage.setItem('token', data.token);
            localStorage.setItem('newsToken', data.token);
            localStorage.setItem('userInfo', JSON.stringify(userInfo));

            toast.success(data.message);

            // ✅ CORRECT ACTION + PAYLOAD
            dispatch({
                type: "LOGIN_SUCCESS",
                payload: { userInfo, token: data.token }
            });

            navigate('/dashboard');

        } catch (error) {
            setLoader(false);
            toast.error(error.response?.data?.message || 'Login failed');
        }
    }

    return (
        <div className='min-h-screen w-full bg-slate-400 flex items-center justify-center'>
            <div className='bg-white shadow-lg rounded-lg w-[400px]'>
                <div className='p-8'>

                    <div className='flex justify-center mb-8'>
                        <img className='w-[150px]' src="https://i.ibb.co.com/WcB36Jq/mainlogo.png" alt="logo" />
                    </div>

                    <form onSubmit={submit} className='space-y-6'>

                        <div>
                            <label className='block text-md font-medium mb-2'>Email</label>
                            <input
                                value={state.email}
                                onChange={inputHandle}
                                type="email"
                                name='email'
                                className='w-full px-4 py-2 border rounded-md'
                            />
                        </div>

                        <div>
                            <label className='block text-md font-medium mb-2'>Password</label>
                            <input
                                value={state.password}
                                onChange={inputHandle}
                                type="password"
                                name='password'
                                className='w-full px-4 py-2 border rounded-md'
                            />
                        </div>

                        <button
                            type='submit'
                            disabled={loader}
                            className='w-full py-3 bg-blue-600 text-white rounded-md'
                        >
                            {loader ? 'Loading...' : 'Login'}
                        </button>

                    </form>

                    <div className='mt-4 text-center'>
                        <a href='/writer/login' className='text-green-600 hover:underline'>
                            Login as Writer
                        </a>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Login;
