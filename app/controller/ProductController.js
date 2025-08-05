const path = require('path')
const fs = require('fs');
const slugify = require('slugify');
const { ProductModel, JoiProductSchemaValidation } = require('../model/product');

class ProductController {

    //add form page
    async addViewPage(req, res) {
        try {
            res.render('product_add', {
                title: 'Product Add page'
            })
        } catch (error) {
            console.log(error);
        }
    }

    //create Products
    async createProduct(req, res) {
        try {
            const { error, value } = JoiProductSchemaValidation.validate(req.body);
            if (error) {
                req.flash('error', error.details[0].message);
                return res.status(400).redirect('/admin/product/add');
            }

            const { name, category, description } = value;

            const productData = {
                name,
                slug: slugify(name),
                category,
                description,
            };


            if (req.file) {
                productData.image = req.file.path;
            } else {
                req.flash('error', 'Product image is required.');
                return res.status(400).redirect('/admin/product/add');
            }

            const newProduct = await ProductModel.create(productData);

            if (newProduct) {
                req.flash('message', 'Data created successfully')
                return res.redirect('/admin/product');
            }
            else {
                req.flash('message', 'Data not created')
                return res.redirect('/admin/product');
            }
        }
        catch (error) {
                console.log(error);
            }
        }

    //list form
    async getAllProduct(req, res) {
            try {
                const products = await ProductModel.find({ isDeleted: false });
                return res.render('product_list', {
                    title: 'Product List',
                    message: req.flash('message'),
                    data: products
                })
            } catch (error) {
                console.log(error);
            }
        }

    //edit form
    async editPage(req, res) {
            try {
                const productData = await ProductModel.findById(req.params.id);
                if (productData) {
                    res.render('product_edit', {
                        title: 'Product Edit Page',
                        data: productData
                    })
                } else {
                    res.redirect('/admin/product');
                }
            } catch (error) {
                console.log(error);
            }
        }

    //update Product
    async updateProduct(req, res) {
            try {
                const id = req.params.id
                const item = await ProductModel.findById(id)
                if (item.image) {
                    const imageFileName = path.basename(item.image)
                    const imagePath = path.join(__dirname, '..', '..', 'uploads', imageFileName)
                    fs.unlink(imagePath, (error) => {
                        if (error) {
                            console.log("Failled to update image");

                        }
                        else {
                            console.log("image update successfully");
                        }
                    })
                }
                if (req.file) {
                    item.image = req.file.path
                    await item.save()
                }
                await ProductModel.findByIdAndUpdate(id, req.body, req.file)
                req.flash('message', 'Data Update successfully')
                return res.redirect("/admin/product")

            }
            catch (err) {
                console.log(err);

            }
        }


    //delete product
    async deleteProduct(req, res) {
            try {
                const id = req.params.id
                const item = await ProductModel.findById(id)
                if (item.image) {
                    const imageFileName = path.basename(item.image)
                    const imagePath = path.join(__dirname, '..', '..', 'uploads', imageFileName)
                    fs.unlink(imagePath, (error) => {
                        if (error) {
                            console.log("Failled to delete image");

                        }
                        else {
                            console.log("image delete successfully");
                        }
                    })
                }
                await ProductModel.findByIdAndDelete(id, req.file)
                req.flash('message', 'Data Delete successfully')
                return res.redirect('/admin/product')

            }
            catch (err) {
                console.log(err);

            }
        }


    //soft delete
    async softDeleteProduct(req, res) {
            try {
                // soft delete
                const deletedProduct = await ProductModel.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true }, { runValidators: true });
                if (!deletedProduct) {
                    return res.redirect('/admin/product');
                }
                res.redirect('/admin/product');
            } catch (error) {
                console.log(error);
            }
        }


    }


module.exports = new ProductController()