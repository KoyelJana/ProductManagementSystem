const express=require('express');
const CustomerController = require('../controller/CustomerController');
const router=express.Router()


//product list
router.get('/',CustomerController.getAllProduct);

//search product
router.get('/product/search',CustomerController.getSearchedProduct);

//view product
router.get('/product/view/id/:id', CustomerController.viewProduct);

//view product by slug
router.get('/product/view/:slug', CustomerController.viewProductbySlug);



module.exports=router