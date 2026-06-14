import express from "express"
import { getCart, addToCart, removeFromCart, updateCartQuantity, getUsers, deleteUser, updateUserRole } from "../controllers/userController.js"

const router = express.Router()

// User cart routes
router.get("/:userId/cart", getCart)
router.post("/:userId/cart", addToCart)
router.delete("/:userId/cart/:productId", removeFromCart)
router.put("/:userId/cart/:productId", updateCartQuantity)

// Admin user routes
router.get("/", getUsers)
router.delete("/:id", deleteUser)
router.put("/:id/role", updateUserRole)

export default router
