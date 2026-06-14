import React, { useState, useEffect } from "react";
import axios from "axios";
import { triggerToast } from "../../components/Toast";

const Users = () => {
    const [users, setUsers] = useState([]);

    const fetchUsers = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/users");
            setUsers(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/users/${id}`);
            fetchUsers();
            triggerToast("User deleted successfully", "success");
        } catch (error) {
            console.error(error);
            triggerToast("Error deleting user", "error");
        }
    };

    const handleRoleUpdate = async (id, currentRole) => {
        const newRole = currentRole === "admin" ? "user" : "admin";
        if (!window.confirm(`Change role to ${newRole}?`)) return;
        try {
            await axios.put(`http://localhost:5000/api/users/${id}/role`, { role: newRole });
            fetchUsers();
            triggerToast("User role updated successfully!", "success");
        } catch (error) {
            console.error(error);
            triggerToast("Error updating user role", "error");
        }
    };

    return (
        <div>
            <h2>Users</h2>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(u => (
                        <tr key={u._id}>
                            <td>{u._id}</td>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td>{u.role}</td>
                            <td className="EditDelete">
                                <button className="edit edit2" onClick={() => handleRoleUpdate(u._id, u.role)}>
                                    Toggle Role
                                </button>
                                <button className="delete" onClick={() => handleDelete(u._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Users