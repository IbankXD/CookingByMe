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
                <h2 className="fw-bold mb-1">
                    <i className="fas fa-tags text-primary me-2"></i> จัดการหมวดหมู่ (Admin)
                </h2>
                <p className="text-muted mb-0">เพิ่มหรือลบหมวดหมู่และแท็กสำหรับจัดกลุ่มสูตรอาหารในระบบ</p>
            </div>

            <div className="row g-4">
                {/* Add Category Form */}
                <div className="col-md-5">
                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-3">
                                <i className="fas fa-plus-circle text-success me-2"></i> เพิ่มหมวดหมู่ใหม่
                            </h5>
                            <form onSubmit={addCategory}>
                                <div className="mb-3">
                                    <label className="form-label small text-muted">ชื่อหมวดหมู่</label>
                                    <input
                                        type="text"
                                        className="form-control rounded-pill px-3"
                                        placeholder="เช่น อาหารคลีน, เบเกอรี่, เมนูหม้อทอด..."
                                        value={newCategory}
                                        onChange={(e) => setNewCategory(e.target.value)}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary rounded-pill w-100 shadow-sm fw-bold">
                                    <i className="fas fa-plus me-1"></i> เพิ่มหมวดหมู่
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Categories List */}
                <div className="col-md-7">
                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-3 d-flex justify-content-between align-items-center">
                                <span>รายการหมวดหมู่ทั้งหมด</span>
                                <span className="badge bg-primary rounded-pill">{categories.length} หมวด</span>
                            </h5>

                            <div className="d-flex flex-wrap gap-2">
                                {categories.map(cat => {
                                    const count = recipes.filter(r => r.tags.includes(cat)).length;
                                    return (
                                        <div 
                                            key={cat} 
                                            className="badge bg-light text-dark border p-2 px-3 rounded-pill d-flex align-items-center gap-2 shadow-sm"
                                            style={{ fontSize: '0.9rem' }}
                                        >
                                            <span>{cat}</span>
                                            <span className="badge bg-secondary rounded-pill small" style={{ fontSize: '0.7rem' }}>
                                                {count}
                                            </span>
                                            <i 
                                                className="fas fa-times text-danger cursor-pointer ms-1"
                                                style={{ cursor: 'pointer' }}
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