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

    // If already logged in, redirect to home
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
        <div className="container-fluid d-flex align-items-center justify-content-center min-vh-100 py-5">
            <div className="login-container p-4 p-md-5 shadow-lg" style={{ maxWidth: '480px', width: '100%' }}>
                <div className="text-center mb-4">
                    <span style={{ fontSize: '3.5rem' }}>🍳</span>
                    <h2 className="h3 fw-bold mt-2 mb-1">{isLogin ? 'เข้าสู่ระบบ' : 'สมัครสมาชิกใหม่'}</h2>
                    <p className="text-muted small">CookingByMe - ระบบจัดการสูตรอาหารระดับมืออาชีพ</p>
                </div>

                {error && (
                    <div className="alert alert-danger py-2 small" role="alert">
                        <i className="fas fa-exclamation-triangle me-1"></i> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-bold">ชื่อผู้ใช้ (Username)</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light"><i className="fas fa-user text-muted"></i></span>
                            <input
                                type="text"
                                className="form-control"
                                id="username"
                                placeholder="กรอกชื่อผู้ใช้..."
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-bold">รหัสผ่าน (Password)</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light"><i className="fas fa-lock text-muted"></i></span>
                            <input
                                type="password"
                                className="form-control"
                                id="password"
                                placeholder="กรอกรหัสผ่าน..."
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {!isLogin && (
                        <>
                            <div className="mb-3">
                                <label className="form-label small fw-bold">อีเมล (Email)</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light"><i className="fas fa-envelope text-muted"></i></span>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="email"
                                        placeholder="example@mail.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-bold">เบอร์โทรศัพท์ (Phone)</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light"><i className="fas fa-phone text-muted"></i></span>
                                    <input
                                        type="tel"
                                        className="form-control"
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

                    <button type="submit" className="btn btn-primary w-100 rounded-pill py-2.5 shadow-sm fw-bold mb-3">
                        {isLogin ? 'เข้าสู่ระบบ' : 'ลงทะเบียน'}
                    </button>
                </form>

                {/* Quick Demo Accounts for Portfolio Reviewers */}
                <div className="p-3 bg-light rounded-3 mb-3 border">
                    <div className="small fw-bold text-muted mb-2">
                        <i className="fas fa-key me-1 text-warning"></i> บัญชีทดสอบสำหรับ Reviewer (คลิกเพื่อกรอก):
                    </div>
                    <div className="d-flex gap-2">
                        <button 
                            type="button" 
                            className="btn btn-outline-primary btn-sm flex-fill"
                            onClick={() => fillDemoAccount('admin', 'admin123')}
                        >
                            👑 Admin
                        </button>
                        <button 
                            type="button" 
                            className="btn btn-outline-secondary btn-sm flex-fill"
                            onClick={() => fillDemoAccount('member1', 'member123')}
                        >
                            👤 Member
                        </button>
                    </div>
                </div>

                <div className="text-center">
                    <button
                        type="button"
                        className="btn btn-link text-decoration-none small text-muted"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError('');
                        }}
                    >
                        {isLogin ? 'ยังไม่มีบัญชีผู้ใช้? คลิกที่นี่เพื่อสมัครสมาชิก' : 'มีบัญชีอยู่แล้ว? คลิกที่นี่เพื่อเข้าสู่ระบบ'}
                    </button>
                </div>
            </div>
        </div>
    );
}