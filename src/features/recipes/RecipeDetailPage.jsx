import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useRecipes } from '../../context/RecipeContext';
import { useAuth } from '../../context/AuthContext';
import CookingModeModal from './CookingModeModal';

export default function RecipeDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { recipes, addReview, toggleFavorite, userFavoritesList } = useRecipes();
    const { currentUser } = useAuth();

    const recipe = recipes.find(r => r.id === parseInt(id));

    // Portion calculator state
    const baseServings = recipe?.servings || 2;
    const [servings, setServings] = useState(baseServings);

    // Cooking mode modal state
    const [isCookingModeOpen, setIsCookingModeOpen] = useState(false);

    // Review form state
    const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

    const userReview = recipe?.reviews?.find(r => r.userId === currentUser?.id);

    useEffect(() => {
        if (recipe) {
            setServings(recipe.servings || 2);
        }
    }, [recipe]);

    useEffect(() => {
        if (userReview) {
            setReviewData({ rating: userReview.rating, comment: userReview.comment });
        } else {
            setReviewData({ rating: 5, comment: '' });
        }
    }, [userReview]);

    if (!recipe) {
        return (
            <div className="text-center py-5">
                <span style={{ fontSize: '4rem' }}>🍽️</span>
                <h3 className="fw-bold mt-3">ไม่พบสูตรอาหารที่คุณกำลังค้นหา</h3>
                <Link to="/recipes" className="btn btn-primary rounded-pill mt-3 px-4">กลับไปหน้ารวมสูตร</Link>
            </div>
        );
    }

    const isFavorite = userFavoritesList.includes(recipe.id);

    // Helper: Scale ingredient quantities based on servings
    const scaleIngredient = (ingredientStr) => {
        const ratio = servings / baseServings;
        if (ratio === 1) return ingredientStr;

        return ingredientStr.replace(/(\d+(\.\d+)?|\d+\/\d+)/g, (match) => {
            if (match.includes('/')) {
                const [numerator, denominator] = match.split('/').map(Number);
                const val = (numerator / denominator) * ratio;
                return val % 1 === 0 ? val.toString() : val.toFixed(1);
            }
            const val = parseFloat(match) * ratio;
            return val % 1 === 0 ? val.toString() : val.toFixed(1);
        });
    };

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (!reviewData.comment.trim()) {
            alert('กรุณาเขียนความคิดเห็น');
            return;
        }
        addReview(recipe.id, reviewData.rating, reviewData.comment);
        alert(userReview ? 'อัปเดตรีวิวสำเร็จ!' : 'เพิ่มรีวิวสำเร็จ!');
    };

    return (
        <div className="recipe-detail-page">
            {/* Header Breadcrumb & Actions */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2.5">
                <button 
                    className="btn btn-secondary-light btn-sm d-inline-flex align-items-center gap-1.5"
                    onClick={() => navigate(-1)}
                >
                    <i className="fas fa-chevron-left" style={{ fontSize: '0.75rem' }}></i>
                    <span>ย้อนกลับ</span>
                </button>

                <div className="d-flex gap-2 align-items-center">
                    <button 
                        className="btn btn-cooking-mode d-inline-flex align-items-center gap-2"
                        onClick={() => setIsCookingModeOpen(true)}
                    >
                        <i className="fas fa-fire-burner"></i>
                        <span>เริ่มทำอาหาร (Cooking Mode)</span>
                    </button>

                    {currentUser && currentUser.role === 'member' && (
                        <button
                            className={`btn rounded-pill px-3.5 d-inline-flex align-items-center gap-1.5 ${
                                isFavorite ? 'btn-danger' : 'btn-outline-danger'
                            }`}
                            onClick={() => toggleFavorite(recipe.id)}
                            style={{ fontWeight: 600, fontSize: '0.875rem' }}
                        >
                            <i className="fas fa-heart"></i>
                            <span className="d-none d-sm-inline">{isFavorite ? 'อยู่ในรายการโปรด' : 'บันทึกโปรด'}</span>
                        </button>
                    )}
                </div>
            </div>

            <div className="row g-4">
                {/* Left Column: Media & Ingredients */}
                <div className="col-lg-7">
                    {/* Hero Image Card */}
                    <div className="card border-0 rounded-4 overflow-hidden shadow-sm mb-4">
                        <div style={{ height: '340px', width: '100%', position: 'relative', backgroundColor: '#F1F5F9' }}>
                            {recipe.image && (recipe.image.startsWith('http') || recipe.image.startsWith('data:image')) ? (
                                <img 
                                    src={recipe.image} 
                                    alt={recipe.title} 
                                    className="w-100 h-100 object-fit-cover"
                                    style={{ objectFit: 'cover' }}
                                />
                            ) : (
                                <div className="recipe-image-fallback h-100" style={{ fontSize: '5.5rem' }}>
                                    {recipe.image || recipe.emoji || '🍽️'}
                                </div>
                            )}

                            {/* Floating bottom gradient bar */}
                            <div 
                                className="position-absolute bottom-0 start-0 w-100 p-4" 
                                style={{ background: 'linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.4) 60%, transparent 100%)', color: 'white' }}
                            >
                                <h1 className="fw-extrabold mb-1.5 text-white" style={{ letterSpacing: '-0.02em' }}>{recipe.title}</h1>
                                <p className="mb-2 text-white-50 small" style={{ maxWidth: '90%' }}>{recipe.description}</p>
                                
                                <div className="d-flex align-items-center gap-3">
                                    <div className="d-flex align-items-center gap-1 text-warning fw-bold small">
                                        <i className="fas fa-star"></i>
                                        <span>{recipe.rating.toFixed(1)}</span>
                                        <span className="text-white-50">({recipe.reviews?.length || 0} รีวิว)</span>
                                    </div>
                                    <span className="text-white-50">•</span>
                                    <small className="text-white-50">สูตรโดย <strong>{recipe.author}</strong></small>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tag Pills */}
                    <div className="mb-4 d-flex flex-wrap gap-1.5">
                        {recipe.tags.map(tag => (
                            <span key={tag} className="tag-pill px-3 py-1">
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Portion Calculator & Ingredients */}
                    <div className="card border-0 rounded-4 shadow-sm mb-4" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3.5 flex-wrap gap-2">
                                <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
                                    <i className="fas fa-carrot" style={{ color: '#EA580C' }}></i> 
                                    <span>วัตถุดิบ</span>
                                </h4>
                                
                                {/* Portion Selector Pill */}
                                <div className="d-flex align-items-center gap-2 px-3 py-1 rounded-pill" style={{ background: '#FFF7ED', border: '1px solid #FED7AA' }}>
                                    <small className="text-muted fw-bold" style={{ fontSize: '0.8rem' }}>สัดส่วนสำหรับ:</small>
                                    <button 
                                        className="btn btn-sm btn-light rounded-circle shadow-xs border d-flex align-items-center justify-content-center"
                                        style={{ width: '26px', height: '26px', padding: 0 }}
                                        onClick={() => setServings(prev => Math.max(1, prev - 1))}
                                        title="ลดสัดส่วน"
                                    >
                                        <i className="fas fa-minus" style={{ fontSize: '0.65rem' }}></i>
                                    </button>
                                    <span className="fw-bold text-dark px-1.5" style={{ fontSize: '0.9rem' }}>{servings} ที่</span>
                                    <button 
                                        className="btn btn-sm btn-light rounded-circle shadow-xs border d-flex align-items-center justify-content-center"
                                        style={{ width: '26px', height: '26px', padding: 0 }}
                                        onClick={() => setServings(prev => prev + 1)}
                                        title="เพิ่มสัดส่วน"
                                    >
                                        <i className="fas fa-plus" style={{ fontSize: '0.65rem' }}></i>
                                    </button>
                                </div>
                            </div>

                            <ul className="list-group list-group-flush">
                                {recipe.ingredients.map((ingredient, index) => (
                                    <li key={index} className="list-group-item d-flex align-items-center px-0 py-2.5 border-light">
                                        <div 
                                            className="d-flex align-items-center justify-content-center rounded-circle me-3"
                                            style={{ width: '24px', height: '24px', background: '#ECFDF5', color: '#059669', flexShrink: 0 }}
                                        >
                                            <i className="fas fa-check" style={{ fontSize: '0.7rem' }}></i>
                                        </div>
                                        <span className="text-dark" style={{ fontSize: '0.95rem' }}>{scaleIngredient(ingredient)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Right Column: Instructions & Reviews */}
                <div className="col-lg-5">
                    {/* Instructions */}
                    <div className="card border-0 rounded-4 shadow-sm mb-4" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
                                    <i className="fas fa-list-check text-primary"></i> 
                                    <span>ขั้นตอนการปรุง</span>
                                </h4>
                                <button 
                                    className="btn btn-sm btn-outline-primary rounded-pill px-3"
                                    onClick={() => setIsCookingModeOpen(true)}
                                >
                                    <i className="fas fa-expand me-1"></i> โหมดเต็มจอ
                                </button>
                            </div>
                            
                            <div className="d-flex flex-column gap-3">
                                {recipe.instructions.map((instruction, index) => (
                                    <div key={index} className="d-flex gap-3 p-2.5 rounded-3" style={{ background: '#F8FAFC' }}>
                                        <div 
                                            className="rounded-circle d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                                            style={{ width: '28px', height: '28px', background: '#FFEDD5', color: '#EA580C', fontSize: '0.825rem' }}
                                        >
                                            {index + 1}
                                        </div>
                                        <p className="mb-0 text-dark small" style={{ lineHeight: 1.55 }}>
                                            {instruction}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Reviews & Ratings Card */}
                    <div className="card border-0 rounded-4 shadow-sm" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="fw-bold mb-0">รีวิวและความเห็น ({recipe.reviews?.length || 0})</h5>
                                <span className="badge rounded-pill bg-light text-warning border px-2.5 py-1 fw-bold">
                                    ★ {recipe.rating.toFixed(1)}
                                </span>
                            </div>

                            {/* Review List */}
                            <div className="mb-3" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                                {recipe.reviews && recipe.reviews.length > 0 ? (
                                    recipe.reviews.map((rev, index) => (
                                        <div key={index} className="border-bottom pb-2.5 mb-2.5">
                                            <div className="d-flex justify-content-between align-items-center mb-1">
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="user-avatar-circle" style={{ width: '24px', height: '24px', fontSize: '0.75rem' }}>
                                                        {rev.username.charAt(0).toUpperCase()}
                                                    </div>
                                                    <strong className="small text-dark">{rev.username}</strong>
                                                </div>
                                                <div className="rating small">
                                                    {[...Array(5)].map((_, i) => (
                                                        <i key={i} className={`fas fa-star ${i < rev.rating ? 'text-warning' : 'text-muted'}`} style={{ fontSize: '0.7rem' }}></i>
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="mb-0 text-muted small ps-4">{rev.comment}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted small text-center py-3">ยังไม่มีรีวิว มาร่วมแบ่งปันรสชาติเป็นคนแรก!</p>
                                )}
                            </div>

                            {/* Review Form */}
                            {currentUser && currentUser.role === 'member' && recipe.authorId !== currentUser.id && (
                                <form onSubmit={handleReviewSubmit} className="pt-3 border-top">
                                    <h6 className="fw-bold small mb-2">{userReview ? 'แก้ไขรีวิวของคุณ' : 'เขียนรีวิวสูตรนี้'}</h6>
                                    <div className="mb-2">
                                        <select 
                                            className="form-select form-select-sm rounded-pill shadow-none"
                                            value={reviewData.rating}
                                            onChange={(e) => setReviewData({...reviewData, rating: parseInt(e.target.value)})}
                                        >
                                            <option value={5}>⭐⭐⭐⭐⭐ (5 ดาว - อร่อยมาก)</option>
                                            <option value={4}>⭐⭐⭐⭐ (4 ดาว - รสชาติดี)</option>
                                            <option value={3}>⭐⭐⭐ (3 ดาว - พอใช้)</option>
                                            <option value={2}>⭐⭐ (2 ดาว - ปานกลาง)</option>
                                            <option value={1}>⭐ (1 ดาว - ต้องปรับปรุง)</option>
                                        </select>
                                    </div>
                                    <div className="mb-2">
                                        <textarea
                                            className="form-control form-control-sm rounded-3 shadow-none"
                                            rows="2"
                                            placeholder="บอกเล่าเคล็ดลับหรือรสชาติ..."
                                            value={reviewData.comment}
                                            onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-sm rounded-pill w-100">
                                        {userReview ? 'อัปเดตรีวิว' : 'ส่งรีวิว'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Cooking Mode Modal */}
            {isCookingModeOpen && (
                <CookingModeModal 
                    recipe={recipe} 
                    onClose={() => setIsCookingModeOpen(false)} 
                />
            )}
        </div>
    );
}
