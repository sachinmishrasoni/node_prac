import { Box, Button, Stack, TextField } from '@mui/material'
import React, { useContext, useState } from 'react'
import { AppDataContext } from '../../../Context/AppDataProvider';
import { useNavigate } from 'react-router-dom';

const LogInForm = () => {
    const { dispatch } = useContext(AppDataContext);
    const [logInFormData, setLogInFormData] = useState({
        email: '',
        password: ''
    })
    const navigate = useNavigate();

    const inputHandler = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setLogInFormData({ ...logInFormData, [name]: value })
    }

    const LogInButton = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/users/signin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(logInFormData)
            });
            const res_result = await response.json()
            console.log(res_result)
            if(response.ok){
                setLogInFormData({email: '', password: ''});
                dispatch({ type: 'USERDIALOGHANDLER', payload: false });
                navigate('/');
            }
        } catch (error) {
            console.log('Log In Error',error)
        }
    }
    return (
        <>
            <Box>
                <Stack>
                    <TextField
                        id='email'
                        name='email'
                        type='email'
                        label='Email'
                        placeholder='Email'
                        autoComplete='nope'
                        color='secondary'
                        margin='dense'
                        required
                        fullWidth
                        onChange={inputHandler}
                    />
                    <TextField
                        id='password'
                        name='password'
                        type='password'
                        label='Password'
                        placeholder='Password'
                        autoComplete='nope'
                        color='secondary'
                        margin='dense'
                        required
                        fullWidth
                        onChange={inputHandler}
                    />
                </Stack>
                <Button
                    color='secondary'
                    variant='contained'
                    fullWidth
                    onClick={LogInButton}
                >Log In</Button>
            </Box>
        </>
    )
}

export default LogInForm