import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const userString = localStorage.getItem('user');
                if (!userString) {
                    navigate('/login');
                    return;
                }
                const user = JSON.parse(userString);

                const res = await axios.get(`http://localhost:5000/api/orders/user/${user._id}`);
                setOrders(res.data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch orders:", error);
                setLoading(false);
            }
        };

        fetchOrders();
    }, [navigate]);

    const handleDeleteOrder = async (orderId) => {
        if (!window.confirm("Are you sure you want to remove this order from your history?")) return;
        
        try {
            await axios.delete(`http://localhost:5000/api/orders/${orderId}`);
            setOrders(orders.filter(order => order._id !== orderId));
            
            // Dispatch a success toast
            window.dispatchEvent(
                new CustomEvent("show-toast", {
                    detail: { message: "Order removed from history.", type: "success" },
                })
            );
        } catch (error) {
            console.error("Failed to delete order:", error);
            window.dispatchEvent(
                new CustomEvent("show-toast", {
                    detail: { message: "Failed to remove order.", type: "error" },
                })
            );
        }
    };

    if (loading) return <div style={{padding:"100px 40px", textAlign:"center"}}><h2>Loading orders...</h2></div>;

    return (
        <>
            <Header />
            <div style={{minHeight: "80vh", padding: "120px 40px 60px 40px", backgroundColor: "#f9fafb"}}>
                <div style={{maxWidth: "900px", margin: "0 auto"}}>
                    <h2 style={{fontSize: "28px", color: "#111827", marginBottom: "30px"}}>My Orders</h2>
                    
                    {orders.length === 0 ? (
                        <div style={{textAlign: "center", padding: "60px", background: "white", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"}}>
                            <h3 style={{color: "#4b5563", marginBottom: "16px"}}>You haven't placed any orders yet.</h3>
                            <button onClick={() => navigate('/products')} style={{padding: "10px 24px", background: "#2563eb", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600"}}>
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        <div style={{display: "flex", flexDirection: "column", gap: "20px"}}>
                            {orders.map(order => (
                                <div key={order._id} style={{background: "white", borderRadius: "12px", padding: "24px", border: "1px solid #e5e7eb", boxShadow: "0 1px 3px 0 rgba(0,0,0,0.1)"}}>
                                    
                                    {/* Order Header */}
                                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f3f4f6", paddingBottom: "16px", marginBottom: "16px"}}>
                                        <div>
                                            <p style={{margin: "0", fontSize: "14px", color: "#6b7280"}}>Order ID</p>
                                            <p style={{margin: "4px 0 0 0", fontWeight: "600", color: "#111827"}}>#{order._id.substring(order._id.length - 8)}</p>
                                        </div>
                                        <div>
                                            <p style={{margin: "0", fontSize: "14px", color: "#6b7280"}}>Total</p>
                                            <p style={{margin: "4px 0 0 0", fontWeight: "600", color: "#111827"}}>₹{order.totalAmount}</p>
                                        </div>
                                        <div style={{textAlign: "right"}}>
                                            <p style={{margin: "0", fontSize: "14px", color: "#6b7280"}}>Status</p>
                                            <span style={{
                                                display: "inline-block", 
                                                marginTop: "4px",
                                                padding: "4px 12px", 
                                                backgroundColor: order.status === "Pending" ? "#fef3c7" : order.status === "Processing" ? "#e0e7ff" : order.status === "Shipped" ? "#e0f2fe" : "#dcfce3",
                                                color: order.status === "Pending" ? "#d97706" : order.status === "Processing" ? "#4f46e5" : order.status === "Shipped" ? "#0284c7" : "#166534",
                                                borderRadius: "9999px",
                                                fontSize: "13px",
                                                fontWeight: "600"
                                            }}>
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Order Items */}
                                    <div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
                                        {order.items?.map((item, idx) => (
                                            <div key={idx} style={{display: "flex", alignItems: "center", gap: "16px"}}>
                                                <div style={{width: "60px", height: "60px", background: "#f3f4f6", borderRadius: "8px", overflow: "hidden"}}>
                                                    {item.product?.image && <img src={item.product.image} alt="Shoe" style={{width: "100%", height: "100%", objectFit: "cover"}} />}
                                                </div>
                                                <div style={{flex: 1}}>
                                                    <h4 style={{margin: "0 0 4px 0", fontSize: "16px", color: "#111827"}}>{item.product?.name || "Product Unavailable"}</h4>
                                                    <p style={{margin: "0", fontSize: "14px", color: "#6b7280"}}>
                                                        Size: {item.size || "Default"} | Qty: {item.quantity}
                                                    </p>
                                                </div>
                                                <div style={{fontWeight: "600", color: "#111827"}}>
                                                    ₹{item.product?.price ? item.product.price * item.quantity : 0}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    {/* Delete/Remove Option for Delivered Orders */}
                                    {order.status === "Delivered" && (
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #f3f4f6' }}>
                                            <button 
                                                onClick={() => handleDeleteOrder(order._id)}
                                                style={{ padding: '8px 16px', background: 'transparent', color: '#ef4444', border: '1px solid #ef4444', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', transition: 'all 0.2s' }}
                                                onMouseOver={(e) => { e.target.style.background = '#fef2f2'; }}
                                                onMouseOut={(e) => { e.target.style.background = 'transparent'; }}
                                            >
                                                Remove Record
                                            </button>
                                        </div>
                                    )}

                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default MyOrders;
