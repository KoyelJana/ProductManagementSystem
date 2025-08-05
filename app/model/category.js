const mongoose = require('mongoose')
const Schema = mongoose.Schema
const joi=require('joi')

const JoiCategorySchemaValidation = joi.object({
    category_name: joi.string().required().min(3).max(20)
})

const CategorySchema = new Schema({
    category_name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        default: "category",
        unique: true,
        trim: true
    }
},
    {
        timestamps: true
    }
)

const CategoryModel = mongoose.model('category', CategorySchema)

module.exports = { JoiCategorySchemaValidation, CategoryModel }


