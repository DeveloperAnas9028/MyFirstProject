import React from 'react'
import { Link } from "react-router-dom"
import { useState } from 'react'
import axios from "axios"
import Toast from "../components/Toast"

const Register = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleRegister = async (e) => {

        e.preventDefault()

        try {

            const res = await axios.post(
                "http://localhost:5000/api/auth/register",
                {
                    name,
                    email,
                    password
                })

            window.dispatchEvent(
                new CustomEvent("show-toast", {
                    detail: { message: res.data.message || "User registered successfully!", type: "success" },
                })
            )

        } catch (error) {

            window.dispatchEvent(
                new CustomEvent("show-toast", {
                    detail: { message: error.response?.data?.message || "Registration failed.", type: "error" },
                })
            )

        }

    }

    return (
        <>
            <Toast />
            <div className="register-section">
                <div className="register-card">
                    <h2>Create Your Account</h2>

                    <form onSubmit={handleRegister}>
                        <input type="text" 
                               placeholder="Full Name" 
                               required
                               onChange={(e)=>setName(e.target.value)} />
                       
                        <input type="email"
                               placeholder="Email Address" 
                               required
                               onChange={(e)=>setEmail(e.target.value)} />
                       
                        <input type="password" 
                               placeholder="Create Password"
                               required
                               onChange={(e)=>setPassword(e.target.value)} />
                       
                        <input type="password" placeholder="Confirm Password" required />

                        <button type="submit">Register</button>

                        <p className="login-text">
                            Already have an account?
                            <Link to="/login">Login</Link>
                            {/* <a href="login.html">Login</a> */}
                        </p>
                    </form>
                </div>
            </div>

        </>
    )
}

export default Register