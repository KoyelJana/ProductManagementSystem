const slugify = require('slugify');
const { JoiCategorySchemaValidation, CategoryModel } = require('../model/category');

class CategoryController {

    //add form page
    async addViewPage(req, res) {
        try {
            res.render('category_add', {
                title: 'category Add page'
            })
        } catch (error) {
            console.log(error);
        }
    }

    //create Category
    async createCategory(req, res) {
        try {
            const { error, value } = JoiCategorySchemaValidation.validate(req.body);
            if (error) {
                req.flash('error', error.details[0].message);
                return res.status(400).redirect('/admin/category/add');
            }

            const { category_name } = value;

            // const categoryData = {
            //     category_name,
            //     slug: slugify(category_name)
            // };

            const newcategory = await CategoryModel.create({
                category_name,
                slug: slugify(category_name)
            });

            if (newcategory) {
                req.flash('message', 'Data created successfully')
                return res.redirect('/admin/category');
            }
            else {
                req.flash('message', 'Data not created')
                return res.redirect('/admin/category');
            }
        }
        catch (error) {
            console.log(error);
        }
    }

    //list form
    async getAllCategory(req, res) {
        try {
            const categorys = await CategoryModel.find({ isDeleted: false });
            return res.render('category_list', {
                title: 'Category List',
                message: req.flash('message'),
                data: categorys
            })
        } catch (error) {
            console.log(error);
        }
    }

    //edit form
    async editPage(req, res) {
        try {
            const categoryData = await CategoryModel.findById(req.params.id);
            if (categoryData) {
                res.render('category_edit', {
                    title: 'category Edit Page',
                    data: categoryData
                })
            } else {
                res.redirect('/admin/category');
            }
        } catch (error) {
            console.log(error);
        }
    }

    //update Category
    async updateCategory(req, res) {
        try {
            const id = req.params.id
            const item = await CategoryModel.findById(id)
            await CategoryModel.findByIdAndUpdate(id, req.body)
            req.flash('message', 'Data Update successfully')
            return res.redirect("/admin/category")

        }
        catch (err) {
            console.log(err);

        }
    }


    //delete Category
    async deleteCategory(req, res) {
        try {
            const id = req.params.id
            const item = await CategoryModel.findById(id);
            await CategoryModel.findByIdAndDelete(id)
            req.flash('message', 'Data Delete successfully')
            return res.redirect('/admin/category')

        }
        catch (err) {
            console.log(err);

        }
    }


    //soft delete
    async softDeleteCategory(req, res) {
        try {
            // soft delete
            const deletedCategory = await CategoryModel.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true }, { runValidators: true });
            if (!deletedCategory) {
                return res.redirect('/admin/category');
            }
            res.redirect('/admin/category');
        } catch (error) {
            console.log(error);
        }
    }


}


module.exports = new CategoryController()