
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./admin/Dashboard";
import Home from "./pages/Home"
import Products from "./pages/Products"
import About from "./pages/About"
import Contact from './pages/Contact'
import ProductDetails from "./pages/ProductDetails"
import ProductDetail_Shop from "./pages/ProductDetail_Shop"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import MyOrders from "./pages/MyOrders"

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/home" element={<Home />} />

        <Route path="/admin/dashboard/*" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/shop-product/:id" element={<ProductDetail_Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout/:id" element={<Checkout />} />
        <Route path="/my-orders" element={<MyOrders />} />



      </Routes>

    </BrowserRouter>
  );
}

export default App;