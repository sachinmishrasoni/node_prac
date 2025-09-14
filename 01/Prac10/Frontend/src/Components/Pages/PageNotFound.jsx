import { Box, Button, Paper, Typography } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const PageNotFound = () => {
    const navigate = useNavigate();
    return (
        <>
            <Box sx={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#C9D7DD'
            }}>
                <Paper sx={{
                    minWidth: 400,
                    maxWidth: 500,
                    p: 5,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '15px',
                    backgroundColor: '#C9D7DD',
                    boxShadow: '1px 3px 10px rgba(0,0,0,0.5), -3px -5px 15px rgba(255,255,255,0.8)'
                }}>
                    <Typography variant='h3' fontWeight={'bold'}>404</Typography>
                    <Typography variant='h3'>Page Not Found.</Typography>
                    <Typography variant='body1' textAlign={'center'}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit nihil ipsum sed! Tenetur, quis harum repellendus quae architecto culpa neque.</Typography>

                    <Button variant='contained' size='small' sx={{mt: 1}} onClick={() => navigate('/')}>Go to Home</Button>
                </Paper>
            </Box>
        </>
    )
}

export default PageNotFound