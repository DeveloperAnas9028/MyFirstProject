import axios from "axios"
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import Footer from "../components/Footer"
import Header from "../components/Header"
// import { products } from "../data/productforShop"
import CustomDropdown from "./CustomDropdown";

const Products = () => {

    const [dbProducts, setdbProducts] = useState([])
    // const allProducts = [...products, ...dbProducts]
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("")
    const [brand, setBrand] = useState("")
    const [price, setPrice] = useState("")


    const filteredProducts = dbProducts.filter((product) => {

        const matchSearch =
            search === "" || product.name.toLowerCase().includes(search.toLowerCase())

        const matchCategory =
            category === "" || product.category === category

        const matchBrand = 
            brand === "" || product.name.toLowerCase().includes(brand.toLowerCase()) || (product.description && product.description.toLowerCase().includes(brand.toLowerCase()))

        let matchPrice = true;
        if (price === "₹500 - ₹1000") matchPrice = product.price >= 500 && product.price <= 1000;
        else if (price === "₹1000 - ₹2000") matchPrice = product.price > 1000 && product.price <= 2000;
        else if (price === "₹2000 - ₹3000") matchPrice = product.price > 2000 && product.price <= 3000;
        else if (price === "₹3000+") matchPrice = product.price > 3000;

        return matchSearch && matchCategory && matchBrand && matchPrice
    })


    useEffect(() => {
        const fetchProducts = async () => {
            const res = await axios.get("http://localhost:5000/api/products")
            setdbProducts(res.data)
        }

        fetchProducts()
    }, [])


    return (
        <>
            <Header />
            <div className="filter-bar">
                <div className="filter-bar-container">
                    <div className="filter-bar-objects">
                        
                        {/* Elegant Search Input */}
                        <div className="search-wrapper">
                            <input 
                                type="text"
                                placeholder="Search premium shoes..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)} 
                            />
                            <button className="search" type="button">
                                <svg width="16" height="16" viewBox="0 0 17 18" xmlns="http://www.w3.org/2000/svg">
                                    <g fill="none" fillRule="evenodd">
                                        <path d="m11.618 9.897 4.225 4.212c.092.092.101.232.02.313l-1.465 1.46c-.081.081-.221.072-.314-.02l-4.216-4.203" fill="#ffffff"></path>
                                        <path d="m6.486 10.901c-2.42 0-4.381-1.956-4.381-4.368 0-2.413 1.961-4.369 4.381-4.369 2.42 0 4.381 1.956 4.381 4.369 0 2.413-1.961 4.368-4.381 4.368m0-10.835c-3.582 0-6.486 2.895-6.486 6.467 0 3.572 2.904 6.467 6.486 6.467 3.582 0 6.486-2.895 6.486-6.467 0-3.572-2.904-6.467-6.486-6.467" fill="#ffffff"></path>
                                    </g>
                                </svg>
                            </button>
                        </div>

                        {/* Modern Dropdowns */}
                        <div className="selection">
                            <CustomDropdown 
                                placeholder="Category"
                                options={["Sports", "Running", "Casual", "Formal"]}
                                onSelect={(value) => setCategory(value)}
                            />
                            <CustomDropdown 
                                placeholder="Brand"
                                options={["Nike", "Adidas", "Puma", "Reebok"]}
                                onSelect={(value) => setBrand(value)} 
                            />
                            <CustomDropdown 
                                className="cd3"
                                placeholder="Price"
                                options={["₹100 - ₹300", "₹300 - ₹500", "₹500 - ₹1000", "₹1000 - ₹2000", "₹2000 - ₹3000", "₹3000+"]}
                                onSelect={(value) => setPrice(value)} 
                            />
                        </div>

                    </div>
                </div>
            </div>


            <div className="all-products">
                {/* 
                {filteredProducts.map((product) => (

                    <div className="new-product" key={product.id}>


                        <Link to={`/shop-product/${product.id}`} className='product_links'>

                            <img src={product.image} alt={product.name} />

                            <h4>{product.name}</h4>

                            <p>₹{product.price}</p>

                        </Link>

                        <div className="cart">

                            <button className="btn1">Add To Cart</button>

                            <Link to={`/shop-product/${product.id}`}>
                                <button className="btn2">Buy Now</button>
                            </Link>

                        </div> */}
                {filteredProducts.map(product => (

                    <div className="new-product" key={product._id}>

                        <Link to={`/shop-product/${product._id}`} className='product_links'>
                            <img src={product.image} alt={product.name} />

                            <h4>{product.name}</h4>

                            <p className="price">₹{product.price}</p>
                            <p className="category1">{product.category}</p>
                        </Link>

                        <div className="cart">

                            <Link to={`/shop-product/${product._id}`}>
                                <button className="btn1">Add To Cart</button>
                            </Link>

                            <Link to={`/shop-product/${product._id}`}>
                                <button className="btn2">Buy Now</button>
                            </Link>


                        </div>
                    </div>
                ))}

            </div>

            <Footer />
        </>
    )
}

export default Products