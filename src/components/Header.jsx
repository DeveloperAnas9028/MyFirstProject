import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Home, ShoppingBag, Info, ShoppingCart, Phone, User, Package, LogOut, ChevronDown } from 'lucide-react';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const isActive = (path) => location.pathname === path ? "active-nav" : "";

    return (
        <div className="header-wrapper">
            <div className="header-container">
                <div className="header-capsule">
                    
                    {/* Logo Section */}
                    <div className="header-logo">
                        <Link to="/home" className='shoecomm'>
                            <h1>Shoe<span>Comm</span></h1>
                        </Link>
                    </div>

                    {/* Nav Links */}
                    <ul className="nav-links">
                        <Link to="/home" className={`nav ${isActive('/home')}`}><Home size={18}/> Home</Link>
                        <Link to="/products" className={`nav ${isActive('/products')}`}><ShoppingBag size={18}/> Shop</Link>
                        <Link to="/about" className={`nav ${isActive('/about')}`}><Info size={18}/> About</Link>
                        <Link to="/cart" className={`nav ${isActive('/cart')}`}><ShoppingCart size={18}/> Cart</Link>
                        <Link to="/contact" className={`nav ${isActive('/contact')}`}><Phone size={18}/> Contact Us</Link>
                    </ul>

                    {/* Right Action Area */}
                    <div className="header-actions">
                        <div className="capsule-profile" ref={dropdownRef} onClick={() => setDropdownOpen(!dropdownOpen)}>
                            <div className="user-icon-bg">
                                <User size={20} color="#1e3a8a" />
                            </div>
                            <ChevronDown size={16} className={`dropdown-arrow ${dropdownOpen ? 'rotate' : ''}`} />
                            
                            {dropdownOpen && (
                                <div className="profile-dropdown" onClick={(e) => e.stopPropagation()}>
                                    <button onClick={() => navigate('/my-orders')}><Package size={16}/> My Orders</button>
                                    <div className="dropdown-divider"></div>
                                    <button onClick={handleLogout} className="logout-btn"><LogOut size={16}/> Logout</button>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Header;