import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Toast from "../components/Toast";

const Checkout = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const selectedSize = location.state?.selectedSize || "Standard";
    
    const [checkoutItems, setCheckoutItems] = useState([]);
    const [totalAmount, setTotalAmount] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    
    const [deliveryDetails, setDeliveryDetails] = useState({
        fullName: "",
        address: "",
        city: "",
        pincode: "",
        phone: ""
    });

    useEffect(() => {
        const fetchCheckoutData = async () => {
            try {
                if (id === "cart") {
                    const userStr = localStorage.getItem("user");
                    if (!userStr) {
                        navigate("/login");
                        return;
                    }
                    const user = JSON.parse(userStr);
                    const res = await axios.get(`http://localhost:5000/api/users/${user._id}/cart`);
                    const cartData = res.data.filter(item => item.product); // Filter hanging refs
                    setCheckoutItems(cartData);
                    
                    const total = cartData.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
                    setTotalAmount(total);
                } else {
                    const res = await axios.get(`http://localhost:5000/api/products/${id}`);
                    setCheckoutItems([{ product: res.data, quantity: 1, size: selectedSize }]);
                    setTotalAmount(res.data.price);
                }
            } catch (error) {
                console.error("Error fetching checkout data:", error);
            }
        };
        fetchCheckoutData();
    }, [id, navigate, selectedSize]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDeliveryDetails(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        
        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) {
                alert("Please login first to place an order.");
                navigate("/login");
                return;
            }
            
            setIsSubmitting(true);
            const user = JSON.parse(userStr);

            // Map frontend cart items into backend expected schema
            const formattedItems = checkoutItems.map(item => ({
                product: item.product._id,
                quantity: item.quantity,
                size: item.size || "Standard"
            }));

            const orderData = {
                userId: user._id,
                items: formattedItems,
                deliveryDetails: deliveryDetails,
                totalAmount: totalAmount
            };

            await axios.post("http://localhost:5000/api/orders", orderData);
            
            window.dispatchEvent(
                new CustomEvent("show-toast", {
                    detail: { message: "Order Placed Successfully!", type: "success" },
                })
            );

            // Show Success Card instead of redirecting
            setOrderPlaced(true);

        } catch (error) {
            console.error("Failed to place order:", error);
            window.dispatchEvent(
                new CustomEvent("show-toast", {
                    detail: { message: "Failed to place order. Please try again.", type: "error" },
                })
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    if (checkoutItems.length === 0 && !orderPlaced) return <h2>Loading Checkout...</h2>;

    return (
        <>
            <Header />
            <Toast />
            
            {orderPlaced && (
                <div style={{
                    position: "fixed",
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: "rgba(255, 255, 255, 0.5)",
                    backdropFilter: "blur(6px)",
                    WebkitBackdropFilter: "blur(6px)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 9999,
                    padding: "20px"
                }}>
                    <div style={{background: "white", padding: "40px", borderRadius: "16px", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)", textAlign: "center", maxWidth: "450px", width: "100%", border: "1px solid #e2e8f0"}}>
                        <div style={{width: "80px", height: "80px", background: "#dcfce7", color: "#16a34a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", margin: "0 auto 20px"}}>
                            ✓
                        </div>
                        <h1 style={{fontSize: "26px", color: "#0f172a", marginBottom: "10px"}}>Order Placed Successfully!</h1>
                        <p style={{color: "#64748b", fontSize: "15px", marginBottom: "30px", lineHeight: "1.5"}}>
                            Thank you for your purchase. Your order has been received and is currently being processed. You can check the status from your account.
                        </p>
                        <button 
                            onClick={() => navigate('/products')}
                            style={{background: "#0f172a", color: "white", padding: "14px 28px", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "600", cursor: "pointer", transition: "transform 0.2s, background 0.2s", width: "100%"}}
                            onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                            onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}

            <div className="checkout-page">
                <div className="checkout-container">
                    
                    <div className="checkout-summary">
                        <h2>Order Summary</h2>
                        <div style={{maxHeight: "400px", overflowY: "auto", paddingRight: "10px"}}>
                            {checkoutItems.map((item, index) => (
                                <div key={index} className="checkout-item">
                                    <img src={item.product.image} alt={item.product.name} />
                                    <div>
                                        <h4>{item.product.name}</h4>
                                        <p className="category" style={{marginBottom: "5px"}}>{item.product.category}</p>
                                        <div style={{display: "flex", gap: "15px", fontSize: "14px", color: "#64748b", margin: "0 0 10px 0"}}>
                                            <p style={{margin: 0}}>Size: <strong>{item.size || "Standard"}</strong></p>
                                            <p style={{margin: 0}}>Qty: <strong>{item.quantity}</strong></p>
                                        </div>
                                        <h3>₹{item.product.price * item.quantity}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="checkout-total" style={{marginTop: "20px", paddingTop: "20px", borderTop: "2px solid #e2e8f0"}}>
                            <h3>Total Payable:</h3>
                            <h3 style={{color: '#3b82f6'}}>₹{totalAmount}</h3>
                        </div>
                    </div>

                    <div className="checkout-form-container">
                        <h2>Delivery Details</h2>
                        <form onSubmit={handlePlaceOrder} className="checkout-form">
                            
                            <div className="form-group">
                                <label>Full Name</label>
                                <input 
                                    type="text" 
                                    name="fullName" 
                                    value={deliveryDetails.fullName} 
                                    onChange={handleChange} 
                                    placeholder="Enter your full name" 
                                    required 
                                />
                            </div>

                            <div className="form-group">
                                <label>Address</label>
                                <textarea 
                                    name="address" 
                                    value={deliveryDetails.address} 
                                    onChange={handleChange} 
                                    placeholder="House No, Street, Landmark" 
                                    rows="3" 
                                    required 
                                ></textarea>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>City</label>
                                    <input 
                                        type="text" 
                                        name="city" 
                                        value={deliveryDetails.city} 
                                        onChange={handleChange} 
                                        placeholder="Enter city" 
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Pincode</label>
                                    <input 
                                        type="text" 
                                        name="pincode" 
                                        value={deliveryDetails.pincode} 
                                        onChange={handleChange} 
                                        placeholder="e.g. 110001" 
                                        required 
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>
                                <div style={{display: "flex", alignItems: "center", border: "1px solid #cbd5e1", borderRadius: "8px", background: "#f8fafc", overflow: "hidden"}}>
                                    <span style={{padding: "12px 16px", background: "#e2e8f0", color: "#475569", fontWeight: "600", borderRight: "1px solid #cbd5e1"}}>
                                        +91
                                    </span>
                                    <input 
                                        type="tel" 
                                        name="phone" 
                                        value={deliveryDetails.phone} 
                                        onChange={handleChange} 
                                        placeholder="10-digit mobile number" 
                                        required 
                                        style={{border: "none", borderRadius: "0", flex: 1, outline: "none", padding: "12px 16px", background:"transparent"}}
                                    />
                                </div>
                            </div>

                            <button type="submit" className="place-order-btn" disabled={isSubmitting}>
                                {isSubmitting ? "Placing Order..." : "Place Order"}
                            </button>
                        </form>
                    </div>

                </div>
            </div>

            <Footer />
        </>
    );
};

export default Checkout;
