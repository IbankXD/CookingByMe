import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
    const { currentUser } = useAuth();

    if (!currentUser) return null;

    const menuItems = [
        { to: '/', icon: 'fas fa-compass', label: 'หน้าหลักสำรวจ', roles: ['admin', 'member'] },
        { to: '/recipes', icon: 'fas fa-book-open', label: 'สูตรอาหารทั้งหมด', roles: ['admin', 'member'] },
        { to: '/fridge', icon: 'fas fa-snowflake', label: 'ตู้เย็นของฉัน', badge: 'AI Match', roles: ['admin', 'member'] },
        { to: '/recipes/new', icon: 'fas fa-circle-plus', label: 'สร้างสูตรอาหาร', roles: ['admin', 'member'] },
        { to: '/favorites', icon: 'fas fa-heart', label: 'รายการโปรด', roles: ['member'] },
        { to: '/categories', icon: 'fas fa-layer-group', label: 'จัดการหมวดหมู่', roles: ['admin'] }
    ];

    return (
        <aside className="sidebar">
            <div className="d-flex align-items-center justify-content-between mb-3 px-2">
                <span className="text-uppercase fw-bold text-muted" style={{ letterSpacing: '0.08em', fontSize: '0.72rem' }}>
                    เมนูการใช้งาน
                </span>
            </div>

            <nav className="d-flex flex-column gap-1">
                {menuItems
                    .filter(item => item.roles.includes(currentUser.role))
                    .map(item => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.to === '/'}
                            className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`}
                        >
                            <div className="d-flex align-items-center">
                                <i className={`${item.icon} me-2.5 text-center`} style={{ width: '20px', fontSize: '1rem' }}></i>
                                <span>{item.label}</span>
                            </div>
                            {item.badge && (
                                <span 
                                    className="badge badge-sidebar rounded-pill" 
                                    style={{ 
                                        fontSize: '0.65rem', 
                                        fontWeight: 700, 
                                        padding: '0.25rem 0.5rem',
                                        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                                        color: '#FFFFFF'
                                    }}
                                >
                                    {item.badge}
                                </span>
                            )}
                        </NavLink>
                    ))
                }
            </nav>

            {/* Smart Assistant Card */}
            <div className="sidebar-tip-card">
                <div className="d-inline-flex p-2 rounded-circle mb-2" style={{ background: '#FFEDD5', color: '#EA580C', fontSize: '1.2rem' }}>
                    💡
                </div>
                <h6 className="fw-bold mb-1" style={{ fontSize: '0.85rem', color: '#9A3412' }}>ผู้ช่วยประจำครัว</h6>
                <p className="small text-muted mb-0" style={{ fontSize: '0.75rem', lineHeight: 1.4 }}>
                    ลองใส่ของใน <strong>ตู้เย็นของฉัน</strong> เพื่อค้นหาเมนูที่ทำได้ทันที ไม่ต้องออกไปซื้อของเพิ่ม!
                </p>
            </div>
        </aside>
    );
}
