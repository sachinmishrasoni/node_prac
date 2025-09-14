const express = require('express');
const data = require('./data.json');

const products = data.products;

const app = express();

// Application Level Middleware
// app.use((req, res, next) => {
//     if(!req.query.age) res.status(404).send('Please provide age in ulr query format "/?age=10"');
//     else if(req.query.age <= 18) res.status(404).send('You are not eligible.');
//     else next();
// });

// Built-In Middleware
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello Sam, This is a Home Page.')
});

// *********** C R U D Operations **********//

// Create Data
app.post('/products', (req, res) => {
    const allProd = products.push(req.body)
    res.json(allProd);
});

// Read Data
app.get('/products', (req, res) => {
    res.json(products)
});

app.get('/products/:id', (req, res) => {
    const prodId = +req.params.id;
    res.json(products.find(e => e.id === +prodId))
});

// Update Data using Put
app.put('/products/:id', (req, res) => {
    const prodId = +req.params.id;
    const prodIndex = products.findIndex(e => e.id === +prodId);
    products.splice(prodIndex, 1, { id: prodId, ...req.body });
    res.status(202).send(`Update Sucessfully ${prodIndex}`)
});

// Update Data using Patch
app.patch('/products/:id', (req, res) => {
    const prodId = +req.params.id;
    const prodIndex = products.findIndex(e => e.id === +prodId);
    const product = products[prodIndex];
    products.splice(prodIndex, 1, { ...product, ...req.body });
    res.status(202).send(`Update Sucessfully ${prodIndex}`)
});

// Delete 
app.delete('/products/:id', (req, res) => {
    const prodId = +req.params.id;
    const prodIndex = products.findIndex(e => e.id === +prodId);
    const product = products[prodIndex];
    products.splice(prodIndex, 1);
    res.status(202).send(`Product Deleted ${prodIndex}`)
});


app.listen(5000, () => console.log('Server Start'))