import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark shadow-sm mb-3" style={{background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)'}}>
            <div className="container-fluid px-4">
                <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
                    <span style={{ fontSize: '1.8rem' }}>🍳</span>
                    <span className="fw-bold tracking-tight">CookingByMe</span>
                    <span className="badge bg-warning text-dark ms-2 small">PRO</span>
                </Link>
                
                {currentUser && (
                    <div className="navbar-nav ms-auto d-flex flex-row align-items-center gap-3">
                        <span className="text-white d-none d-sm-inline">
                            สวัสดี, <strong>{currentUser.username}</strong> 
                            <span className="badge bg-light text-dark ms-2">
                                {currentUser.role === 'admin' ? 'ผู้ดูแลระบบ' : 'สมาชิก'}
                            </span>
                        </span>
                        <button className="btn btn-outline-light btn-sm rounded-pill px-3" onClick={handleLogout}>
                            <i className="fas fa-sign-out-alt me-1"></i>
                            ออกจากระบบ
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
}