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
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2.5">
                <div>
                    <h2 className="fw-extrabold mb-1" style={{ letterSpacing: '-0.02em' }}>
                        {currentUser.role === 'admin' ? 'จัดการสูตรอาหารทั้งหมด' : 'สูตรอาหารของฉัน'}
                    </h2>
                    <p className="text-muted mb-0 small">
                        {currentUser.role === 'admin' 
                            ? `พบทั้งหมด ${recipes.length} รายการ (โหมดผู้ดูแลระบบ)` 
                            : `คุณสร้างไว้ทั้งหมด ${displayRecipes.length} รายการ`}
                    </p>
                </div>
                <div className="d-flex gap-2 align-items-center">
                    {currentUser.role === 'admin' && (
                        <div className="btn-group btn-group-sm rounded-pill overflow-hidden shadow-xs border" role="group">
                            <button 
                                type="button" 
                                className={`btn px-3 py-1.5 fw-bold ${filterAuthor === 'all' ? 'btn-primary' : 'btn-light'}`}
                                onClick={() => setFilterAuthor('all')}
                            >
                                ทั้งหมด ({recipes.length})
                            </button>
                            <button 
                                type="button" 
                                className={`btn px-3 py-1.5 fw-bold ${filterAuthor === 'mine' ? 'btn-primary' : 'btn-light'}`}
                                onClick={() => setFilterAuthor('mine')}
                            >
                                ของฉัน ({recipes.filter(r => r.authorId === currentUser.id).length})
                            </button>
                        </div>
                    )}
                    <Link to="/recipes/new" className="btn btn-primary rounded-pill px-4 shadow-sm fw-bold d-inline-flex align-items-center gap-1.5">
                        <i className="fas fa-plus"></i>
                        <span>เพิ่มสูตรใหม่</span>
                    </Link>
                </div>
            </div>

            {/* Recipes Table View */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden" style={{ border: '1px solid #E2E8F0' }}>
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', color: '#475569' }}>
                            <tr>
                                <th style={{ width: '42%', padding: '1rem 1.25rem', fontSize: '0.85rem', fontWeight: 700 }}>ชื่อสูตร & รายละเอียด</th>
                                <th style={{ padding: '1rem', fontSize: '0.85rem', fontWeight: 700 }}>ผู้เขียน</th>
                                <th style={{ padding: '1rem', fontSize: '0.85rem', fontWeight: 700 }}>คะแนนรีวิว</th>
                                <th style={{ padding: '1rem', fontSize: '0.85rem', fontWeight: 700 }}>หมวดหมู่</th>
                                <th className="text-end pe-4" style={{ padding: '1rem 1.25rem', fontSize: '0.85rem', fontWeight: 700 }}>การจัดการ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayRecipes.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-5 text-muted">
                                        <span style={{ fontSize: '3rem' }}>📖</span>
                                        <p className="mt-2 mb-0 fw-bold text-dark">ยังไม่มีสูตรอาหารในรายการ</p>
                                        <small className="text-muted">คลิกที่ "เพิ่มสูตรใหม่" เพื่อเริ่มต้นแบ่งปันความอร่อย</small>
                                    </td>
                                </tr>
                            ) : (
                                displayRecipes.map(recipe => (
                                    <tr key={recipe.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                                        <td style={{ padding: '0.85rem 1.25rem' }}>
                                            <div className="d-flex align-items-center gap-3">
                                                <div 
                                                    className="rounded-3 overflow-hidden shadow-xs flex-shrink-0 bg-light d-flex align-items-center justify-content-center border"
                                                    style={{ width: '58px', height: '58px' }}
                                                >
                                                    {recipe.image && (recipe.image.startsWith('http') || recipe.image.startsWith('data:image')) ? (
                                                        <img 
                                                            src={recipe.image} 
                                                            alt={recipe.title} 
                                                            className="w-100 h-100 object-fit-cover" 
                                                            style={{ objectFit: 'cover' }}
                                                            loading="lazy"
                                                        />
                                                    ) : (
                                                        <span style={{ fontSize: '1.8rem' }}>
                                                            {recipe.image || recipe.emoji || '🍽️'}
                                                        </span>
                                                    )}
                                                </div>
                                                <div>
                                                    <Link to={`/recipes/${recipe.id}`} className="fw-bold text-dark text-decoration-none hover-primary">
                                                        {recipe.title}
                                                    </Link>
                                                    <br />
                                                    <small className="text-muted text-truncate d-inline-block" style={{ maxWidth: '280px', fontSize: '0.8rem' }}>
                                                        {recipe.description}
                                                    </small>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="badge rounded-pill bg-light text-dark border px-2.5 py-1" style={{ fontSize: '0.78rem' }}>
                                                {recipe.author}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="d-flex align-items-center gap-1.5 text-warning fw-bold small">
                                                <i className="fas fa-star" style={{ fontSize: '0.75rem' }}></i>
                                                <span className="text-dark">{recipe.rating.toFixed(1)}</span>
                                                <span className="text-muted small">({recipe.reviews?.length || 0})</span>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="d-flex flex-wrap gap-1">
                                                {recipe.tags.slice(0, 2).map(tag => (
                                                    <span key={tag} className="tag-pill" style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}>{tag}</span>
                                                ))}
                                                {recipe.tags.length > 2 && (
                                                    <span className="text-muted small" style={{ fontSize: '0.7rem' }}>+{recipe.tags.length - 2}</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="text-end pe-4">
                                            <div className="btn-group btn-group-sm rounded-pill overflow-hidden border">
                                                <Link 
                                                    to={`/recipes/${recipe.id}`} 
                                                    className="btn btn-light"
                                                    title="ดูรายละเอียด"
                                                >
                                                    <i className="fas fa-eye text-primary"></i>
                                                </Link>
                                                
                                                {(currentUser.role === 'admin' || recipe.authorId === currentUser.id) && (
                                                    <>
                                                        <Link 
                                                            to={`/recipes/${recipe.id}/edit`} 
                                                            className="btn btn-light"
                                                            title="แก้ไขสูตร"
                                                        >
                                                            <i className="fas fa-pen-to-square text-warning"></i>
                                                        </Link>
                                                        <button
                                                            className="btn btn-light"
                                                            onClick={() => handleDelete(recipe.id, recipe.title)}
                                                            title="ลบสูตร"
                                                        >
                                                            <i className="fas fa-trash-alt text-danger"></i>
                                                        </button>
                                                    </>
                                                )}
                                                
                                                {currentUser.role === 'member' && recipe.authorId !== currentUser.id && (
                                                    <button
                                                        className="btn btn-light"
                                                        onClick={() => toggleFavorite(recipe.id)}
                                                        title="รายการโปรด"
                                                    >
                                                        <i className={`fas fa-heart ${userFavoritesList.includes(recipe.id) ? 'text-danger' : 'text-muted'}`}></i>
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
