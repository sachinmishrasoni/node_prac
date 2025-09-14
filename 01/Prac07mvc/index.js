const express = require('express');
const productRouter = require('./Routers/products');
const userRouter = require('./Routers/users')

const app = express();

// Built-In Middleware
app.use(express.json())

app.use('/products', productRouter.router);
app.use('/users', userRouter.router)



app.listen(5000, () => console.log('Server Start'))