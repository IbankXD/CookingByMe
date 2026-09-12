import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
    const { currentUser } = useAuth();

    if (!currentUser) return null;

    const menuItems = [
        { to: '/', icon: 'fas fa-home', label: 'หน้าหลัก', roles: ['admin', 'member'] },
        { to: '/recipes', icon: 'fas fa-book-open', label: 'สูตรอาหารทั้งหมด', roles: ['admin', 'member'] },
        { to: '/fridge', icon: 'fas fa-snowflake', label: 'ตู้เย็นของฉัน (แนะนำเมนู)', badge: 'แนะนำ!', roles: ['admin', 'member'] },
        { to: '/recipes/new', icon: 'fas fa-plus-circle', label: 'เพิ่มสูตรใหม่', roles: ['admin', 'member'] },
        { to: '/favorites', icon: 'fas fa-heart', label: 'รายการโปรด', roles: ['member'] },
        { to: '/categories', icon: 'fas fa-tags', label: 'จัดการหมวดหมู่', roles: ['admin'] }
    ];

    return (
        <div className="sidebar shadow-sm">
            <h6 className="text-uppercase text-muted fw-bold mb-3 px-2" style={{ letterSpacing: '1px', fontSize: '0.8rem' }}>
                เมนูหลัก
            </h6>
            <div className="list-group list-group-flush gap-1">
                {menuItems
                    .filter(item => item.roles.includes(currentUser.role))
                    .map(item => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.to === '/'}
                            className={({ isActive }) => 
                                `list-group-item list-group-item-action d-flex align-items-center justify-content-between rounded-3 py-2 px-3 border-0 transition-all ${
                                    isActive ? 'active shadow-sm fw-bold' : 'text-dark'
                                }`
                            }
                        >
                            <div className="d-flex align-items-center">
                                <i className={`${item.icon} me-2.5 text-center`} style={{ width: '22px' }}></i>
                                <span>{item.label}</span>
                            </div>
                            {item.badge && (
                                <span className="badge bg-danger rounded-pill small" style={{ fontSize: '0.65rem' }}>
                                    {item.badge}
                                </span>
                            )}
                        </NavLink>
                    ))
                }
            </div>

            <div className="mt-4 p-3 rounded-3 text-center" style={{ background: 'rgba(102, 126, 234, 0.1)', border: '1px dashed #667eea' }}>
                <span style={{ fontSize: '1.5rem' }}>💡</span>
                <p className="small text-muted mb-0 mt-1">
                    มีของในตู้เย็นไม่รู้จะทำอะไร? ลองกด <strong>ตู้เย็นของฉัน</strong> ดูสิ!
                </p>
            </div>
        </div>
    );
}