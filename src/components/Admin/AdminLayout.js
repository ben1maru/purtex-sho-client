import React, { useContext } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './AdminLayout.css';

const AdminLayout = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <h3>Administrace</h3>
                    {user && <p>{user.email}</p>}
                </div>
                <nav className="admin-nav">
                    <NavLink to="/admin/orders">Objednávky</NavLink>
                    <NavLink to="/admin/products">Produkty</NavLink>
                    <NavLink to="/admin/messages">Zprávy</NavLink>
                </nav>
                <button onClick={logout} className="logout-btn">Odhlásit se</button>
            </aside>
            <main className="admin-content">
                <Outlet /> 
            </main>
        </div>
    );
};

export default AdminLayout;