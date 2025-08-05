const mongoose = require('mongoose')
const Schema = mongoose.Schema
const joi=require('joi')

const JoiProductSchemaValidation = joi.object({
    name: joi.string().required().min(3).max(20),
    category: joi.string().required().min(3).max(20),
    description: joi.string().required().min(10).max(50)
})

const ProductSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        default: "product",
        unique: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
},
    {
        timestamps: true
    }
)

const ProductModel = mongoose.model('product', ProductSchema)

module.exports = { JoiProductSchemaValidation, ProductModel }