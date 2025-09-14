const { Product } = require("../models/products.model")

const addProducts = (req, res) => {
    const product = new Product(req.body);
    product.save().then(doc => res.send(doc)).catch(e => res.send(e))
}

const getProducts = async (req, res) => {
    const products = await Product.find();
    res.send(products);
}

const getProduct = async (req, res) => {
    const id = req.params.id;
    const product = await Product.findById(id);
    res.send(product);
}

const replaceProduct = async (req, res) => {
    const id = req.params.id;
    try {
        const product = await Product.replaceOne({ _id: id }, { ...req.body });
        res.send(`Product have replaced : ${product}`);
    } catch (err) {
        res.send(err)
    }
}

const updateProduct = async (req, res) => {
    const id = req.params.id;
    try {
        const opts = { runValidators: true };
        const product = await Product.findOneAndUpdate({ _id: id }, { ...req.body },{ new: true}, opts);
        res.send(`Product have update : ${product}`);
    } catch (err) {
        res.send(err)
    }
}

const deleteProduct = async (req, res) => {
    const id = req.params.id;
    try {
        const opts = { runValidators: true };
        const product = await Product.findOneAndDelete({ _id: id });
        res.send(`Product have deleted : ${product}`);
    } catch (err) {
        res.send(err)
    }
}


module.exports = { addProducts, getProducts, getProduct, replaceProduct, updateProduct, deleteProduct }