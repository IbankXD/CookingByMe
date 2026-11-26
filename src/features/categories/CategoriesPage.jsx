import React, { useState } from 'react';
import { useRecipes } from '../../context/RecipeContext';

export default function CategoriesPage() {
    const { categories, setCategories, recipes } = useRecipes();
    const [newCategory, setNewCategory] = useState('');

    const addCategory = (e) => {
        e.preventDefault();
        const trimmedCategory = newCategory.trim();
        if (!trimmedCategory) {
            alert('กรุณาใส่ชื่อหมวดหมู่');
            return;
        }
        if (categories.includes(trimmedCategory)) {
            alert('หมวดหมู่นี้มีอยู่แล้ว');
            return;
        }
        setCategories([...categories, trimmedCategory]);
        setNewCategory('');
        alert('เพิ่มหมวดหมู่สำเร็จ!');
    };

    const deleteCategory = (category) => {
        const usedCount = recipes.filter(r => r.tags.includes(category)).length;
        const confirmMsg = usedCount > 0 
            ? `หมวดหมู่ "${category}" มีสูตรอาหารถูกใช้งานอยู่ ${usedCount} สูตร คุณแน่ใจหรือไม่ที่จะลบ?`
            : `คุณแน่ใจหรือไม่ที่จะลบหมวดหมู่ "${category}"?`;

        if (window.confirm(confirmMsg)) {
            setCategories(categories.filter(c => c !== category));
            alert('ลบหมวดหมู่สำเร็จ!');
        }
    };

    return (
        <div className="categories-page">
            <div className="mb-4">
                <span className="badge rounded-pill px-2.5 py-1 mb-2" style={{ background: '#FFF7ED', color: '#EA580C', fontWeight: 700, fontSize: '0.75rem' }}>
                    ADMIN CONSOLE
                </span>
                <h2 className="display-6 fw-extrabold mb-1" style={{ letterSpacing: '-0.02em' }}>
                    🏷️ จัดการหมวดหมู่ & แท็ก
                </h2>
                <p className="text-muted mb-0 small">เพิ่มหรือลบหมวดหมู่กลางสำหรับจัดกลุ่มสูตรอาหารในระบบ</p>
            </div>

            <div className="row g-4">
                {/* Add Category Form */}
                <div className="col-lg-5">
                    <div className="card border-0 shadow-sm rounded-4" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                <i className="fas fa-circle-plus" style={{ color: '#EA580C' }}></i> 
                                <span>เพิ่มหมวดหมู่ใหม่</span>
                            </h5>
                            <form onSubmit={addCategory}>
                                <div className="mb-3">
                                    <label className="form-label small text-muted fw-bold">ชื่อหมวดหมู่</label>
                                    <input
                                        type="text"
                                        className="form-control rounded-pill px-3.5 shadow-none"
                                        placeholder="เช่น อาหารคลีน, เบเกอรี่, เมนูหม้อทอด..."
                                        value={newCategory}
                                        onChange={(e) => setNewCategory(e.target.value)}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary rounded-pill w-100 fw-bold d-flex align-items-center justify-content-center gap-2">
                                    <i className="fas fa-plus"></i>
                                    <span>บันทึกหมวดหมู่</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Categories List */}
                <div className="col-lg-7">
                    <div className="card border-0 shadow-sm rounded-4" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="fw-bold mb-0">หมวดหมู่ทั้งหมดในระบบ</h5>
                                <span className="badge rounded-pill bg-light text-dark border px-2.5 py-1">
                                    {categories.length} หมวด
                                </span>
                            </div>

                            <div className="d-flex flex-wrap gap-2">
                                {categories.map(cat => {
                                    const count = recipes.filter(r => r.tags.includes(cat)).length;
                                    return (
                                        <div 
                                            key={cat} 
                                            className="badge bg-white text-dark border p-2 px-3 rounded-pill d-flex align-items-center gap-2 shadow-xs transition-all"
                                            style={{ fontSize: '0.875rem', fontWeight: 600 }}
                                        >
                                            <span>{cat}</span>
                                            <span 
                                                className="badge rounded-pill" 
                                                style={{ fontSize: '0.7rem', background: '#F1F5F9', color: '#475569' }}
                                            >
                                                {count} สูตร
                                            </span>
                                            <i 
                                                className="fas fa-times text-muted hover-danger cursor-pointer ms-1"
                                                onClick={() => deleteCategory(cat)}
                                                title="ลบหมวดหมู่นี้"
                                            ></i>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
