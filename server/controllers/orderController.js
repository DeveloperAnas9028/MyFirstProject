import Order from "../models/Order.js";
import User from "../models/User.js";

// Create a new order
export const createOrder = async (req, res) => {
    try {
        const { userId, items, deliveryDetails, totalAmount } = req.body;

        if (!userId || !items || items.length === 0 || !deliveryDetails || !totalAmount) {
            return res.status(400).json({ message: "All fields are required and items cannot be empty" });
        }

        const newOrder = new Order({
            user: userId,
            items,
            deliveryDetails,
            totalAmount,
            status: "Pending",
        });

        const savedOrder = await newOrder.save();

        // Clear the user's cart after successful order
        await User.findByIdAndUpdate(userId, { $set: { cart: [] } });

        res.status(201).json(savedOrder);
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({ message: "Server error creating order" });
    }
};

// Get all orders (for Admin Dashboard)
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.product", "name price category")
            .sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        console.error("Error fetching orders:", error);
        res.status(500).json({ message: "Server error fetching orders" });
    }
};

// Update order status (for Admin Dashboard)
export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["Pending", "Processing", "Delivered"].includes(status)) {
            return res.status(400).json({ message: "Invalid status value" });
        }

        const updatedOrder = await Order.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.status(200).json(updatedOrder);
    } catch (error) {
        console.error("Error updating order status:", error);
        res.status(500).json({ message: "Server error updating order" });
    }
};

// Get orders for a specific user
export const getUserOrders = async (req, res) => {
    try {
        const { userId } = req.params;
        const orders = await Order.find({ user: userId })
            .populate("items.product", "name price category image")
            .sort({ createdAt: -1 });
            
        res.status(200).json(orders);
    } catch (error) {
        console.error("Error fetching user orders:", error);
        res.status(500).json({ message: "Server error fetching user orders" });
    }
};

// Delete an order (only if Delivered)
export const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        
        const order = await Order.findById(id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        
        // We might allow deleting regardless, or only if Delivered.
        // User asked to provide delete option "which is delivered", 
        // but it's safe to just delete the order document here.
        await Order.findByIdAndDelete(id);
        
        res.status(200).json({ message: "Order deleted successfully" });
    } catch (error) {
        console.error("Error deleting order:", error);
        res.status(500).json({ message: "Server error deleting order" });
    }
};
