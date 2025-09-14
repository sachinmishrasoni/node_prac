import { AppBar, Box, Button, List, ListItemButton, Toolbar, Typography } from '@mui/material'
import React, { useContext, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import UserDialog from '../User/UserDialog';
import { AppDataContext } from '../../../Context/AppDataProvider';

const Layout = ({ children }) => {
    const navigate = useNavigate();
    const { state, dispatch } = useContext(AppDataContext);
    const { isUserDialogOpen } = state;
    // const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);
    return (
        <>
            <AppBar position='static' sx={{
                backgroundColor: 'secondary.main'
            }}>
                <Toolbar>
                    <Box flexGrow={1}>
                        <Typography variant='h5' fontWeight={600} sx={{
                            '&::first-letter': {
                                color: 'black',
                                fontSize: '2rem',
                                fontWeight: 'bold'
                            }
                        }}>Xprety</Typography>
                    </Box>

                    <Box flexGrow={1}>
                        <List sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 2,
                            '& a': {
                                textDecoration: 'none',
                                color: 'inherit',
                                position: 'relative',
                            },
                            '& .MuiButtonBase-root': {
                                borderRadius: 5,
                            },
                            '& a.active .MuiButtonBase-root': {
                                backgroundColor: 'secondary.light',
                            },
                            '& a::before': {
                                content: '""',
                                position: 'absolute',
                                left: '50%',
                                bottom: '0%',
                                transform: 'translateX(-50%)',
                                width: '0%',
                                height: '3px',
                                backgroundColor: 'black',
                                borderRadius: '5px 5px 0 0',
                                zIndex: 1,
                            },
                            // '& a:not(.active):hover::before': {
                            //     width: '50%',
                            //     opacity: '0.3',
                            //     transition: 'all 0.3s ease-in'
                            // },
                            '& a.active::before': {
                                width: '50%',
                                animation: 'mywidth 0.3s ease-in'
                            }
                        }}>
                            <NavLink to={'/'}><ListItemButton>Home</ListItemButton></NavLink>
                            <NavLink to={'/services'}><ListItemButton>Services</ListItemButton></NavLink>
                            <NavLink to={'/contact'}><ListItemButton>Contact</ListItemButton></NavLink>
                            <NavLink to={'/about'}><ListItemButton>About</ListItemButton></NavLink>
                        </List>
                    </Box>

                    <Box ml={2} >
                        <Button
                            color='secondary'
                            variant='contained'
                            sx={{
                                borderRadius: 5,
                                fontSize: '0.7rem',
                                backgroundColor: 'secondary.dark'
                            }}
                            onClick={() => dispatch({type: 'USERDIALOGHANDLER', payload: true})}
                        >Log In</Button>
                    </Box>
                </Toolbar>
            </AppBar>
            <Box bgcolor={'#C9D7DD'} sx={{ minHeight: 'calc(100vh - 65px)' }}>
                {children}
            </Box>
            <Box component={'footer'} sx={{ p: 2, backgroundColor: '#040D12', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Typography fontSize={'0.9rem'}>Footer</Typography>
            </Box>

            {/* User Log In or Sign Up compo */}
            <UserDialog />
        </>
    )
}

export default Layout