const express=require('express');
const ProductController = require('../controller/ProductController');
const ProductImage = require('../helper/ProductImage');
const router=express.Router();

//add product
router.get('/admin/product/add',ProductController.addViewPage);
router.post('/admin/products/create',ProductImage.single('image'),ProductController.createProduct);

//product list
router.get('/admin/product',ProductController.getAllProduct);

//update product
router.get('/admin/product/edit/:id',ProductController.editPage);
router.post('/admin/product/update/:id',ProductImage.single('image'),ProductController.updateProduct);

//delete product
router.get('/admin/product/delete/:id',ProductController.deleteProduct);


//soft delete
router.post('/admin/product/softDelete/:id',ProductController.softDeleteProduct);


module.exports=router