import { Box, Button, TextField } from '@mui/material'
import React, { useContext, useState } from 'react'
import { AppDataContext } from '../../../Context/AppDataProvider';

const SignUpForm = () => {
    const { dispatch } = useContext(AppDataContext);
    const [userFormData, setUserFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        password: ''
    });

    const inputHandler = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setUserFormData({ ...userFormData, [name]: value });
    }

    const SignUpButton = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/users/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userFormData)
            })

            const res_data = await response.json();
            console.log(res_data)
            if (response.ok) {
                setUserFormData({ name: '', email: '', mobile: '', password: '' });
                dispatch({type: 'LOGINBOXHANDL', payload: true})
                // dispatch({ type: 'USERDIALOGHANDLER', payload: false })
            }
        } catch (error) {
            console.log('Some error from server.')
        }

    }
    return (
        <>
            <form>
                <Box>
                    <TextField
                        id='name'
                        label='Name'
                        name='name'
                        color='secondary'
                        margin='dense'
                        autoComplete='nope'
                        required
                        fullWidth
                        placeholder='Enter your Full Name'
                        onChange={inputHandler}
                    />
                    <TextField
                        id='email'
                        type='email'
                        label='Email'
                        name='email'
                        color='secondary'
                        margin='dense'
                        autoComplete='nope'
                        required
                        fullWidth
                        placeholder='Enter your Email'
                        onChange={inputHandler}
                    />
                    <TextField
                        id='mobile'
                        label='Mobile No'
                        name='mobile'
                        color='secondary'
                        margin='dense'
                        autoComplete='nope'
                        required
                        fullWidth
                        placeholder='Enter your Mobile No'
                        onChange={inputHandler}
                    />
                    <TextField
                        id='password'
                        type='password'
                        label='Create Password'
                        name='password'
                        color='secondary'
                        margin='dense'
                        required
                        fullWidth
                        placeholder='Create Password'
                        onChange={inputHandler}
                    />
                    <Button
                        variant='contained'
                        color='secondary'
                        fullWidth
                        sx={{ mt: 0.5 }}
                        onClick={SignUpButton}
                    >Sign Up</Button>
                </Box>
            </form>
        </>
    )
}

export default SignUpForm