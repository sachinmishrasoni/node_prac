import React from 'react';
import { Box, Button, Container, Grid, Paper, Stack, Typography } from '@mui/material';
import Layout from './Layout/Layout';
import Png01 from '../../assets/Png01.png';

const Home = () => {
    return (
        <>
            <Layout>
                <Container disableGutters sx={{ pb: 5 }}>
                    <Grid container>
                        <Grid item xs={12} md={6}>
                            <Box sx={{
                                minHeight: '75vh',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                gap: 1,
                            }}>
                                <Typography variant='h6'>Lorem ipsum dolor sit,</Typography>
                                <Typography variant='h3' fontWeight={600} mb={1}>Welcome to Our Site.</Typography>
                                <Typography variant='body1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore autem cumque porro obcaecati quod corporis harum repellendus eligendi, provident sint. Optio vel quos temporibus sequi.</Typography>
                                <Stack direction={'row'} gap={3}>
                                    <Button variant='contained' color='secondary'>Contact</Button>
                                    <Button variant='contained' color='secondary'>See More</Button>
                                </Stack>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ minHeight: '75vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Box
                                    component={'img'}
                                    src={Png01}
                                    height={400}
                                />
                            </Box>
                        </Grid>
                    </Grid>

                    <Paper sx={{
                        mb: 5,
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        backgroundColor: '#C9D7DD',
                        borderRadius: '15px',
                        boxShadow: '2px 2px 5px rgba(0,0,0,0.5), -2px -2px 15px rgba(255,255,255,0.8)',
                        '& .box1, .box2, .box3, .box4': {
                            width: '100%',
                            padding: 5,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            position: 'relative'
                        },
                        '& .box2::before, .box3::before, .box4::before': {
                            content: '""',
                            width: '3px',
                            height: '70%',
                            backgroundColor: 'white',
                            borderRadius: '15px',
                            position: 'absolute',
                            left: -1,

                        }
                    }}>
                        <Box className='box1'>
                            <Typography variant='h4'>50+</Typography>
                            <Typography variant='body1'>Register Companies</Typography>
                        </Box>
                        <Box className='box2'>
                            <Typography variant='h4'>10,000</Typography>
                            <Typography variant='body1'>Happy Client</Typography>
                        </Box>
                        <Box className='box3'>
                            <Typography variant='h4'>500+</Typography>
                            <Typography variant='body1'>Visiters</Typography>
                        </Box>
                        <Box className='box4'>
                            <Typography variant='h4'>27/7</Typography>
                            <Typography variant='body1'>Service</Typography>
                        </Box>
                    </Paper>


                    <Box>
                        <Typography variant='h4' textAlign={'center'} fontWeight={'bold'} my={3}>Seirtruy</Typography>

                        <Typography mb={2}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptates vitae iste ab rem rerum? Eum asperiores incidunt quasi esse vel, cupiditate accusantium sunt neque quidem. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptates vitae iste ab rem rerum? Eum asperiores incidunt quasi esse vel, cupiditate accusantium sunt neque quidem. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptates vitae iste ab rem rerum? Eum asperiores incidunt quasi esse vel, cupiditate accusantium sunt neque quidem.</Typography>

                        <Stack gap={3}>
                            {
                                [0, 1, 2].map((item, index) =>
                                    <Stack direction={'row'} key={index}>
                                        <Box>
                                            <Box
                                                component={'img'}
                                                src={Png01}
                                                height={250}
                                            />
                                        </Box>
                                        <Box ml={2}>
                                            <Typography variant='h6'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Et, necessitatibus.</Typography>
                                            <Typography>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempore alias aperiam voluptatibus quod quia eaque eum sint, cum maiores debitis a itaque beatae vel non, excepturi est vero corporis ut quidem. Repellat at facilis voluptates cupiditate animi, eos totam quisquam quia sed amet reiciendis delectus et odio beatae pariatur sequi corrupti ipsam, rerum excepturi. Tenetur animi provident ratione alias, rerum iure nostrum deleniti esse ipsa quis architecto reiciendis laboriosam quia ea eaque saepe culpa tempora, nesciunt harum aspernatur delectus. Nostrum, quisquam aliquid! Qui libero dolores distinctio numquam illo nemo vitae quo culpa dolorum? Rerum consequuntur, dolores libero, perferendis deserunt sequi veritatis, iure nesciunt odio eligendi distinctio enim officiis nihil quas molestiae sint? Architecto veniam cum dicta voluptatem explicabo accusamus inventore soluta at voluptas aliquam quae sit.</Typography>
                                        </Box>
                                    </Stack>
                                )
                            }
                        </Stack>
                    </Box>

                    {/* ------------- **************** ---------------- */}
                    <Box>
                        <Typography variant='h4' textAlign={'center'}>Termonology</Typography>
                        <Typography>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam suscipit enim obcaecati rem velit ipsum dolor nulla, maiores reprehenderit sit quos adipisci voluptate unde cupiditate perferendis aperiam esse, amet, praesentium sed. Ullam earum, eveniet, alias reiciendis adipisci id tenetur repudiandae placeat laudantium, at exercitationem ipsa? Totam error, accusantium ab, ipsa perspiciatis omnis et sint eum itaque natus fugiat quia. Optio repellendus minima voluptatem, voluptatibus impedit, ab perferendis iure eveniet aperiam officia vel mollitia ipsum, similique molestiae debitis excepturi blanditiis necessitatibus accusantium asperiores magni odio quos dicta! Deleniti nobis officia labore debitis autem ut rerum velit aperiam unde, quaerat repudiandae dolore molestias consectetur qui suscipit temporibus laborum animi fugit aliquid minima optio, cumque quis? Tempore qui ipsum veritatis perferendis dolorum nulla quisquam laboriosam alias odio quae dignissimos earum numquam quos quasi ex, facilis necessitatibus corporis iste perspiciatis, atque totam. Earum, doloremque? Neque voluptatem veniam ipsum? Velit quisquam repellendus, aliquid dolorem fugit est eos exercitationem ipsum ab, amet nesciunt deserunt delectus numquam eaque aperiam architecto qui. Magnam laudantium eius error odio sed commodi, quaerat ipsum exercitationem reprehenderit accusamus facilis, voluptate dignissimos tenetur deleniti. Excepturi placeat dolores quos qui saepe blanditiis aliquid. Aspernatur eaque incidunt voluptatibus fuga necessitatibus. Laudantium neque quo officia aliquid.</Typography>
                    </Box>
                </Container>
            </Layout>
        </>
    )
}

export default Home;