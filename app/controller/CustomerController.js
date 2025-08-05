const slugify = require('slugify');
const { ProductModel } = require('../model/product');

class CustomerController {

    //list form
    async getAllProduct(req, res) {
        try {
            const products = await ProductModel.find();
            return res.render('customer/Customer_product_list', {
                title: 'Customer_product_list',
                message: req.flash('message'),
                data: products
            })
        } catch (error) {
            console.log(error);
        }
    }

    //Search Product
    async getSearchedProduct(req, res) {
        const { name ,description} = req.query;
        const queryObj = {}
        if (name) {
            queryObj.name = { $regex: name, $options: "i" }
        }
        if (description) {
            queryObj.description = { $regex: description, $options: "i" }
        }
        queryObj.isDeleted = false;
        const productData = await ProductModel.find(queryObj);
        if (productData) {
            res.render('customer/Customer_product_list', {
                title: 'Customer_product_list',
                data: productData,
                message: ''
            })
        }
    }

    //view form
    async viewProduct(req, res) {
        try {
            const productId = req.params.id;

            const product = await ProductModel.findById(productId);
            if (!product) {
                console.log('Product not found');
            }

            res.render('customer/product_view', {
                title: `${product.name}_Product View`,
                product
            });
        } catch (error) {
            console.log(error);
        }
    }
    //view form by slug
    async viewProductbySlug(req, res) {
        try {
            const slug = req.params.slug;

            const product = await ProductModel.findOne({slug:slug});
            if (!product) {
                console.log('Product not found');
            }

            res.render('customer/product_view_Slug', {
                title: `${product.name}_Product View`,
                product
            });
        } catch (error) {
            console.log(error);
        }
    }

}


module.exports = new CustomerController()