import productModel from "../models/product.model.js"
import { uploadFile } from "../services/storage.service.js"

const createProductCotroller = async(req, res) => {
    const { title, description, priceAmount, priceCurrency } = req.body
    const seller = req.user
    const images = await Promise.all(req.files.map(async(file) => {
        const result = await uploadFile({
            buffer: file.buffer,
            fileName: file.originalname
        })

        return {
            url: result.url,
            alt: file.originalname
        }
    }))

    const createdProduct = await productModel.create({
        title,
        description,
        seller: seller._id,
        price: {
            amount: priceAmount,
            currency: priceCurrency
        },
        images
    })
    res.status(201).json({
        message: "Product created",
        product: createdProduct
    })
}

const getSellerProductsController = async(req, res) => {
    const seller = req.user
    const products = await productModel.find({ seller: seller._id })

    res.status(200).json({
        message: "Fetched Seller's all products",
        products
    })
}

export default { createProductCotroller, getSellerProductsController }