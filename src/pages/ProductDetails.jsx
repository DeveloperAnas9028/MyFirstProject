import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import product_no from "../data/productsforHome"
import Toast from "../components/Toast"

const ProductDetails = () => {

    const { id } = useParams()
    const product = product_no.find(p => p.id === Number(id))
    
    const [selectedSize, setSelectedSize] = useState(null)
    const [mainImage, setMainImage] = useState(product?.image || "")
    const [activeImageIndex, setActiveImageIndex] = useState(0)
    
    // Reset mainImage when product changes (if it were dynamic)
    useEffect(() => {
        if (product) setMainImage(product.image);
    }, [product]);

    const allSizes = [7, 8, 9, 10, 11, 12]

    if (!product) return <h2>Product Not Found</h2>

    return (
        <>
            <Header />
            <Toast />
            <div className="product-page">
                <div className="product-container">
                    
                    <div className="product-image-container">
                        <div className="product-gallery">
                            {/* Placeholder for multiple images. Reusing main image since local data only has 1 URL */}
                            <div 
                                className={`gallery-thumbnail ${activeImageIndex === 0 ? "active" : ""}`}
                                onMouseEnter={() => { setMainImage(product.image); setActiveImageIndex(0) }}
                                onClick={() => { setMainImage(product.image); setActiveImageIndex(0) }}
                            >
                                <img src={product.image} alt="thumbnail 1"/>
                            </div>
                            <div 
                                className={`gallery-thumbnail ${activeImageIndex === 1 ? "active" : ""}`}
                                onMouseEnter={() => { setMainImage(product.image); setActiveImageIndex(1) }}
                                onClick={() => { setMainImage(product.image); setActiveImageIndex(1) }}
                            >
                                <img src={product.image} alt="thumbnail 2" style={{filter: "brightness(0.9)"}}/>
                            </div>
                            <div 
                                className={`gallery-thumbnail ${activeImageIndex === 2 ? "active" : ""}`}
                                onMouseEnter={() => { setMainImage(product.image); setActiveImageIndex(2) }}
                                onClick={() => { setMainImage(product.image); setActiveImageIndex(2) }}
                            >
                                 <img src={product.image} alt="thumbnail 3" style={{filter: "contrast(1.2)"}}/>
                            </div>
                        </div>
                        <div className="product-image-main">
                            <img src={mainImage} alt={product.name}/>
                        </div>
                    </div>

                    <div className="product-info">
                        <h1>{product.name}</h1>
                        <p className="category">{product.category}</p>
                        <p className="desc">{product.desc}</p>

                        <div className="size-selector-container">
                            <p>Size:</p>
                            <div className="sizes">
                                {allSizes.map(size => (
                                    <button 
                                        key={size}
                                        className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                                        onClick={() => setSelectedSize(size)}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <h2>₹{product.price}</h2>

                        <div className="product-buttons">
                            <button className="add_cart" onClick={() => {
                                window.dispatchEvent(
                                    new CustomEvent("show-toast", {
                                      detail: { message: "This is a local demo product. Please shop the main store to Add to Cart!", type: "error" },
                                    })
                                )
                            }}>Add to Cart</button>

                            <button className="buy_now" onClick={() => {
                                window.dispatchEvent(
                                    new CustomEvent("show-toast", {
                                      detail: { message: "This is a local demo product. Please shop the main store to Buy Now!", type: "error" },
                                    })
                                )
                            }}>Buy Now</button>
                        </div>

                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ProductDetails