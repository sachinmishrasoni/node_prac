import React from 'react';
import { Box, Button, Container, Grid, Stack, TextField, Typography } from '@mui/material';
import Layout from './Layout/Layout';
import ContactImg from '../../assets/contact.png';

const Contact = () => {

    return (
        <>
            <Layout>
                <Container sx={{
                    py: 3
                }}>
                    <Box mb={2}>
                        <Stack direction={'row'} justifyContent={'center'} mb={2}>
                            <Typography variant='h4' fontWeight={600} textAlign={'center'} sx={{
                                display: 'inline-block',
                                position: 'relative',
                                p: 1,
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    width: '25px',
                                    height: '25px',
                                    border: '3px solid black',
                                    borderColor: 'secondary.main',
                                    borderWidth: '0 0 3px 3px',
                                    borderRadius: '0 0 0 5px'

                                },
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    right: 0,
                                    width: '25px',
                                    height: '25px',
                                    border: '3px solid black',
                                    borderColor: 'secondary.main',
                                    borderWidth: '3px 3px 0 0',
                                    borderRadius: '0 5px 0 0'

                                }
                            }}>Contact Us</Typography>
                        </Stack>
                        <Typography>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis soluta doloremque labore eligendi omnis dolor assumenda, excepturi rerum. Similique molestiae repellat qui architecto numquam impedit nobis nulla cupiditate, animi quas magnam earum vitae officiis facilis excepturi id nemo voluptatum explicabo, nihil exercitationem fugiat cum facere placeat possimus.</Typography>
                    </Box>
                    <Grid container>
                        <Grid item xs={12} md={6}>
                            <form>
                                <TextField
                                    fullWidth
                                    required
                                    id='fullName'
                                    label='Name'
                                    color='secondary'
                                    margin='dense'
                                />
                                <TextField
                                    fullWidth
                                    required
                                    id='email'
                                    label='Email'
                                    type='email'
                                    color='secondary'
                                    margin='dense'
                                />
                                <TextField
                                    fullWidth
                                    required
                                    id='fullName'
                                    label='Mobile No'
                                    color='secondary'
                                    margin='dense'
                                />
                                <TextField
                                    fullWidth
                                    required
                                    id="outlined-multiline-static"
                                    label="Message"
                                    multiline
                                    rows={5}
                                    margin='dense'
                                />
                                <Button variant='contained' color='secondary'>Submit</Button>
                            </form>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Box
                                    component={'img'}
                                    src={ContactImg}
                                    height={400}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Layout>
        </>
    )
}

export default Contact;