const express = require('express');
const productController = require('../controllers/productControllers');

const productRoutes = express.Router();


productRoutes.post('/create',productController.createProduct)
productRoutes.get('/view/:id', productController.view)
productRoutes.get('/all',productController.viewAll)
productRoutes.put('/update/:id', productController.updateProduct)
productRoutes.delete('/delete/:id', productController.deleteProduct)



module.exports = productRoutes