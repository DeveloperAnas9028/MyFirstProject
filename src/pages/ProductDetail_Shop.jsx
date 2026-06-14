import { ShoppingCart, Zap, Star } from "lucide-react"
import { useParams } from "react-router-dom"
import axios from "axios"
import { useEffect, useState } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Toast from "../components/Toast"

const ShopProduct = () => {

const { id } = useParams()

const [product,setProduct] = useState(null)
const [isAdding, setIsAdding] = useState(false)
const [selectedSize, setSelectedSize] = useState(null)
const [mainImage, setMainImage] = useState("")
const [activeImageIndex, setActiveImageIndex] = useState(0)
const navigate = require('react-router-dom').useNavigate()

const allSizes = [7, 8, 9, 10, 11, 12]

useEffect(()=>{

const fetchProduct = async()=>{

try{

const res = await axios.get(`http://localhost:5000/api/products/${id}`)

setProduct(res.data)
setMainImage(res.data.image)

}catch(error){

console.log(error)

}

}

fetchProduct()

},[id])

const handleAddToCart = async () => {
    try {
        const userStr = localStorage.getItem("user")
        if (!userStr) {
            alert("Please login first!")
            navigate("/login")
            return
        }
        if (!selectedSize) {
            window.dispatchEvent(
                new CustomEvent("show-toast", {
                  detail: { message: "Please select a size first!", type: "error" },
                })
            );
            return;
        }

        setIsAdding(true)
        const user = JSON.parse(userStr)
        await axios.post(`http://localhost:5000/api/users/${user._id}/cart`, { productId: product._id, quantity: 1, size: selectedSize })
        
        window.dispatchEvent(
            new CustomEvent("show-toast", {
              detail: { message: "Product added to cart!", type: "success" },
            })
        );
        // navigate("/cart") // Removed redirect to allow continuous shopping
    } catch (error) {
        console.error("Failed to add to cart", error)
        window.dispatchEvent(
            new CustomEvent("show-toast", {
              detail: { message: "Failed to add product to cart.", type: "error" },
            })
        );
    } finally {
        setIsAdding(false)
    }
}


if(!product){
return <h2>Loading...</h2>
}

return (

<>
<Header/>
<Toast />
<div className="product-page">

<div className="product-container">

<div className="product-image-container">
    <div className="product-gallery">
        {/* Placeholder for multiple images. Reusing main image since DB only has 1 URL */}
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
            <img src={product.image} alt="thumbnail 2" style={{filter: "brightness(0.85)"}}/>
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

<div style={{display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px'}}>
    <span className="category">{product.category}</span>
    <div style={{display: 'flex', alignItems: 'center', gap: '4px', color: '#fbbf24', fontSize: '14px', fontWeight: '600'}}>
        <Star size={16} fill="#fbbf24" color="#fbbf24"/> 4.8 (124 Reviews)
    </div>
</div>

<p className="desc">{product.description}</p>

<div className="size-selector-container">
    <p>Select Size (UK/India)</p>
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

<div className="product-price">
    ₹{product.price}
    <span>₹{Math.floor(product.price * 1.4)}</span>
</div>

<div className="product-buttons">

<button className="add_cart" onClick={handleAddToCart} disabled={isAdding}>
    <ShoppingCart size={20} />
    {isAdding ? "Adding..." : "Add To Cart"}
</button>

<button className="buy_now" onClick={() => {
    if (!selectedSize) {
        window.dispatchEvent(
            new CustomEvent("show-toast", {
              detail: { message: "Please select a size first!", type: "error" },
            })
        );
        return;
    }
    navigate(`/checkout/${product._id}`, { state: { selectedSize } })
}}>
    <Zap size={20} />
    Buy Now
</button>

</div>

</div>

</div>

</div>

<Footer/>
</>

)

}

export default ShopProduct