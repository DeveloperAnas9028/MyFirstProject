import { Link } from "react-router-dom"
import '../App.css';
import '../index.css';
import React from 'react'


const Footer = () => {
    return (
        <div>
            <div className="footer">
                <div className="footer-container">

                    <div className="footer-col">
                        <h3>ShoeComm</h3>
                        <p>Premium footwear designed for comfort and performance.</p>
                        <p><strong>"Walk with confidence."</strong></p>
                    </div>

                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul>
                            <li> <Link to="/home">Home</Link></li>
                            <li> <Link to="/products">Shop</Link></li>
                            <li> <Link to="/about">About</Link></li>
                            <li> <Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Customer Support</h4>
                        <ul>
                            <li> <Link to="/">FAQ</Link></li>
                            <li> <Link to="/">Returns</Link></li>
                            <li> <Link to="/">Privacy Policy</Link></li>
                            <li> <Link to="/">Terms & Conditions</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Contact Info</h4>
                        <p>Email: support@shoecomm.com</p>
                        <p>Phone: +91 98765 43210</p>
                        <p>Address: Mumbai, India</p>
                    </div>

                </div>

                <div className="footer-bottom">
                    © 2026 ShoeComm. All rights reserved.
                </div>
            </div>
        </div>
    )
}

export default Footer
