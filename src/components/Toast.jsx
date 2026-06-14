import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "../admin/admin.css";

const Toast = () => {
    const [toasts, setToasts] = useState([]);
    const location = useLocation();
    
    // Check if current route should have top toast
    const isTopToast = location.pathname === '/login' || 
                       location.pathname === '/register' || 
                       location.pathname.startsWith('/admin');

    useEffect(() => {
        const handleShowToast = (e) => {
            const newToast = {
                id: Date.now(),
                message: e.detail.message,
                type: e.detail.type || "success"
            };

            setToasts((prev) => [...prev, newToast]);

            // Auto-remove after 3 seconds
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
            }, 3000);
        };

        window.addEventListener("show-toast", handleShowToast);
        return () => window.removeEventListener("show-toast", handleShowToast);
    }, []);

    return (
        <div className={`toast-container ${isTopToast ? 'pos-top' : 'pos-bottom'}`}>
            {toasts.map((toast) => (
                <div key={toast.id} className={`toast toast-${toast.type} ${isTopToast ? 'slide-in-top' : 'slide-in-bottom'}`}>
                    <div className="toast-icon">
                        {toast.type === "success" ? "✓" : "✕"}
                    </div>
                    <span>{toast.message}</span>
                </div>
            ))}
        </div>
    );
};

export const triggerToast = (message, type = "success") => {
    window.dispatchEvent(new CustomEvent("show-toast", { detail: { message, type } }));
};

export default Toast;
