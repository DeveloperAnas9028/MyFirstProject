import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { triggerToast } from "../../components/Toast";

const Products = () => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    const fetchProducts = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/products");
            setProducts(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/products/delete/${id}`);
            fetchProducts();
            triggerToast("Product deleted successfully!", "success")
        } catch (error) {
            console.error(error);
            triggerToast("Error deleting product", "error");
        }
    };

    return (
        <div>
            <h2>Products</h2>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p._id}>
                            <td>{p._id}</td>
                            <td>{p.name}</td>
                            <td>₹{p.price}</td>
                            <td className="EditDelete">
                                <button className="edit edit2" onClick={() => navigate(`/admin/dashboard/edit-product/${p._id}`)}>Edit</button>
                                <button className="delete" onClick={() => handleDelete(p._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Products