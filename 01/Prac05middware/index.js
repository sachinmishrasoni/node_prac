const express = require('express');

const app = express();

const reqFilter = (req, res, next) => {
    if(!req.query.age) res.send('Please Provide age.');
    else if(req.query.age <= 18) res.send('You are not eligible.')
    else next();
}

app.use(reqFilter)

app.get('/', (req, res) => {
    res.send('Hello Sam, This is a Home Page.')
});

app.get('/about', (req, res) => {
    res.send('Hello Sam, This is a About Page.')
})

app.listen(5000, () => console.log('Server Started.'))