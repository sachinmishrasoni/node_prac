const express = require('express');
const path = require('path');
const app = express();
const publicPath = path.join(__dirname, 'public/pages');

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.sendFile(`${publicPath}/index.html`)
});

app.get('/about', (req, res) => {
    res.sendFile(`${publicPath}/about.html`)
});

app.get('/profile', (_req, res) => {
    const user = {
        name: 'Sachin Mishra',
        email: 'sachinmisraf103@gmail.com',
        mob: 7488753600,
        location: 'New Delhi',
        skills: ['c', 'c++', 'Python', 'JavaScript', 'React', 'node']
    }
    res.render('profile', {user});
})

app.get('*', (req, res) => {
    res.sendFile(`${publicPath}/pagenotfound.html`)
});

app.listen(5000, () => console.log('Server Start'))