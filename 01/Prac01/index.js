// const http = require('http');
// http.createServer((req, resp) => {
//     resp.writeHead(200,{
//         'Content-Type': 'application\json'
//     });

//     resp.write(JSON.stringify({
//         name: 'Sachin Mishra',
//         email: 'sachinmishraf103@gmail.com'
//     }));

//     resp.end();
// }).listen(5000);

// File System

// const fs = require('fs');
// const path = require('path');
// const dirPath = path.join(__dirname, 'CRUD');
// const filePath = `${dirPath}/sam.txt`
// fs.writeFileSync(filePath, "This is Sachin Mishra");
// fs.readFile(filePath, 'utf8', (err, data) =>{
//     console.log(data)
// })
// fs.appendFile(filePath, ', Im from Delhi.', (err) => {
//     if(!err) console.log('file is updated.')
// });


// Express Js
const express = require('express');
const path = require('path');
const app = express();

const publicPage = path.join(__dirname, 'Public', 'Pages');

// app.get('', (req, resp) => {
//     console.log(req.query.name)
//     resp.send('This is Home Page.')
// });

// app.get('/about', (req, resp) => {
//     resp.send('This is About Page.')
// });

// app.use(express.static(publicPage));

// app.get('', (req, resp)=>{
//     resp.sendFile(`${publicPage}/Home.html`)
// });
// app.get('/about', (req, resp)=>{
//     resp.sendFile(`${publicPage}/About.html`)
// });
// app.get('*', (req, resp)=>{
//     resp.sendFile(`${publicPage}/PageNotFound.html`)
// });

// app.listen(5000);

const dbConnection = require('./mongo/mongodb');

const main = async () => {
    let data = await dbConnection();
    data = await data.find({_id: 2}).toArray();
    console.log(data)
}

main();

