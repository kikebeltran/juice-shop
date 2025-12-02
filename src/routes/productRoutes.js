// src/routes/productRoutes.js
const express = require('express')
const router = express.Router()
const productController = require('../controllers/productController')
const validateSearchQuery = require('../middleware/validateSearchQuery')

// Secure endpoint – validation middleware applied before controller
router.get('/searchProducts', validateSearchQuery, productController.searchProducts)

module.exports = router
