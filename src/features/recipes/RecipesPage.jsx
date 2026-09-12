import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRecipes } from '../../context/RecipeContext';
import { useAuth } from '../../context/AuthContext';

export default function RecipesPage() {
    const navigate = useNavigate();
    const { recipes, deleteRecipe, userFavoritesList, toggleFavorite } = useRecipes();
    const { currentUser } = useAuth();

    const [filterAuthor, setFilterAuthor] = useState('all');

    // Filter recipes based on role and tab
    const displayRecipes = recipes.filter(r => {
        if (currentUser.role === 'admin') {
            if (filterAuthor === 'mine') return r.authorId === currentUser.id;
            return true;
        }
        return r.authorId === currentUser.id;
    });

    const handleDelete = (id, title) => {
        if (window.confirm(`คุณแน่ใจหรือไม่ที่จะลบสูตร "${title}"?`)) {
            deleteRecipe(id);
            alert('ลบสูตรอาหารสำเร็จ');
        }
    };

    return (
        <div className="recipes-page">
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <div>
                    <h2 className="fw-bold mb-1">
                        {currentUser.role === 'admin' ? 'จัดการสูตรอาหารทั้งหมด' : 'สูตรอาหารของฉัน'}
                    </h2>
                    <p className="text-muted mb-0">
                        {currentUser.role === 'admin' 
                            ? `พบทั้งหมด ${recipes.length} รายการ (โหมดผู้ดูแลระบบ)` 
                            : `คุณสร้างไว้ทั้งหมด ${displayRecipes.length} รายการ`}
                    </p>
                </div>
                <div className="d-flex gap-2">
                    {currentUser.role === 'admin' && (
                        <div className="btn-group btn-group-sm rounded-pill overflow-hidden shadow-sm" role="group">
                            <button 
                                type="button" 
                                className={`btn ${filterAuthor === 'all' ? 'btn-primary' : 'btn-light'}`}
                                onClick={() => setFilterAuthor('all')}
                            >
                                ทั้งหมด ({recipes.length})
                            </button>
                            <button 
                                type="button" 
                                className={`btn ${filterAuthor === 'mine' ? 'btn-primary' : 'btn-light'}`}
                                onClick={() => setFilterAuthor('mine')}
                            >
                                ของฉัน ({recipes.filter(r => r.authorId === currentUser.id).length})
                            </button>
                        </div>
                    )}
                    <Link to="/recipes/new" className="btn btn-primary rounded-pill px-4 shadow-sm fw-bold">
                        <i className="fas fa-plus me-1"></i> เพิ่มสูตรใหม่
                    </Link>
                </div>
            </div>

            {/* Recipes Table View */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th style={{ width: '40%' }}>ชื่อสูตร</th>
                                <th>ผู้เขียน</th>
                                <th>คะแนนรีวิว</th>
                                <th>หมวดหมู่</th>
                                <th className="text-end pe-4">การจัดการ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayRecipes.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-5 text-muted">
                                        <span style={{ fontSize: '2.5rem' }}>📖</span>
                                        <p className="mt-2 mb-0">ยังไม่มีสูตรอาหารในรายการ</p>
                                    </td>
                                </tr>
                            ) : (
                                displayRecipes.map(recipe => (
                                    <tr key={recipe.id}>
                                        <td>
                                            <div className="d-flex align-items-center gap-3">
                                                <div 
                                                    className="rounded-3 overflow-hidden shadow-sm flex-shrink-0 bg-light d-flex align-items-center justify-content-center"
                                                    style={{ width: '56px', height: '56px' }}
                                                >
                                                    {recipe.image && recipe.image.startsWith('http') ? (
                                                        <img 
                                                            src={recipe.image} 
                                                            alt={recipe.title} 
                                                            className="w-100 h-100 object-fit-cover" 
                                                            style={{ objectFit: 'cover' }}
                                                        />
                                                    ) : recipe.image && recipe.image.startsWith('data:image') ? (
                                                        <img 
                                                            src={recipe.image} 
                                                            alt={recipe.title} 
                                                            className="w-100 h-100 object-fit-cover" 
                                                            style={{ objectFit: 'cover' }}
                                                        />
                                                    ) : (
                                                        <span style={{ fontSize: '1.8rem' }}>
                                                            {recipe.image || recipe.emoji || '🍽️'}
                                                        </span>
                                                    )}
                                                </div>
                                                <div>
                                                    <Link to={`/recipes/${recipe.id}`} className="fw-bold text-dark text-decoration-none">
                                                        {recipe.title}
                                                    </Link>
                                                    <br />
                                                    <small className="text-muted text-truncate d-inline-block" style={{ maxWidth: '280px' }}>
                                                        {recipe.description}
                                                    </small>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="badge bg-light text-dark border">
                                                {recipe.author}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="rating small">
                                                {[...Array(5)].map((_, i) => (
                                                    <i key={i} className={`fas fa-star ${i < Math.floor(recipe.rating) ? 'text-warning' : 'text-muted'}`}></i>
                                                ))}
                                                <span className="ms-1 fw-bold">({recipe.rating.toFixed(1)})</span>
                                            </div>
                                            <small className="text-muted">{recipe.reviews?.length || 0} รีวิว</small>
                                        </td>
                                        <td>
                                            {recipe.tags.slice(0, 2).map(tag => (
                                                <span key={tag} className="tag me-1">{tag}</span>
                                            ))}
                                            {recipe.tags.length > 2 && (
                                                <span className="text-muted small">+{recipe.tags.length - 2}</span>
                                            )}
                                        </td>
                                        <td className="text-end pe-4">
                                            <div className="btn-group btn-group-sm">
                                                <Link 
                                                    to={`/recipes/${recipe.id}`} 
                                                    className="btn btn-outline-primary"
                                                    title="ดูรายละเอียด"
                                                >
                                                    <i className="fas fa-eye"></i>
                                                </Link>
                                                
                                                {(currentUser.role === 'admin' || recipe.authorId === currentUser.id) && (
                                                    <>
                                                        <Link 
                                                            to={`/recipes/${recipe.id}/edit`} 
                                                            className="btn btn-outline-warning"
                                                            title="แก้ไขสูตร"
                                                        >
                                                            <i className="fas fa-edit"></i>
                                                        </Link>
                                                        <button
                                                            className="btn btn-outline-danger"
                                                            onClick={() => handleDelete(recipe.id, recipe.title)}
                                                            title="ลบสูตร"
                                                        >
                                                            <i className="fas fa-trash"></i>
                                                        </button>
                                                    </>
                                                )}
                                                
                                                {currentUser.role === 'member' && recipe.authorId !== currentUser.id && (
                                                    <button
                                                        className={`btn ${userFavoritesList.includes(recipe.id) ? 'btn-danger' : 'btn-outline-danger'}`}
                                                        onClick={() => toggleFavorite(recipe.id)}
                                                        title="รายการโปรด"
                                                    >
                                                        <i className="fas fa-heart"></i>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}