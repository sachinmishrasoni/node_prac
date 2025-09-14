import React from 'react'

const FocusCard = () => {
    return (
        <>
            <Box sx={{
                width: 200,
                height: 250,
                backgroundColor: 'gray',
                borderRadius: '5px',
                position: 'relative',
                // border: '5px solid transparent',
                '& .box1, .box2, .box3, .box4': {
                    width: 25,
                    height: 25,
                    position: 'absolute',
                    border: '5px solid black',
                    transition: 'all 0.3s ease-in',
                },
                '& .box1': {
                    left: 0,
                    top: 0,
                    borderWidth: '5px 0 0 5px',
                    borderRadius: '5px 0 0 0',
                    transform: 'translate(-25px, -25px)',
                    opacity: '0'
                },
                '& .box2': {
                    right: 0,
                    top: 0,
                    borderWidth: '5px 5px 0 0',
                    borderRadius: '0 5px 0 0',
                    transform: 'translate(25px, -25px)',
                    opacity: '0'
                },
                '& .box3': {
                    left: 0,
                    bottom: 0,
                    borderWidth: '0 0 5px 5px',
                    borderRadius: '0 0 0 5px',
                    transform: 'translate(-25px, 25px)',
                    opacity: '0'
                },
                '& .box4': {
                    right: 0,
                    bottom: 0,
                    borderWidth: '0 5px 5px 0',
                    borderRadius: '0 0 5px 0',
                    transform: 'translate(25px, 25px)',
                    opacity: '0'
                },
                '&:hover .box1, &:hover .box2, &:hover .box3, &:hover .box4': {
                    transform: 'translate(0px, 0px)',
                    opacity: '1'
                },
            }}>
                <Box className='box1' />
                <Box className='box2' />
                <Box className='box3' />
                <Box className='box4' />
            </Box>
        </>
    )
}

export default FocusCard