const express = require('express');
const { getProducts, addProducts, replaceProduct, updateProduct, deleteProduct, getProduct } = require('../controllers/product.controller');

const productsRouter = express.Router();

productsRouter
    .post('/', addProducts)
    .get('/', getProducts)
    .get('/:id', getProduct)
    .put('/:id', replaceProduct)
    .patch('/:id', updateProduct)
    .delete('/:id', deleteProduct)

exports.productsRouter = productsRouter;