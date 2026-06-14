import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { triggerToast } from "../../components/Toast";

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/products/${id}`);
                const prod = res.data;
                setName(prod.name || "");
                setPrice(prod.price || "");
                setCategory(prod.category || "");
                setDescription(prod.description || "");
                setImage(prod.image || "");
                setIsLoading(false);
            } catch (error) {
                console.error("Failed to fetch product:", error);
                triggerToast("Failed to load product details.", "error");
                setIsLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.put(`http://localhost:5000/api/products/update/${id}`, {
                name,
                price,
                category,
                description,
                image
            });

            triggerToast("Product Updated Successfully!", "success");
            navigate("/admin/dashboard/products");

        } catch (error) {
            triggerToast("Error updating product.", "error");
            console.error(error);
        }
    }

    if (isLoading) return <h2 style={{padding: "20px"}}>Loading Edit Form...</h2>;

    return (
        <div>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px"}}>
                <h2>Edit Product</h2>
                <button 
                    onClick={() => navigate("/admin/dashboard/products")}
                    style={{padding: "8px 16px", background:"#e2e8f0", color:"#0f172a", border:"none", borderRadius: "6px", cursor: "pointer"}}
                >
                    Back to Products
                </button>
            </div>

            <form className="admin-form" onSubmit={handleSubmit}>
                <input name="name" value={name} placeholder="Product Name" onChange={(e) => setName(e.target.value)} required />
                <input name="price" value={price} placeholder="Price" onChange={(e) => setPrice(e.target.value)} required />
                <input name="category" value={category} placeholder="Category" onChange={(e) => setCategory(e.target.value)} />
                <input name="image" value={image} placeholder="Image URL" onChange={(e) => setImage(e.target.value)} />
                
                <textarea className="descrip"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                
                <button type="submit">Update Product</button>
            </form>
        </div>
    );
};

export default EditProduct;
