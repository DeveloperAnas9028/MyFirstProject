import React, { useState, useEffect } from "react";
import axios from "axios";
import { triggerToast } from "../../components/Toast";
import { Trash2 } from "lucide-react";

const Orders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/orders");
                setOrders(res.data);
            } catch (error) {
                console.error("Failed to fetch orders:", error);
                triggerToast("Failed to fetch orders", "error");
            }
        };
        fetchOrders();
    }, []);

    const handleStatusChange = async (id, newStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status: newStatus });
            setOrders(orders.map(o => o._id === id ? { ...o, status: newStatus } : o));
            triggerToast(`Order status updated to ${newStatus}`, "success");
        } catch (error) {
            console.error("Failed to update status", error);
            triggerToast("Failed to update order status", "error");
        }
    };

    const handleDeleteOrder = async (id) => {
        if (!window.confirm("Are you sure you want to completely remove this delivered order?")) return;
        
        try {
            await axios.delete(`http://localhost:5000/api/orders/${id}`);
            setOrders(orders.filter(o => o._id !== id));
            triggerToast("Order record removed successfully", "success");
        } catch (error) {
            console.error("Failed to remove order:", error);
            triggerToast("Failed to remove order", "error");
        }
    };

    return (

        <div>

            <h2>Orders</h2>

            <table className="admin-table">

                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Product Details</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Update Status</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.length === 0 ? (
                        <tr><td colSpan="5" style={{textAlign:"center", padding:"20px"}}>No orders found.</td></tr>
                    ) : (
                        orders.map(o => (
                            <tr key={o._id}>
                                <td>...{o._id.substring(o._id.length - 6)}</td>
                                <td>
                                    <div>{o.user?.name || "Unknown"}</div>
                                    <div style={{fontSize:"12px", color:"#64748b"}}>{o.deliveryDetails?.phone}</div>
                                </td>
                                <td>
                                    {o.items?.map((item, idx) => (
                                        <div key={idx} style={{marginBottom: "8px", borderBottom: idx < o.items.length - 1 ? "1px dashed #cbd5e1" : "none", paddingBottom: "4px"}}>
                                            <div style={{fontWeight: "500"}}>{item.product?.name || "Unknown Product"}</div>
                                            <div style={{fontSize:"12px", color:"#64748b"}}>
                                                Size: {item.size || "Standard"} | Qty: {item.quantity || 1}
                                            </div>
                                        </div>
                                    ))}
                                    {/* Fallback for old orders before schema update */}
                                    {!o.items && o.product && (
                                        <div>
                                            <div style={{fontWeight: "500"}}>{o.product?.name || "Unknown Product"}</div>
                                            <div style={{fontSize:"12px", color:"#64748b"}}>Size: {o.size || "N/A"}</div>
                                        </div>
                                    )}
                                </td>
                                <td>₹{o.totalAmount}</td>
                                <td>
                                    <span className={`status-badge status-${o.status.toLowerCase()}`}>
                                        {o.status}
                                    </span>
                                </td>
                                <td className="EditDelete">
                                    <button className="edit edit-pending" onClick={() => handleStatusChange(o._id, "Pending")}>Pending</button>
                                    <button className="edit edit-processing" onClick={() => handleStatusChange(o._id, "Processing")} style={{background: "#f59e0b"}}>Processing</button>
                                    <button className="edit edit-shipped" onClick={() => handleStatusChange(o._id, "Shipped")} style={{background: "#3b82f6"}}>Shipped</button>
                                    
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                        <button className="edit edit-delivered" onClick={() => handleStatusChange(o._id, "Delivered")} style={{background: "#10b981"}}>Delivered</button>
                                        
                                        {o.status === "Delivered" && (
                                            <button 
                                                className="delete" 
                                                title="Remove Record"
                                                onClick={() => handleDeleteOrder(o._id)} 
                                                style={{background: "#fee2e2", color: "#ef4444", padding: "8px", borderRadius: "6px", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", width: "fit-content"}}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>

            </table>

        </div>

    )

}

export default Orders