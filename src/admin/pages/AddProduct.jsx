import React, { useState } from "react";
import axios from "axios";
import { triggerToast } from "../../components/Toast";


// const AddProduct = () => {

//   const [product,setProduct] = useState({
//     name:"",
//     price:"",
//     category:"",
//     image:""
//   });

//   const handleChange = (e)=>{
//     setProduct({...product,[e.target.name]:e.target.value})
//   };

//   const handleSubmit=(e)=>{
//     e.preventDefault();
//     console.log(product);
//     alert("Product Added (demo)");
//   };
const AddProduct = () => {

  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState("")

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await axios.post(
        "http://localhost:5000/api/products/add",
        {
          name,
          price,
          category,
          description,
          image
        })

      triggerToast("Product Added Successfully!", "success");

      // Reset form
      setName(""); setPrice(""); setCategory(""); setDescription(""); setImage("");

    } catch (error) {

      triggerToast("Error adding product", "error");

    }

  }


  return (

    <div>
      <h2>Add Product</h2>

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
        <button type="submit">Add Product</button>

      </form>

    </div>

  );
};

export default AddProduct; 