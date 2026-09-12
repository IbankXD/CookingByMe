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
                <h3>ไม่พบสูตรอาหารที่คุณกำลังค้นหา</h3>
                <Link to="/recipes" className="btn btn-primary mt-3">กลับไปหน้ารวมสูตร</Link>
            </div>
        );
    }

    const isFavorite = userFavoritesList.includes(recipe.id);

    // Helper: Scale ingredient quantities based on servings
    const scaleIngredient = (ingredientStr) => {
        const ratio = servings / baseServings;
        if (ratio === 1) return ingredientStr;

        // Matches numbers, decimals, or fractions e.g., "300", "2.5", "1/2"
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
            {/* Header Breadcrumb & Back */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <button className="btn btn-outline-secondary btn-sm rounded-pill px-3" onClick={() => navigate(-1)}>
                    <i className="fas fa-arrow-left me-1"></i> ย้อนกลับ
                </button>
                <div className="d-flex gap-2">
                    <button 
                        className="btn btn-warning rounded-pill px-4 fw-bold shadow-sm d-flex align-items-center gap-2"
                        onClick={() => setIsCookingModeOpen(true)}
                    >
                        <i className="fas fa-fire-burner"></i>
                        เริ่มทำอาหาร (Cooking Mode)
                    </button>
                    {currentUser && currentUser.role === 'member' && (
                        <button
                            className={`btn rounded-pill px-3 ${isFavorite ? 'btn-danger' : 'btn-outline-danger'}`}
                            onClick={() => toggleFavorite(recipe.id)}
                        >
                            <i className={`fas fa-heart me-1`}></i>
                            {isFavorite ? 'อยู่ในรายการโปรด' : 'เพิ่มในรายการโปรด'}
                        </button>
                    )}
                </div>
            </div>

            <div className="row g-4">
                {/* Left Column: Media & Ingredients */}
                <div className="col-lg-7">
                    {/* Hero Image / Banner */}
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                        <div style={{ height: '320px', width: '100%', position: 'relative' }}>
                            {recipe.image && recipe.image.startsWith('http') ? (
                                <img 
                                    src={recipe.image} 
                                    alt={recipe.title} 
                                    className="w-100 h-100 object-fit-cover"
                                    style={{ objectFit: 'cover' }}
                                />
                            ) : (
                                <div className="recipe-image h-100" style={{ fontSize: '5rem' }}>
                                    {recipe.image || recipe.emoji || '🍽️'}
                                </div>
                            )}
                            <div 
                                className="position-absolute bottom-0 start-0 w-100 p-4" 
                                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)', color: 'white' }}
                            >
                                <h1 className="fw-bold mb-1">{recipe.title}</h1>
                                <p className="mb-2 text-white-50">{recipe.description}</p>
                                <div className="d-flex align-items-center gap-3">
                                    <div className="rating">
                                        {[...Array(5)].map((_, i) => (
                                            <i key={i} className={`fas fa-star ${i < Math.floor(recipe.rating) ? 'text-warning' : 'text-secondary'}`}></i>
                                        ))}
                                        <span className="ms-1 text-white fw-bold">({recipe.rating.toFixed(1)})</span>
                                    </div>
                                    <small className="text-white-50">โดย {recipe.author}</small>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tags */}
                    <div className="mb-4">
                        {recipe.tags.map(tag => (
                            <span key={tag} className="tag me-1 px-3 py-1 rounded-pill">{tag}</span>
                        ))}
                    </div>

                    {/* Portion Calculator & Ingredients */}
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                                <h4 className="fw-bold mb-0">
                                    <i className="fas fa-carrot text-danger me-2"></i> วัตถุดิบ
                                </h4>
                                
                                {/* Portion Selector */}
                                <div className="d-flex align-items-center gap-2 bg-light p-1 px-3 rounded-pill border">
                                    <small className="text-muted fw-bold">สัดส่วนสำหรับ:</small>
                                    <button 
                                        className="btn btn-sm btn-outline-secondary rounded-circle"
                                        style={{ width: '28px', height: '28px', padding: 0 }}
                                        onClick={() => setServings(prev => Math.max(1, prev - 1))}
                                    >
                                        -
                                    </button>
                                    <span className="fw-bold px-2 text-primary">{servings} ที่</span>
                                    <button 
                                        className="btn btn-sm btn-outline-secondary rounded-circle"
                                        style={{ width: '28px', height: '28px', padding: 0 }}
                                        onClick={() => setServings(prev => prev + 1)}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <ul className="list-group list-group-flush">
                                {recipe.ingredients.map((ingredient, index) => (
                                    <li key={index} className="list-group-item d-flex align-items-center px-0 py-2 border-light">
                                        <i className="fas fa-check-circle text-success me-2 fs-5"></i>
                                        <span className="fs-6">{scaleIngredient(ingredient)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Right Column: Instructions & Reviews */}
                <div className="col-lg-5">
                    {/* Instructions */}
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h4 className="fw-bold mb-0">
                                    <i className="fas fa-list-ol text-primary me-2"></i> ขั้นตอนการทำ
                                </h4>
                                <button 
                                    className="btn btn-sm btn-outline-primary rounded-pill"
                                    onClick={() => setIsCookingModeOpen(true)}
                                >
                                    <i className="fas fa-expand me-1"></i> โหมดเต็มจอ
                                </button>
                            </div>
                            <ol className="list-group list-group-numbered list-group-flush">
                                {recipe.instructions.map((instruction, index) => (
                                    <li key={index} className="list-group-item px-0 py-3 border-light">
                                        <span className="ms-2">{instruction}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>

                    {/* Reviews & Ratings */}
                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-3 d-flex justify-content-between align-items-center">
                                <span>รีวิวและความเห็น ({recipe.reviews?.length || 0})</span>
                                <span className="badge bg-warning text-dark">
                                    <i className="fas fa-star me-1"></i>{recipe.rating.toFixed(1)}
                                </span>
                            </h5>

                            {/* Review List */}
                            <div className="mb-3" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                                {recipe.reviews && recipe.reviews.length > 0 ? (
                                    recipe.reviews.map((rev, index) => (
                                        <div key={index} className="border-bottom pb-2 mb-2">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <strong className="small">{rev.username}</strong>
                                                <div className="rating small">
                                                    {[...Array(5)].map((_, i) => (
                                                        <i key={i} className={`fas fa-star ${i < rev.rating ? 'text-warning' : 'text-muted'}`}></i>
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="mb-0 text-muted small mt-1">{rev.comment}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted small">ยังไม่มีรีวิว มาร่วมแบ่งปันรสชาติเป็นคนแรก!</p>
                                )}
                            </div>

                            {/* Review Form */}
                            {currentUser && currentUser.role === 'member' && recipe.authorId !== currentUser.id && (
                                <form onSubmit={handleReviewSubmit} className="pt-3 border-top">
                                    <h6 className="fw-bold small">{userReview ? 'แก้ไขรีวิวของคุณ' : 'เขียนรีวิว'}</h6>
                                    <div className="mb-2">
                                        <select 
                                            className="form-select form-select-sm rounded-pill"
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
                                            className="form-control form-control-sm rounded-3"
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