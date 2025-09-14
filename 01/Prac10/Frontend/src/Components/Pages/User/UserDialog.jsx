import { Close } from '@mui/icons-material'
import { Dialog,  DialogContent, IconButton, Stack, Typography } from '@mui/material'
import React, { useContext, } from 'react'
import LogInForm from './LogInForm'
import SignUpForm from './SignUpForm'
import { AppDataContext } from '../../../Context/AppDataProvider'

const UserDialog = () => {
    const { state, dispatch } = useContext(AppDataContext);
    const { isLogInBoxActive, isUserDialogOpen } = state;
    return (
        <>
            <Dialog
                open={isUserDialogOpen}
                sx={{
                    '& .MuiDialog-paper': {
                        minWidth: 350,
                        maxWidth: 500
                    }
                }}
            >
                <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'} px={3} pt={3}>
                    <Typography variant='h5' sx={{
                        position: 'relative',
                        fontWeight: 'bold',
                        '&::before': {
                            content: '""',
                            width: '100%',
                            height: 3,
                            backgroundColor: 'secondary.main',
                            borderRadius: '10px',
                            position: 'absolute',
                            bottom: 0,
                            left: 15
                        },
                        '&::first-letter': {
                            fontWeight: 'bold',
                            fontSize: '1.8rem',
                            color: 'secondary.main'
                        }
                    }}>{isLogInBoxActive? 'Log In': 'Sign Up'}</Typography>
                    <IconButton onClick={() => dispatch({type: 'USERDIALOGHANDLER', payload: false})}>
                        <Close fontSize='small' />
                    </IconButton>
                </Stack>
                <DialogContent>
                    {
                        isLogInBoxActive
                            ? <LogInForm />
                            : <SignUpForm />
                    }
                    {/* Message */}
                    <Stack direction={'row'} justifyContent={'center'} mt={1.5}>
                        <Typography variant='caption'>{isLogInBoxActive? 'New User for': 'Already User Register'}</Typography>
                        <Typography
                            variant='caption'
                            sx={{
                                ml: 0.5,
                                px: 0.6,
                                color: 'white',
                                backgroundColor: 'secondary.main',
                                borderRadius: '15px',
                                cursor: 'pointer',
                                userSelect: 'none',
                                '&:hover': {
                                    backgroundColor: 'secondary.light',
                                    color: 'black',
                                }
                            }}
                            onClick={() => dispatch({type: 'LOGINBOXHANDL', payload: !isLogInBoxActive})}
                        >{isLogInBoxActive? 'Sign Up': 'Log In'}</Typography>
                    </Stack>
                </DialogContent>
            </Dialog>
        </>
    )
}

export default UserDialog;