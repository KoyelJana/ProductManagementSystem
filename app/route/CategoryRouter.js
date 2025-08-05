const express=require('express');
const CategoryController = require('../controller/CategoryController');
const router=express.Router();

//add product
router.get('/admin/category/add',CategoryController.addViewPage);
router.post('/admin/category/create',CategoryController.createCategory);

//product list
router.get('/admin/category',CategoryController.getAllCategory);

//update product
router.get('/admin/category/edit/:id',CategoryController.editPage);
router.post('/admin/category/update/:id',CategoryController.updateCategory);

//delete product
router.get('/admin/category/delete/:id',CategoryController.deleteCategory);


//soft delete
router.post('/admin/category/softDelete/:id',CategoryController.softDeleteCategory);


module.exports=router