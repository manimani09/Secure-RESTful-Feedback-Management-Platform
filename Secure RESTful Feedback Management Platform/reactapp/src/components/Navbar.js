import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAdmin, logout } from '../utils/auth';

export default function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
    logout();
    navigate('/');
    };

    return (
    <nav className="navbar navbar-expand-lg navbar-dark">
    <div className="container">
    <Link className="navbar-brand" to="/">
    Feedback Management System
    </Link>
    <nav className="navbar-nav">
    {!isAdmin() ? (
    <>
    <Link className="nav-link" to="/submit">Submit Feedback</Link>
    <Link className="nav-link" to="/user-feedback">View My Feedback</Link>
    <Link className="nav-link" to="/admin/login">Admin</Link>
    </>
    ) : (
    <>
    <Link className="nav-link" to="/admin">Admin Feedback Management</Link>
    <Link className="nav-link" to="/admin/dashboard">Admin Dashboard</Link>
    <button
    onClick={handleLogout}
    className="nav-link logout-btn"
    style={{
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#ef4444',
    fontWeight: '500'
    }}
    >
    Logout
    </button>
    </>
    )}
    </nav>
    </div>
    </nav>
    );
    }
