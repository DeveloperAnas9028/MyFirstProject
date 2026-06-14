import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import Toast from "../components/Toast"

const Login = () => {
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = async (e) => {

        e.preventDefault()

        try {

            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email,
                    password
                })

            localStorage.setItem("token", res.data.token)
            localStorage.setItem("user", JSON.stringify(res.data.user))

            if (res.data.user.role === "admin") {
    
                navigate("/admin/dashboard")

            } else {

                navigate("/home")

            }

        } catch (error) {

            window.dispatchEvent(
                new CustomEvent("show-toast", {
                    detail: { message: "Invalid credentials. Please try again.", type: "error" },
                })
            )

        }

    }

    return (
        <>
            <Toast />
            <div className="login-section">
            <div className="login-card">
                <h2>Login to Your Account</h2>

                <form id="my_form" onSubmit={handleLogin}>
                    <input type="email"
                        placeholder="Enter your email"
                        required
                        onChange={(e) => setEmail(e.target.value)} />


                    <input
                        type="password"
                        placeholder="Enter your password"
                        required
                        onChange={(e) => setPassword(e.target.value)} />

                    <div className="login-options">
                        <label>
                            <input type="checkbox" /> Remember me
                        </label>
                        <a href="#">Forgot password?</a>
                    </div>

                    <button type="submit">Login</button>

                    <p className="register-text">
                        Don't have an account?
                        <Link to="/register">Register</Link>
                        {/* <a href="register.html">Register</a> */}
                    </p>
                </form>
            </div>
        </div>
        </>
    )
}

export default Login