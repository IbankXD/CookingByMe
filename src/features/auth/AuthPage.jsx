import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AuthPage() {
    const navigate = useNavigate();
    const { login, register, currentUser } = useAuth();

    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        email: '',
        phone: ''
    });
    const [error, setError] = useState('');

    React.useEffect(() => {
        if (currentUser) {
            navigate('/');
        }
    }, [currentUser, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (isLogin) {
            const res = login(formData.username, formData.password);
            if (res.success) {
                navigate('/');
            } else {
                setError(res.message || 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
            }
        } else {
            if (!formData.username || !formData.password || !formData.email || !formData.phone) {
                setError('กรุณากรอกข้อมูลให้ครบถ้วน');
                return;
            }
            const res = register(formData);
            if (res.success) {
                setIsLogin(true);
                setFormData({ username: '', password: '', email: '', phone: '' });
                alert('สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบด้วยบัญชีของคุณ');
            } else {
                setError(res.message || 'เกิดข้อผิดพลาดในการสมัคร');
            }
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const fillDemoAccount = (username, password) => {
        setFormData(prev => ({ ...prev, username, password }));
    };

    return (
        <div className="container-fluid d-flex align-items-center justify-content-center min-vh-100 py-5" style={{ background: '#FAF8F5' }}>
            <div className="login-container p-4 p-md-5" style={{ maxWidth: '460px', width: '100%' }}>
                <div className="text-center mb-4">
                    <div className="d-inline-flex align-items-center justify-content-center p-3 rounded-4 mb-3" 
                         style={{ background: 'linear-gradient(135deg, #FFEDD5 0%, #FED7AA 100%)', boxShadow: '0 4px 12px rgba(234, 88, 12, 0.15)' }}>
                        <span style={{ fontSize: '2.5rem' }}>🍳</span>
                    </div>
                    <h2 className="h4 fw-extrabold mb-1" style={{ letterSpacing: '-0.02em', color: '#0F172A' }}>
                        {isLogin ? 'ยินดีต้อนรับกลับมา' : 'สร้างบัญชีเชฟใหม่'}
                    </h2>
                    <p className="text-muted small mb-0">CookingByMe - ระบบผู้ช่วยและจัดการสูตรอาหาร</p>
                </div>

                {error && (
                    <div className="alert alert-danger py-2.5 px-3 rounded-3 small mb-3 d-flex align-items-center gap-2" role="alert">
                        <i className="fas fa-triangle-exclamation"></i>
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-bold text-dark">ชื่อผู้ใช้ (Username)</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-end-0 text-muted ps-3">
                                <i className="fas fa-user"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control border-start-0 ps-2 shadow-none"
                                id="username"
                                placeholder="เช่น admin, member1..."
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-bold text-dark">รหัสผ่าน (Password)</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-end-0 text-muted ps-3">
                                <i className="fas fa-lock"></i>
                            </span>
                            <input
                                type="password"
                                className="form-control border-start-0 ps-2 shadow-none"
                                id="password"
                                placeholder="กรอกรหัสผ่านของคุณ..."
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {!isLogin && (
                        <>
                            <div className="mb-3">
                                <label className="form-label small fw-bold text-dark">อีเมล (Email)</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0 text-muted ps-3">
                                        <i className="fas fa-envelope"></i>
                                    </span>
                                    <input
                                        type="email"
                                        className="form-control border-start-0 ps-2 shadow-none"
                                        id="email"
                                        placeholder="example@mail.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-bold text-dark">เบอร์โทรศัพท์ (Phone)</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0 text-muted ps-3">
                                        <i className="fas fa-phone"></i>
                                    </span>
                                    <input
                                        type="tel"
                                        className="form-control border-start-0 ps-2 shadow-none"
                                        id="phone"
                                        placeholder="08X-XXX-XXXX"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn btn-primary w-100 rounded-pill py-2.5 shadow-sm fw-bold mb-3 mt-1">
                        {isLogin ? 'เข้าสู่ระบบ' : 'สร้างบัญชีผู้ใช้งาน'}
                    </button>
                </form>

                {/* Quick Demo Accounts for Portfolio Reviewers */}
                <div className="p-3 rounded-3 mb-3 border" style={{ background: '#F8FAFC' }}>
                    <div className="d-flex align-items-center justify-content-between mb-2">
                        <span className="small fw-bold text-secondary" style={{ fontSize: '0.75rem' }}>
                            <i className="fas fa-key me-1 text-warning"></i> บัญชีทดสอบสำหรับ Reviewer:
                        </span>
                    </div>
                    <div className="d-flex gap-2">
                        <button 
                            type="button" 
                            className="btn btn-sm btn-outline-primary flex-fill rounded-pill py-1.5 fw-bold"
                            style={{ fontSize: '0.8rem' }}
                            onClick={() => fillDemoAccount('admin', 'admin123')}
                        >
                            👑 Admin
                        </button>
                        <button 
                            type="button" 
                            className="btn btn-sm btn-outline-secondary flex-fill rounded-pill py-1.5 fw-bold"
                            style={{ fontSize: '0.8rem' }}
                            onClick={() => fillDemoAccount('member1', 'member123')}
                        >
                            👤 Member
                        </button>
                    </div>
                </div>

                <div className="text-center">
                    <button
                        type="button"
                        className="btn btn-link text-decoration-none small text-muted py-0"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError('');
                        }}
                    >
                        {isLogin ? 'ยังไม่มีบัญชีเชฟ? คลิกที่นี่เพื่อสมัครสมาชิก' : 'มีบัญชีอยู่แล้ว? คลิกที่นี่เพื่อเข้าสู่ระบบ'}
                    </button>
                </div>
            </div>
        </div>
    );
}
