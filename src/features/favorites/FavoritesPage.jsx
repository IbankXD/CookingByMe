import React from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../../context/RecipeContext';

export default function FavoritesPage() {
    const { recipes, userFavoritesList, toggleFavorite } = useRecipes();

    const favoriteRecipes = recipes.filter(r => userFavoritesList.includes(r.id));

    return (
        <div className="favorites-page">
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2.5">
                <div>
                    <h2 className="fw-extrabold mb-1 d-flex align-items-center gap-2" style={{ letterSpacing: '-0.02em' }}>
                        <i className="fas fa-heart text-danger"></i>
                        <span>รายการโปรดของฉัน</span>
                    </h2>
                    <p className="text-muted mb-0 small">เมนูอาหารจานโปรดที่คุณบันทึกไว้สำหรับเข้าครัว ({favoriteRecipes.length} รายการ)</p>
                </div>
                <Link to="/recipes" className="btn btn-secondary-light rounded-pill px-4 btn-sm fw-bold">
                    ค้นหาสูตรอาหารเพิ่ม
                </Link>
            </div>

            {favoriteRecipes.length > 0 ? (
                <div className="row g-4">
                    {favoriteRecipes.map(recipe => (
                        <div key={recipe.id} className="col-12 col-sm-6 col-lg-4">
                            <div className="card recipe-card h-100">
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

                                    {/* Remove Favorite Button */}
                                    <button
                                        className="btn-floating-fav is-fav"
                                        onClick={() => toggleFavorite(recipe.id)}
                                        title="ลบออกจากรายการโปรด"
                                        aria-label="ลบออกจากรายการโปรด"
                                    >
                                        <i className="fas fa-heart-broken text-danger"></i>
                                    </button>
                                </div>

                                <div className="card-body p-3.5 d-flex flex-column">
                                    <div className="mb-2 d-flex flex-wrap gap-1">
                                        {recipe.tags.slice(0, 2).map(tag => (
                                            <span key={tag} className="tag-pill" style={{ fontSize: '0.7rem', padding: '0.2rem 0.55rem' }}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <h5 className="card-title fw-bold mb-1">
                                        <Link to={`/recipes/${recipe.id}`} className="text-dark text-decoration-none hover-primary">
                                            {recipe.title}
                                        </Link>
                                    </h5>
                                    <p className="card-text text-muted small mb-3 text-truncate-2">
                                        {recipe.description}
                                    </p>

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
                    ))}
                </div>
            ) : (
                <div className="text-center py-5 bg-white rounded-4 border p-5 shadow-sm">
                    <span style={{ fontSize: '4rem' }}>❤️‍🩹</span>
                    <h4 className="fw-bold text-dark mt-3 mb-1">ยังไม่มีสูตรในรายการโปรด</h4>
                    <p className="text-muted small mb-4">กดไอคอนรูปหัวใจที่สูตรอาหารใดก็ได้ เพื่อบันทึกเป็นเมนูโปรดของคุณ</p>
                    <Link to="/" className="btn btn-primary rounded-pill px-4 fw-bold">
                        ไปเลือกดูสูตรอาหารทั้งหมด
                    </Link>
                </div>
            )}
        </div>
    );
}
