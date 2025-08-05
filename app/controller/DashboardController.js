const { CategoryModel } = require("../model/category");
const { ProductModel } = require("../model/product");

class DashboardController{
    async viewDashboard(req,res){
        try {
            const countproduct = await ProductModel.countDocuments();
            const countcategory = await CategoryModel.countDocuments();
            res.render('dashboard', {
                title: 'Dashboard page',
                totalProduct:countproduct,
                totalCategory:countcategory,
            })
        } catch (error) {
            console.log(error);
        }
    }
}

module.exports=new DashboardController()