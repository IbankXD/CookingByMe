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
        <nav className="navbar navbar-expand modern-navbar shadow-sm">
            <div className="container-fluid px-3 px-md-4">
                <Link className="navbar-brand d-flex align-items-center gap-2 text-decoration-none" to="/">
                    <div className="brand-icon-wrap">
                        🍳
                    </div>
                    <div className="d-flex align-items-center gap-1.5">
                        <span className="fw-extrabold tracking-tight" style={{ color: '#0F172A' }}>CookingByMe</span>
                        <span className="badge-pro">PLUS</span>
                    </div>
                </Link>
                
                {currentUser && (
                    <div className="navbar-nav ms-auto d-flex flex-row align-items-center gap-2 gap-md-3">
                        <div className="user-profile-pill d-none d-sm-flex">
                            <div className="user-avatar-circle">
                                {currentUser.username.charAt(0).toUpperCase()}
                            </div>
                            <div className="d-flex flex-column text-start pe-1" style={{ lineHeight: 1.15 }}>
                                <span className="small fw-bold text-dark">{currentUser.username}</span>
                                <span className="text-muted" style={{ fontSize: '0.68rem' }}>
                                    {currentUser.role === 'admin' ? 'ผู้ดูแลระบบ' : 'สมาชิกเชฟ'}
                                </span>
                            </div>
                        </div>

                        <button 
                            className="btn btn-outline-danger btn-sm rounded-pill px-3 d-flex align-items-center gap-1.5"
                            style={{ fontSize: '0.85rem', fontWeight: 600, padding: '0.4rem 0.9rem' }}
                            onClick={handleLogout}
                            title="ออกจากระบบ"
                        >
                            <i className="fas fa-arrow-right-from-bracket"></i>
                            <span className="d-none d-md-inline">ออกจากระบบ</span>
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
}
