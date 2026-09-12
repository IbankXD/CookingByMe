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
            {/* Hero Header */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <div>
                    <h2 className="fw-bold mb-1">สูตรอาหารแนะนำ 🍲</h2>
                    <p className="text-muted mb-0">ค้นหาเมนูอร่อย ทำง่าย และมีประโยชน์สำหรับทุกมื้อของคุณ</p>
                </div>
                <div className="d-flex gap-2">
                    <Link to="/fridge" className="btn btn-warning rounded-pill px-3 shadow-sm fw-bold">
                        <i className="fas fa-snowflake me-1"></i> ตู้เย็นของฉัน
                    </Link>
                    <Link to="/recipes/new" className="btn btn-primary rounded-pill px-4 shadow-sm fw-bold">
                        <i className="fas fa-plus me-1"></i> เพิ่มสูตรใหม่
                    </Link>
                </div>
            </div>

            {/* Search & Filter Bar */}
            <div className="row g-3 mb-4">
                <div className="col-md-7">
                    <div className="input-group shadow-sm rounded-pill overflow-hidden bg-white">
                        <span className="input-group-text bg-white border-0 ps-3 text-muted">
                            <i className="fas fa-search"></i>
                        </span>
                        <input
                            type="text"
                            className="form-control border-0 shadow-none ps-2"
                            placeholder="ค้นหาชื่อเมนู, คำอธิบาย หรือวัตถุดิบ (เช่น กุ้ง, ไข่ไก่)..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        {searchTerm && (
                            <button 
                                className="btn btn-link text-muted border-0 pe-3" 
                                type="button" 
                                onClick={() => setSearchTerm('')}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        )}
                    </div>
                </div>
                <div className="col-md-5">
                    <select 
                        className="form-select shadow-sm rounded-pill border-0 px-3 bg-white"
                        value={selectedTag}
                        onChange={(e) => setSelectedTag(e.target.value)}
                    >
                        <option value="">ทุกหมวดหมู่ ({categories.length})</option>
                        {categories.map(tag => (
                            <option key={tag} value={tag}>{tag}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Recipe Cards Grid */}
            {filteredRecipes.length === 0 ? (
                <div className="text-center py-5 bg-white rounded-4 shadow-sm p-4">
                    <span style={{ fontSize: '3rem' }}>🔍</span>
                    <h5 className="text-muted mt-3">ไม่พบสูตรอาหารที่ตรงกับเงื่อนไขค้นหา</h5>
                    <p className="text-muted small">ลองเปลี่ยนคำค้นหา หรือเลือกดูหมวดหมู่อื่นๆ ดูนะครับ</p>
                </div>
            ) : (
                <div className="row g-4">
                    {filteredRecipes.map(recipe => {
                        const isFav = userFavoritesList.includes(recipe.id);
                        return (
                            <div key={recipe.id} className="col-md-6 col-lg-4">
                                <div className="card recipe-card h-100 shadow-sm border-0 d-flex flex-column overflow-hidden">
                                    {/* Image Container */}
                                    <Link to={`/recipes/${recipe.id}`} className="text-decoration-none">
                                        <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
                                            {recipe.image && recipe.image.startsWith('http') ? (
                                                <img 
                                                    src={recipe.image} 
                                                    alt={recipe.title} 
                                                    className="w-100 h-100 object-fit-cover transition-all"
                                                    style={{ objectFit: 'cover' }}
                                                />
                                            ) : recipe.image && recipe.image.startsWith('data:image') ? (
                                                <img 
                                                    src={recipe.image} 
                                                    alt={recipe.title} 
                                                    className="w-100 h-100 object-fit-cover transition-all"
                                                    style={{ objectFit: 'cover' }}
                                                />
                                            ) : (
                                                <div className="recipe-image h-100">
                                                    {recipe.image || recipe.emoji || '🍽️'}
                                                </div>
                                            )}
                                        </div>
                                    </Link>

                                    {/* Card Content */}
                                    <div className="card-body d-flex flex-column p-4">
                                        <h5 className="card-title fw-bold mb-1">
                                            <Link to={`/recipes/${recipe.id}`} className="text-dark text-decoration-none">
                                                {recipe.title}
                                            </Link>
                                        </h5>
                                        <p className="card-text text-muted small mb-3 text-truncate-2">
                                            {recipe.description}
                                        </p>

                                        {/* Tags */}
                                        <div className="mb-3">
                                            {recipe.tags.slice(0, 3).map(tag => (
                                                <span key={tag} className="tag me-1">{tag}</span>
                                            ))}
                                            {recipe.tags.length > 3 && (
                                                <small className="text-muted">+{recipe.tags.length - 3}</small>
                                            )}
                                        </div>

                                        {/* Bottom Row */}
                                        <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top">
                                            <div>
                                                <div className="rating small">
                                                    {[...Array(5)].map((_, i) => (
                                                        <i key={i} className={`fas fa-star ${i < Math.floor(recipe.rating) ? 'text-warning' : 'text-muted'}`}></i>
                                                    ))}
                                                    <span className="ms-1 fw-bold">({recipe.rating.toFixed(1)})</span>
                                                </div>
                                                <small className="text-muted">โดย {recipe.author}</small>
                                            </div>

                                            <div className="d-flex gap-2">
                                                {currentUser && currentUser.role === 'member' && (
                                                    <button
                                                        className={`btn btn-sm ${isFav ? 'btn-danger' : 'btn-outline-danger'} rounded-circle`}
                                                        style={{ width: '34px', height: '34px' }}
                                                        onClick={() => toggleFavorite(recipe.id)}
                                                        title={isFav ? 'ลบออกจากรายการโปรด' : 'เพิ่มในรายการโปรด'}
                                                    >
                                                        <i className="fas fa-heart"></i>
                                                    </button>
                                                )}
                                                <Link
                                                    to={`/recipes/${recipe.id}`}
                                                    className="btn btn-sm btn-primary rounded-pill px-3"
                                                >
                                                    ดูวิธีทำ
                                                </Link>
                                            </div>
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