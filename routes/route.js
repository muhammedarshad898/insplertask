const express = require('express');
const router = express.Router();
const productController = require('../controller/productcontroller');   
router.get('/fetch-products', productController.fetchProducts);
module.exports = router;