import { Link } from "react-router-dom"
import React from 'react'

import '../App.css';
import '../index.css';

import Header from "../components/Header"
import Footer from "../components/Footer"
import { ArrowRight, Truck, ShieldCheck, RefreshCcw, Crown, Star } from 'lucide-react';

import Shoe from "../assets/images/Shoe.png"
import Screenshot from "../assets/images/Screenshot.png"

const products = [
    {
        id: 1,
        name: "Black Sneaker Shoe",
        price: 899,
        image: Screenshot,
        category: "Sneakers",
        desc: "Comfortable running sneakers perfect for everyday use."
    },
    {
        id: 2,
        name: "AirFlex Running Shoes",
        price: 999,
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQzHleavKWzxn_eh-_2r_Iu_VqrT8vM1nMJdN39NpBOVqcs-2Jvj-fpYZCd5Z3s2r2OHBfIJwBvOOC2wQjWtfGHhK797ox9QACsHNIU_vzEqpyMWd8Z8geySHg",
        category: "Running",
        desc: "Lightweight running shoes designed with breathable mesh and flexible sole for long-distance comfort."
    },
    {
        id: 3,
        name: "Urban Street Casuals",
        price: 499,
        image: "https://s.alicdn.com/@sc04/kf/H161e4e7f995a4d628b8a71456835d814u/Modern-Classic-Men-Casual-Shoes-Sneakers-for-Walking-Urban-Street-Style-Durable-Comfort-Daily-Use-Fashion-Shoes.jpg_300x300.jpg",
        category: "Casual",
        desc: "Stylish everyday casual shoes with durable rubber outsole and soft inner cushioning."
    },
    {
        id: 4,
        name: "Stride Sports Trainer",
        price: 795,
        image: "https://prokicksports.com/cdn/shop/files/Stride-3.jpg?v=1746621005",
        category: "Sports",
        desc: "High-performance training shoes built for gym workouts and intense physical activities."
    }
]

const Home = () => {
    return (
        <>
            <Header />

            {/* Modern Hero Section */}
            <div className="home-hero-section">
                <div className="home-hero-content">
                    <span className="hero-badge"><Star size={16} color="#eab308" fill="#eab308"/> New Collection Arrived</span>
                    <h1>Every Step Defines Your <span>Journey.</span></h1>
                    <p>Push beyond limits with footwear designed for comfort, speed, and confidence. Because greatness begins from the ground up.</p>
                    <div className="hero-cta-group">
                        <Link to="/products" className="btn-primary">Shop Now <ArrowRight size={20}/></Link>
                        <Link to="/about" className="btn-secondary">Our Story</Link>
                    </div>
                </div>
                <div className="home-hero-image">
                    <div className="glow-circle"></div>
                    <img src={Shoe} alt="Premium Shoe" />
                </div>
            </div>

            {/* Featured Products Section */}
            <div className="home-featured-section">
                <div className="section-header">
                    <h2>Featured Collection</h2>
                    <div className="heading-line"></div>
                </div>

                <div className="products-cards">
                    {products.map((product) => (
                        <div key={product.id} className="product-card">
                            <Link to={`/product/${product.id}`}>
                                <div className="product_image">
                                    <img src={product.image} alt={product.name} />
                                </div>
                            </Link>
                            <div className="product_desc">
                                <h3>{product.name}</h3>
                                <p className="price">₹{product.price}</p>
                                <Link to={`/product/${product.id}`}>
                                    <button className="cart-btn">View Details</button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="view-all-container">
                    <Link to="/products" className="view-all-btn">View All Products</Link>
                </div>
            </div>

            <div className="sectiondivider">
            </div>

            {/* Modern Features Section */}
            <div className="home-benefits-section">
                <div className="section-header">
                    <h2>Why Shop With Us?</h2>
                    <div className="heading-line"></div>
                </div>
                <div className="benefits-grid">
                    <div className="benefit-card">
                        <div className="benefit-icon"><Truck size={32} /></div>
                        <h3>Free Delivery</h3>
                        <p>Get free delivery on all orders above ₹999.</p>
                    </div>
                    <div className="benefit-card">
                        <div className="benefit-icon"><ShieldCheck size={32} /></div>
                        <h3>Secure Payment</h3>
                        <p>All transactions are protected and encrypted.</p>
                    </div>
                    <div className="benefit-card">
                        <div className="benefit-icon"><RefreshCcw size={32} /></div>
                        <h3>Easy Returns</h3>
                        <p>Hassle-free 7-day return policy.</p>
                    </div>
                    <div className="benefit-card">
                        <div className="benefit-icon"><Crown size={32} /></div>
                        <h3>Premium Quality</h3>
                        <p>Crafted with high-quality durable materials.</p>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default Home;
