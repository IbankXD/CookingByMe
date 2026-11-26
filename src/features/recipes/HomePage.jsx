import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../../context/RecipeContext';
import { useAuth } from '../../context/AuthContext';

export default function HomePage() {
    const { recipes, categories, userFavoritesList, toggleFavorite } = useRecipes();
    const { currentUser } = useAuth();

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTag, setSelectedTag] = useState('');

    const filteredRecipes = recipes.filter(recipe => {
        const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              recipe.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesTag = !selectedTag || recipe.tags.includes(selectedTag);
        return matchesSearch && matchesTag;
    });

    return (
        <div className="home-page">
            {/* Modern Hero Greeting */}
            <div className="p-4 p-md-5 rounded-4 mb-4 position-relative overflow-hidden" 
                 style={{ 
                     background: 'linear-gradient(135deg, #FFF7ED 0%, #FED7AA 50%, #FFEDD5 100%)',
                     border: '1px solid #FDBA74'
                 }}>
                <div className="row align-items-center position-relative" style={{ zIndex: 2 }}>
                    <div className="col-lg-8">
                        <span className="badge rounded-pill px-3 py-1.5 mb-2 fw-bold" 
                              style={{ background: '#EA580C', color: '#FFFFFF', fontSize: '0.75rem' }}>
                            👨‍🍳 คลังสูตรอาหารอัจฉริยะ
                        </span>
                        <h1 className="display-6 fw-extrabold mb-2" style={{ color: '#431407', letterSpacing: '-0.03em' }}>
                            วันนี้อยากปรุงเมนูอะไรดี?
                        </h1>
                        <p className="mb-4 text-secondary" style={{ fontSize: '1rem', maxWidth: '540px' }}>
                            ค้นหาสูตรอาหารจานโปรด รสชาติต้นตำรับ พร้อมวิธีทำทีละสเต็ป หรือลองเปิดตู้เย็นหาเมนูที่ทำได้ทันที
                        </p>
                        
                        <div className="d-flex flex-wrap gap-2.5">
                            <Link to="/fridge" className="btn btn-primary d-inline-flex align-items-center gap-2 shadow-sm">
                                <i className="fas fa-snowflake"></i>
                                <span>ตู้เย็นของฉัน (AI Match)</span>
                            </Link>
                            <Link to="/recipes/new" className="btn btn-secondary-light d-inline-flex align-items-center gap-2">
                                <i className="fas fa-plus"></i>
                                <span>สร้างสูตรอาหารใหม่</span>
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-4 d-none d-lg-flex justify-content-center">
                        <div style={{ fontSize: '7.5rem', filter: 'drop-shadow(0 15px 15px rgba(234, 88, 12, 0.2))' }}>
                            🍲
                        </div>
                    </div>
                </div>
            </div>

            {/* Search Bar & Category Chips */}
            <div className="mb-4">
                <div className="row g-3 mb-3">
                    <div className="col-12 col-md-8 col-lg-7">
                        <div className="input-group shadow-sm rounded-pill overflow-hidden bg-white border">
                            <span className="input-group-text bg-white border-0 ps-3 text-muted">
                                <i className="fas fa-search" style={{ color: '#EA580C' }}></i>
                            </span>
                            <input
                                type="text"
                                className="form-control border-0 shadow-none ps-2"
                                placeholder="ค้นหาชื่อเมนู, วัตถุดิบ (เช่น กุ้ง, ไข่ไก่, กะเพรา)..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {searchTerm && (
                                <button 
                                    className="btn btn-link text-muted border-0 pe-3" 
                                    type="button" 
                                    onClick={() => setSearchTerm('')}
                                >
                                    <i className="fas fa-times-circle"></i>
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="col-12 col-md-4 col-lg-5 text-md-end text-muted small d-flex align-items-center justify-content-md-end">
                        <span>พบสูตรอาหารทั้งหมด <strong>{filteredRecipes.length}</strong> เมนู</span>
                    </div>
                </div>

                {/* Category Pill Filters */}
                <div className="d-flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
                    <button
                        type="button"
                        className={`tag-pill border-0 px-3 py-1.5 ${selectedTag === '' ? 'active' : ''}`}
                        onClick={() => setSelectedTag('')}
                    >
                        ทั้งหมด ({recipes.length})
                    </button>
                    {categories.map(tag => {
                        const count = recipes.filter(r => r.tags.includes(tag)).length;
                        return (
                            <button
                                key={tag}
                                type="button"
                                className={`tag-pill border-0 px-3 py-1.5 text-nowrap ${selectedTag === tag ? 'active' : ''}`}
                                onClick={() => setSelectedTag(tag === selectedTag ? '' : tag)}
                            >
                                {tag} {count > 0 && <span className="opacity-75 small">({count})</span>}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Recipe Cards Grid */}
            {filteredRecipes.length === 0 ? (
                <div className="text-center py-5 bg-white rounded-4 border p-4 shadow-sm">
                    <span style={{ fontSize: '3.5rem' }}>🍳</span>
                    <h5 className="fw-bold text-dark mt-3 mb-1">ไม่พบสูตรอาหารที่ค้นหา</h5>
                    <p className="text-muted small mb-3">ลองปรับคำค้นหา หรือเลือกดูหมวดหมู่อื่นๆ ในระบบ</p>
                    <button 
                        className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                        onClick={() => { setSearchTerm(''); setSelectedTag(''); }}
                    >
                        ล้างการค้นหาทั้งหมด
                    </button>
                </div>
            ) : (
                <div className="row g-4">
                    {filteredRecipes.map(recipe => {
                        const isFav = userFavoritesList.includes(recipe.id);
                        return (
                            <div key={recipe.id} className="col-12 col-sm-6 col-lg-4">
                                <div className="card recipe-card h-100">
                                    {/* Image with floating rating and heart favorite */}
                                    <div className="recipe-image-wrap">
                                        <Link to={`/recipes/${recipe.id}`}>
                                            {recipe.image && (recipe.image.startsWith('http') || recipe.image.startsWith('data:image')) ? (
                                                <img 
                                                    src={recipe.image} 
                                                    alt={recipe.title} 
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <div className="recipe-image-fallback">
                                                    {recipe.image || recipe.emoji || '🍽️'}
                                                </div>
                                            )}
                                        </Link>

                                        {/* Floating Rating */}
                                        <div className="badge-floating-rating">
                                            <i className="fas fa-star text-warning"></i>
                                            <span>{recipe.rating.toFixed(1)}</span>
                                        </div>

                                        {/* Floating Bookmark/Favorite Button */}
                                        {currentUser && currentUser.role === 'member' && (
                                            <button
                                                className={`btn-floating-fav ${isFav ? 'is-fav' : 'not-fav'}`}
                                                onClick={() => toggleFavorite(recipe.id)}
                                                title={isFav ? 'ลบออกจากรายการโปรด' : 'บันทึกในรายการโปรด'}
                                                aria-label={isFav ? 'ลบออกจากรายการโปรด' : 'เพิ่มในรายการโปรด'}
                                            >
                                                <i className="fas fa-heart"></i>
                                            </button>
                                        )}
                                    </div>

                                    {/* Card Body */}
                                    <div className="card-body p-3.5 d-flex flex-column">
                                        {/* Tags */}
                                        <div className="mb-2 d-flex flex-wrap gap-1">
                                            {recipe.tags.slice(0, 2).map(tag => (
                                                <span key={tag} className="tag-pill" style={{ fontSize: '0.7rem', padding: '0.2rem 0.55rem' }}>
                                                    {tag}
                                                </span>
                                            ))}
                                            {recipe.tags.length > 2 && (
                                                <span className="text-muted small ps-1" style={{ fontSize: '0.7rem' }}>
                                                    +{recipe.tags.length - 2}
                                                </span>
                                            )}
                                        </div>

                                        <h5 className="card-title fw-bold mb-1">
                                            <Link to={`/recipes/${recipe.id}`} className="text-dark text-decoration-none hover-primary">
                                                {recipe.title}
                                            </Link>
                                        </h5>

                                        <p className="card-text text-muted small mb-3 text-truncate-2">
                                            {recipe.description}
                                        </p>

                                        {/* Meta row & Action */}
                                        <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top">
                                            <div className="d-flex align-items-center gap-1.5 text-muted small" style={{ fontSize: '0.78rem' }}>
                                                <i className="fas fa-utensils text-primary opacity-75"></i>
                                                <span>{recipe.ingredients.length} วัตถุดิบ</span>
                                            </div>

                                            <Link
                                                to={`/recipes/${recipe.id}`}
                                                className="btn btn-sm btn-primary px-3 d-inline-flex align-items-center gap-1.5"
                                                style={{ fontSize: '0.825rem' }}
                                            >
                                                <span>ดูวิธีทำ</span>
                                                <i className="fas fa-arrow-right" style={{ fontSize: '0.7rem' }}></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
