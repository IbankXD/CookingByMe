import React from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../../context/RecipeContext';

export default function FavoritesPage() {
    const { recipes, userFavoritesList, toggleFavorite } = useRecipes();

    const favoriteRecipes = recipes.filter(r => userFavoritesList.includes(r.id));

    return (
        <div className="favorites-page">
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <div>
                    <h2 className="fw-bold mb-1">
                        <i className="fas fa-heart text-danger me-2"></i> รายการโปรดของฉัน
                    </h2>
                    <p className="text-muted mb-0">เมนูอาหารที่คุณบันทึกไว้สำหรับมื้อพิเศษ</p>
                </div>
                <Link to="/recipes" className="btn btn-outline-primary rounded-pill px-4 btn-sm">
                    ค้นหาสูตรเพิ่ม
                </Link>
            </div>

            {favoriteRecipes.length > 0 ? (
                <div className="row g-4">
                    {favoriteRecipes.map(recipe => (
                        <div key={recipe.id} className="col-md-6 col-lg-4">
                            <div className="card recipe-card h-100 shadow-sm border-0 d-flex flex-column overflow-hidden">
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

                                <div className="card-body d-flex flex-column p-4">
                                    <h5 className="card-title fw-bold mb-1">
                                        <Link to={`/recipes/${recipe.id}`} className="text-dark text-decoration-none">
                                            {recipe.title}
                                        </Link>
                                    </h5>
                                    <p className="card-text text-muted small mb-3 text-truncate-2">
                                        {recipe.description}
                                    </p>

                                    <div className="mb-3">
                                        {recipe.tags.map(tag => (
                                            <span key={tag} className="tag me-1">{tag}</span>
                                        ))}
                                    </div>

                                    <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top">
                                        <div className="rating small">
                                            {[...Array(5)].map((_, i) => (
                                                <i key={i} className={`fas fa-star ${i < Math.floor(recipe.rating) ? 'text-warning' : 'text-muted'}`}></i>
                                            ))}
                                            <span className="ms-1 fw-bold">({recipe.rating.toFixed(1)})</span>
                                        </div>

                                        <div className="d-flex gap-2">
                                            <button
                                                className="btn btn-sm btn-danger rounded-circle"
                                                style={{ width: '34px', height: '34px' }}
                                                onClick={() => toggleFavorite(recipe.id)}
                                                title="ลบออกจากรายการโปรด"
                                            >
                                                <i className="fas fa-heart-broken"></i>
                                            </button>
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
                    ))}
                </div>
            ) : (
                <div className="text-center py-5 bg-white rounded-4 shadow-sm p-4">
                    <span style={{ fontSize: '3.5rem' }}>❤️‍🩹</span>
                    <h4 className="text-muted mt-3">ยังไม่มีสูตรในรายการโปรด</h4>
                    <p className="text-muted small mb-4">กดไอคอนรูปหัวใจที่เมนูไหนก็ได้ เพื่อบันทึกเป็นเมนูโปรดของคุณ</p>
                    <Link to="/" className="btn btn-primary rounded-pill px-4">
                        ไปเลือกดูสูตรอาหาร
                    </Link>
                </div>
            )}
        </div>
    );
}