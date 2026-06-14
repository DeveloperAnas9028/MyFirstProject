import React, { useEffect, useState } from 'react'
import Header from "../components/Header"
import Footer from "../components/Footer"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
    const [cartItems, setCartItems] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const fetchCart = async () => {
        try {
            const userStr = localStorage.getItem("user")
            if (!userStr) {
                navigate("/login")
                return
            }
            const user = JSON.parse(userStr)
            const res = await axios.get(`http://localhost:5000/api/users/${user._id}/cart`)
            setCartItems(res.data)
        } catch (err) {
            console.error("Failed to fetch cart", err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCart()
    }, [])

    const handleRemove = async (productId) => {
        try {
            const userStr = localStorage.getItem("user")
            if (!userStr) return
            const user = JSON.parse(userStr)
            await axios.delete(`http://localhost:5000/api/users/${user._id}/cart/${productId}`)
            // refresh cart
            fetchCart()
        } catch (error) {
            console.error(error)
        }
    }

    const updateQuantity = async (productId, currentQuantity, change) => {
        try {
            const userStr = localStorage.getItem("user")
            if (!userStr) return
            const user = JSON.parse(userStr)
            
            const newQuantity = currentQuantity + change
            
            // If dropping below 1, invoke remove
            if (newQuantity <= 0) {
                return handleRemove(productId)
            }

            // Optimistic UI Update for instant feel
            setCartItems(prevItems => 
                prevItems.map(item => 
                    item.product._id === productId 
                        ? { ...item, quantity: newQuantity } 
                        : item
                )
            )

            await axios.put(`http://localhost:5000/api/users/${user._id}/cart/${productId}`, { quantity: newQuantity })
            
        } catch (error) {
            console.error("Failed to update quantity:", error)
            // Rollback on failure
            fetchCart()
        }
    }

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => {
            if (item.product && item.product.price) {
                return total + (item.product.price * item.quantity)
            }
            return total
        }, 0)
    }

    return (
        <>
            <Header />
            <div className="cart-page" style={{ padding: '100px', minHeight: '60vh', maxWidth: '1200px', margin: '0 auto' }}>
                <h1 style={{ marginBottom: '36px', borderBottom: '2px solid #ddd', paddingBottom: '18px' }}>Your Shopping Cart</h1>
                
                {loading ? (
                    <p style={{ fontSize: '18px' }}>Loading cart...</p>
                ) : cartItems.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '50px 0' }}>
                        <h2 style={{ color: '#666' }}>Your cart is currently empty.</h2>
                        <button onClick={() => navigate('/products')} style={{ borderRadius:'5px',marginTop: '20px', padding: '10px 20px', background: '#000', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '16px' }}>
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <div className="cart-container" style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                        <div className="cart-items" style={{ flex: '2', minWidth: '300px' }}>
                            {cartItems.map((item, index) => (
                                item.product ? (
                                    <div key={index} className="cart-item" style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', padding: '15px', marginBottom: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                        <div 
                                            style={{ width: '100px', height: '100px', flexShrink: 0, marginRight: '20px', cursor: 'pointer' }}
                                            onClick={() => navigate(`/shop-product/${item.product._id}`)}
                                        >
                                            <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <h3 style={{ margin: '0 0 10px 0', fontSize: '20px' }}>{item.product.name}</h3>
                                            <p style={{ margin: '0 0 5px 0', color: '#666' }}>Category: {item.product.category}</p>
                                            <p style={{ margin: '0 0 5px 0', color: '#e53935', fontWeight: 'bold' }}>₹{item.product.price}</p>
                                            {item.size && <p style={{ margin: '0 0 10px 0', color: '#64748b', fontSize: '14px' }}>Size: <strong>{item.size}</strong></p>}
                                            
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '10px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
                                                    <button 
                                                        onClick={() => updateQuantity(item.product._id, item.quantity, -1)}
                                                        style={{ background: '#f5f5f5', border: 'none', padding: '5px 12px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', color: '#333' }}
                                                    >
                                                        -
                                                    </button>
                                                    <span style={{ padding: '5px 15px', background: 'white', fontWeight: '500' }}>
                                                        {item.quantity}
                                                    </span>
                                                    <button 
                                                        onClick={() => updateQuantity(item.product._id, item.quantity, 1)}
                                                        style={{ background: '#f5f5f5', border: 'none', padding: '5px 12px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', color: '#333' }}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <button onClick={() => handleRemove(item.product._id)} style={{ padding: '8px 15px', background: '#ff4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', transition: '0.2s' }}>
                                            Remove
                                        </button>
                                    </div>
                                ) : null
                            ))}
                        </div>
                        <div className="cart-summary" style={{ flex: '1', minWidth: '250px', background: '#f9f9f9', padding: '25px', borderRadius: '8px', border: '1px solid #eee', height: 'fit-content' }}>
                            <h2 style={{ marginTop: '0', marginBottom: '20px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>Order Summary</h2>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '18px' }}>
                                <span>Subtotal</span>
                                <strong>₹{calculateTotal()}</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px', fontSize: '16px', color: '#666' }}>
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px', fontSize: '22px', borderTop: '2px solid #ddd', paddingTop: '15px' }}>
                                <strong>Total</strong>
                                <strong>₹{calculateTotal()}</strong>
                            </div>
                            <button 
                                onClick={() => navigate('/checkout/cart')}
                                style={{ width: '100%', padding: '15px', background: 'rgb(37 99 235)', color: '#fff', border: 'none', fontSize: '16px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </>
    )
}

export default Cart
