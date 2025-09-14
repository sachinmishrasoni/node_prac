const data = require('../data.json');
const products = data.products;

const createProduct = (req, res) => {
    const allProd = products.push(req.body)
    res.json(allProd);
};

const getAllProducts = (req, res) => {
    res.json(products)
};

const getProduct = (req, res) => {
    const prodId = +req.params.id;
    res.json(products.find(e => e.id === +prodId))
};

const replaceProduct = (req, res) => {
    const prodId = +req.params.id;
    const prodIndex = products.findIndex(e => e.id === +prodId);
    products.splice(prodIndex, 1, { id: prodId, ...req.body });
    res.status(202).send(`Update Sucessfully ${prodIndex}`)
};

const updateProduct = (req, res) => {
    const prodId = +req.params.id;
    const prodIndex = products.findIndex(e => e.id === +prodId);
    const product = products[prodIndex];
    products.splice(prodIndex, 1, { ...product, ...req.body });
    res.status(202).send(`Update Sucessfully ${prodIndex}`)
};

const deleteProduct = (req, res) => {
    const prodId = +req.params.id;
    const prodIndex = products.findIndex(e => e.id === +prodId);
    const product = products[prodIndex];
    products.splice(prodIndex, 1);
    res.status(202).send(`Product Deleted ${prodIndex}`)
};

module.exports = { createProduct, getAllProducts, getProduct, replaceProduct, updateProduct, deleteProduct };