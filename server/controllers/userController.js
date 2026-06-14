import User from "../models/User.js"
import Product from "../models/Product.js"

export const getCart = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).populate('cart.product')
        if (!user) return res.status(404).json({ message: "User not found" })
        res.json(user.cart)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const addToCart = async (req, res) => {
    try {
        const { productId, quantity, size } = req.body
        const user = await User.findById(req.params.userId)

        if (!user) return res.status(404).json({ message: "User not found" })

        // Check if product with EXACT size exists in cart
        const existingItemIndex = user.cart.findIndex(item => 
            item.product.toString() === productId && item.size === size
        )
        if (existingItemIndex >= 0) {
            user.cart[existingItemIndex].quantity += (quantity || 1)
        } else {
            user.cart.push({ product: productId, quantity: quantity || 1, size })
        }

        await user.save()
        res.status(200).json({ message: "Added to cart", cart: user.cart })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.params
        const user = await User.findById(req.params.userId)
        
        if (!user) return res.status(404).json({ message: "User not found" })
        
        user.cart = user.cart.filter(item => item.product.toString() !== productId)
        await user.save()
        
        res.status(200).json({ message: "Removed from cart", cart: user.cart })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const updateCartQuantity = async (req, res) => {
    try {
        const { productId } = req.params
        const { quantity } = req.body
        const user = await User.findById(req.params.userId)

        if (!user) return res.status(404).json({ message: "User not found" })

        if (quantity <= 0) {
            user.cart = user.cart.filter(item => item.product.toString() !== productId)
        } else {
            const itemIndex = user.cart.findIndex(item => item.product.toString() === productId)
            if (itemIndex >= 0) {
                user.cart[itemIndex].quantity = quantity
            }
        }

        await user.save()
        res.status(200).json({ message: "Cart quantity updated", cart: user.cart })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Admin functions
export const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select("-password")
        res.json(users)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) return res.status(404).json({ message: "User not found" })
        res.json({ message: "User deleted" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body
        const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select("-password")
        if (!user) return res.status(404).json({ message: "User not found" })
        res.json({ message: "User role updated", user })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
