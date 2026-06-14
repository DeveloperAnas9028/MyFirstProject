import Product from "../models/Product.js"

export const addProduct = async(req,res)=>{
    try{

        const {name,price,category,description,image} = req.body

        const product = new Product({
            name,
            price,
            category,
            description,
            image
        })

        await product.save()

        res.status(201).json({
            message:"Product added successfully",
            product
        })

    }catch(error){
        res.status(500).json({message:error.message})
    }
}

export const getProducts = async(req,res)=>{
    try{
        const products = await Product.find({})
        res.json(products)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

export const getSingleProduct = async(req,res)=>{

try{

const product = await Product.findById(req.params.id)

res.json(product)

}catch(error){

res.status(500).json({message:error.message})

}

}

export const updateProduct = async(req,res)=>{
    try{
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if (!updatedProduct) {
            return res.status(404).json({message: "Product not found"})
        }
        res.json(updatedProduct)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

export const deleteProduct = async(req,res)=>{
    try{
        const product = await Product.findByIdAndDelete(req.params.id)
        if (!product) {
            return res.status(404).json({message: "Product not found"})
        }
        res.json({message: "Product removed"})
    }catch(error){
        res.status(500).json({message:error.message})
    }
}