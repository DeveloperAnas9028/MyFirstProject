import React, { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom"


import './admin.css';
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import Product from "./pages/Product";
import Orders from "./pages/Orders";
import Users from "./pages/Users";


import { Navigate, useNavigate } from "react-router-dom";
import Toast from "../components/Toast";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const data = [
  { name: "Jan", sales: 10 },
  { name: "Feb", sales: 18 },
  { name: "Mar", sales: 12 },
  { name: "Apr", sales: 25 }
];

const COLORS = ['#e11d48', '#f97316', '#1e3a8a', '#0d9488'];
const totalSales = data.reduce((sum, item) => sum + item.sales, 0);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', padding: '12px 16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', borderRadius: '8px' }}>
        <p style={{ margin: 0, fontWeight: '600', color: '#0f172a', marginBottom: '8px' }}>{label}</p>
        <p style={{ margin: 0, color: '#22c55e', fontSize: '15px' }}>
          sales : {payload[0].value}
        </p>
      </div>
    );
  }
  return null;
};

const AdminDashboard = () => {

  const navigate = useNavigate()
  const [sidebar, setSidebar] = useState(false);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalOrders] = useState(2); // Simulated orders since there is no order backend yet

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, usersRes] = await Promise.all([
          axios.get("http://localhost:5000/api/products"),
          axios.get("http://localhost:5000/api/users")
        ]);
        setTotalProducts(productsRes.data.length);
        setTotalUsers(usersRes.data.length);
      } catch (error) {
        console.error("Error fetching dashboard statistics", error);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user")
    navigate("/login")
  }

  return (
    <div className="admin-container">
      <Toast />

      {/* Top Navbar */}

      <div className="admin-navbar">
        <div className="hamburger" onClick={() => setSidebar(!sidebar)}>
          ☰
        </div>
        <h2>Admin Panel</h2>
        <div className="admin-user">
          <button className="log-out" onClick={handleLogout}>Log Out</button>
        </div>
      </div>

      {/* End Top Navbar */}
      {/* Sidebar */}

      <div className={sidebar ? "sidebar active" : "sidebar"}>
        <ul className="unordered">
          <li> <Link to="/admin/dashboard" className="links">Dashboard</Link></li>
          <li> <Link to="/admin/dashboard/add-product" className="links">Add Product</Link></li>
          <li> <Link to="/admin/dashboard/products" className="links">Products</Link></li>
          <li> <Link to="/admin/dashboard/orders" className="links">Orders</Link></li>
          <li> <Link to="/admin/dashboard/users" className="links">Users</Link></li>
        </ul>
      </div>

      <div className={sidebar ? "admin-content shift" : "admin-content"}>

        <Routes>

          {/* Dashboard */}
          <Route path="/" element={
            <>
              <h1>Dashboard</h1>

              <div className="dashboard-cards">
                <div className="card">
                  <h3>Total Orders</h3>
                  <p className="card-number">{totalOrders}</p>
                </div>

                <div className="card">
                  <h3>Total Products</h3>
                  <p className="card-number">{totalProducts}</p>
                </div>

                <div className="card">
                  <h3>Total Users</h3>
                  <p className="card-number">{totalUsers}</p>
                </div>
              </div>

              {/* Charts Section */}
              <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginTop: '20px' }}>
                
                {/* Donut Chart Summary */}
                <div className="chart-box" style={{ flex: '1 1 350px' }}>
                  <h3 style={{ marginBottom: '-10px' }}>Sales Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={data}
                        innerRadius={90}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="sales"
                        nameKey="name"
                        isAnimationActive={true}
                        animationDuration={1500}
                        animationEasing="ease-out"
                      >
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
                        <tspan x="50%" dy="-10" fontSize="16" fill="#64748b">Total Sales</tspan>
                        <tspan x="50%" dy="30" fontSize="34" fontWeight="bold" fill="#0f172a">{totalSales}</tspan>
                      </text>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Bar Chart Details */}
                <div className="chart-box" style={{ flex: '1 1 450px' }}>
                  <h3>Monthly Sales</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13}} dx={-10} />
                      <Tooltip content={<CustomTooltip />} cursor={{fill: '#f1f5f9'}} />
                      <Bar dataKey="sales" fill="#22c55e" radius={[6, 6, 0, 0]} maxBarSize={60} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

              </div>
            </>
          }
          />

          <Route path="add-product" element={<AddProduct />} />
          <Route path="edit-product/:id" element={<EditProduct />} />
          <Route path="products" element={<Product />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />

        </Routes>

      </div>
    </div>
  );
};

export default AdminDashboard;
