
const router = require('express').Router()
const controller = require('../controllers/productController')
//const authController = require('../controllers/authController')
//const { getProducts, getProductById, createProduct, deleteProduct, updateProduct } = require('../controllers/productController')

//router.route('/').get(getProducts).post(createProduct)
//router.route('/:id').get(getProductById).delete(deleteProduct).put(updateProduct)

//module.exports = <router></router>

router.get("/", controller.getProduct)
//router.get("/", authController.login)
//router.post("/", controller.createProduct)

module.exports = router
