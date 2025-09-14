require('dotenv').config();
const express = require('express');
const { productsRouter } = require('./src/routes/products.route');
const { default: mongoose, Schema } = require('mongoose');

const app = express();

// DB Connections 
main().catch(err => console.log(err))

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/flipkart');
    console.log('Database Connected.')
}

app.use(express.static(process.env.PUBLIC_DIR));
app.use(express.json())
app.use('/products', productsRouter)

app.listen(process.env.PORT, () => console.log('Server Started at ', 'http://localhost:8000'))