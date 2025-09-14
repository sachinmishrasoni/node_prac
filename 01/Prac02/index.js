// const http = require('http');
// const fs = require('fs');

// const myIndexPage = fs.readFileSync('./index.html', 'utf-8');
// const dummy_data = JSON.parse(fs.readFileSync('./data.json', 'utf-8'));
// const product = dummy_data.products;

// const server = http.createServer((req, res) => {

//     if(req.url.startsWith('/products')){
//         const proId = req.url.split('/')[2];
//     }
//     switch (req.url) {
//         case '/':
//             res.setHeader('Content-Type', 'text/html');
//             res.end(myIndexPage);
//             break;

//         case '/api':
//             res.setHeader('Conten-Type', 'application/json');
//             res.end(JSON.stringify(dummy_data));
//             break;

//         case `/product`:
//             res.setHeader('Content-Type', 'text/html');
//             let modifidedIndex = myIndexPage
//             .replace('**title**', product[0].title)
//             .replace('**price**', product[0].price)
//             .replace('**desc**', product[0].description);
//             res.end(modifidedIndex);
//             break;

//         default:
//             res.writeHead(404);
//             res.end();
//             break;
//     }
//     console.log('server start');
// });

// server.listen(8080);


// ************** ExpressJs ************** //
const path = require('path');
const fs = require('fs');
const express = require('express');
const server = express();

const data = JSON.parse(fs.readFileSync('./data.json', 'utf-8'));

// server.get('/', (req, res) => {
//     // res.send('Hello Sam');
//     // res.sendFile(path.resolve('index.html'));
//     // res.json(data)
//     // res.sendStatus(404);
// });

server.get('/', (req, res) => {
    res.json({type: 'GET'})
});
server.post('/', (req, res) => {
    res.json({type: 'POST'})
});
server.put('/', (req, res) => {
    res.json({type: 'PUT'})
});
server.delete('/', (req, res) => {
    res.json({type: 'DELETE'})
});

server.listen(8080, () => console.log('Server Started.'));