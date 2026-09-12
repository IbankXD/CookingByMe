import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../../context/RecipeContext';

const commonIngredients = [
    'ไข่ไก่', 'หมูสับ', 'เนื้อไก่', 'กุ้งสด', 'ใบกะเพรา', 
    'กระเทียม', 'พริก', 'มะนาว', 'วุ้นเส้น', 'เส้นผัดไทย', 
    'กะทิ', 'เห็ดฟาง', 'ถั่วงอก', 'น้ำปลา', 'น้ำตาลปี๊บ'
];

export default function FridgePage() {
    const { recipes, userFavoritesList, toggleFavorite } = useRecipes();
    const [selectedIngredients, setSelectedIngredients] = useState(['ไข่ไก่', 'หมูสับ']);
    const [inputItem, setInputItem] = useState('');

    const addIngredient = (item) => {
        const trimmed = item.trim();
        if (trimmed && !selectedIngredients.includes(trimmed)) {
            setSelectedIngredients(prev => [...prev, trimmed]);
        }
        setInputItem('');
    };

    const removeIngredient = (item) => {
        setSelectedIngredients(prev => prev.filter(i => i !== item));
    };

    const toggleCommon = (item) => {
        if (selectedIngredients.includes(item)) {
            removeIngredient(item);
        } else {
            addIngredient(item);
        }
    };

    const clearAll = () => {
        setSelectedIngredients([]);
    };

    // Calculate recipe match scores
    const matchedRecipes = useMemo(() => {
        if (selectedIngredients.length === 0) return [];

        return recipes.map(recipe => {
            const total = recipe.ingredients.length;
            const matchedList = [];
            const missingList = [];

            recipe.ingredients.forEach(ingredientStr => {
                // Check if any selected ingredient matches this ingredient line
                const isMatched = selectedIngredients.some(userIng => 
                    ingredientStr.toLowerCase().includes(userIng.toLowerCase())
                );

                if (isMatched) {
                    matchedList.push(ingredientStr);
                } else {
                    missingList.push(ingredientStr);
                }
            });

            const matchPercent = Math.round((matchedList.length / total) * 100);

            return {
                ...recipe,
                matchPercent,
                matchedList,
                missingList,
                isFullMatch: matchPercent === 100,
                isPartialMatch: matchPercent >= 40 && matchPercent < 100
            };
        })
        .filter(r => r.matchPercent > 0)
        .sort((a, b) => b.matchPercent - a.matchPercent);
    }, [recipes, selectedIngredients]);

    return (
        <div className="fridge-page">
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <div>
                    <h2 className="mb-1 d-flex align-items-center gap-2">
                        <span>🧊</span> ตู้เย็นของฉัน (What's in my fridge?)
                    </h2>
                    <p className="text-muted mb-0">
                        เลือกวัตถุดิบที่คุณมีในตู้เย็น แล้วระบบจะคำนวณเมนูที่ทำได้ทันที!
                    </p>
                </div>
                {selectedIngredients.length > 0 && (
                    <button className="btn btn-outline-danger btn-sm rounded-pill" onClick={clearAll}>
                        <i className="fas fa-trash-alt me-1"></i> ล้างวัตถุดิบทั้งหมด
                    </button>
                )}
            </div>

            {/* Ingredient Selector Card */}
            <div className="card shadow-sm border-0 rounded-4 mb-4" style={{ background: 'rgba(255,255,255,0.9)' }}>
                <div className="card-body p-4">
                    <label className="form-label fw-bold mb-2">
                        <i className="fas fa-search me-1 text-primary"></i> เพิ่มวัตถุดิบที่มี:
                    </label>
                    
                    <form 
                        onSubmit={(e) => { e.preventDefault(); addIngredient(inputItem); }}
                        className="d-flex gap-2 mb-3"
                    >
                        <input
                            type="text"
                            className="form-control rounded-pill px-3"
                            placeholder="พิมพ์ชื่อวัตถุดิบ เช่น หมูกรอบ, คะน้า, เต้าหู้ แล้วกด Enter..."
                            value={inputItem}
                            onChange={(e) => setInputItem(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary rounded-pill px-4 text-nowrap">
                            <i className="fas fa-plus me-1"></i> เพิ่ม
                        </button>
                    </form>

                    {/* Common Quick Tags */}
                    <div className="mb-3">
                        <small className="text-muted d-block mb-2">วัตถุดิบยอดนิยม (คลิกเพื่อเลือก/ยกเลิก):</small>
                        <div className="d-flex flex-wrap gap-1">
                            {commonIngredients.map(item => {
                                const active = selectedIngredients.includes(item);
                                return (
                                    <button
                                        key={item}
                                        type="button"
                                        className={`btn btn-sm rounded-pill transition-all ${
                                            active ? 'btn-primary' : 'btn-outline-secondary bg-white'
                                        }`}
                                        style={{ fontSize: '0.85rem' }}
                                        onClick={() => toggleCommon(item)}
                                    >
                                        {active && <i className="fas fa-check me-1"></i>}
                                        {item}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Selected Ingredients Basket */}
                    <div className="p-3 rounded-3" style={{ background: '#f8f9fa' }}>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="fw-bold small text-dark">
                                <i className="fas fa-shopping-basket me-1 text-success"></i> 
                                วัตถุดิบในตู้เย็นของคุณ ({selectedIngredients.length} อย่าง):
                            </span>
                        </div>
                        {selectedIngredients.length === 0 ? (
                            <p className="text-muted small mb-0">ยังไม่ได้เลือกวัตถุดิบ ลองคลิกที่ปุ่มด้านบนได้เลย!</p>
                        ) : (
                            <div className="d-flex flex-wrap gap-2">
                                {selectedIngredients.map(item => (
                                    <span 
                                        key={item} 
                                        className="badge bg-success bg-opacity-75 text-white d-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-sm"
                                        style={{ fontSize: '0.9rem' }}
                                    >
                                        {item}
                                        <i 
                                            className="fas fa-times-circle cursor-pointer" 
                                            style={{ cursor: 'pointer' }}
                                            onClick={() => removeIngredient(item)}
                                        ></i>
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Results Section */}
            <div>
                <h4 className="mb-3 d-flex align-items-center gap-2">
                    <i className="fas fa-utensils text-warning"></i> 
                    เมนูที่แนะนำจากวัตถุดิบของคุณ 
                    <span className="badge bg-secondary rounded-pill fs-6">{matchedRecipes.length} เมนู</span>
                </h4>

                {matchedRecipes.length === 0 ? (
                    <div className="text-center py-5 bg-white rounded-4 shadow-sm p-4">
                        <span style={{ fontSize: '3rem' }}>🥣</span>
                        <h5 className="text-muted mt-3">ยังไม่พบเมนูที่ตรงกับวัตถุดิบที่เลือก</h5>
                        <p className="text-muted small">ลองเพิ่มวัตถุดิบพื้นฐาน เช่น ไข่ไก่, หมูสับ หรือน้ำปลา ดูสิครับ!</p>
                    </div>
                ) : (
                    <div className="row g-4">
                        {matchedRecipes.map(recipe => (
                            <div key={recipe.id} className="col-md-6 col-lg-4">
                                <div className="card recipe-card h-100 shadow-sm border-0 position-relative">
                                    {/* Match Badge */}
                                    <div 
                                        className={`position-absolute top-0 end-0 m-3 badge rounded-pill px-3 py-2 shadow-sm ${
                                            recipe.isFullMatch ? 'bg-success' : recipe.isPartialMatch ? 'bg-warning text-dark' : 'bg-info text-dark'
                                        }`}
                                        style={{ zIndex: 10, fontSize: '0.85rem' }}
                                    >
                                        {recipe.isFullMatch ? '🟢 วัตถุดิบครบ 100%' : `🟡 วัตถุดิบตรง ${recipe.matchPercent}%`}
                                    </div>

                                    {/* Image */}
                                    <Link to={`/recipes/${recipe.id}`} className="text-decoration-none">
                                        <div className="recipe-image-container position-relative" style={{ height: '180px', overflow: 'hidden' }}>
                                            {recipe.image && recipe.image.startsWith('http') ? (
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

                                    <div className="card-body d-flex flex-column">
                                        <h5 className="card-title fw-bold mb-1">
                                            <Link to={`/recipes/${recipe.id}`} className="text-dark text-decoration-none">
                                                {recipe.title}
                                            </Link>
                                        </h5>
                                        <p className="card-text text-muted small mb-3 text-truncate-2">
                                            {recipe.description}
                                        </p>

                                        {/* Missing Ingredients Preview */}
                                        <div className="mb-3 mt-auto p-2 rounded-2 bg-light small">
                                            {recipe.isFullMatch ? (
                                                <span className="text-success fw-bold">
                                                    <i className="fas fa-check-circle me-1"></i> วัตถุดิบครบถ้วน ทำได้เลย!
                                                </span>
                                            ) : (
                                                <div>
                                                    <span className="text-danger fw-bold d-block mb-1">
                                                        <i className="fas fa-exclamation-circle me-1"></i> ขาดอีก {recipe.missingList.length} อย่าง:
                                                    </span>
                                                    <span className="text-muted text-truncate d-block">
                                                        {recipe.missingList.slice(0, 2).join(', ')}
                                                        {recipe.missingList.length > 2 && ` และอีก ${recipe.missingList.length - 2} อย่าง`}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                                            <button 
                                                className={`btn btn-sm ${userFavoritesList.includes(recipe.id) ? 'btn-danger' : 'btn-outline-danger'} rounded-circle`}
                                                onClick={() => toggleFavorite(recipe.id)}
                                                style={{ width: '34px', height: '34px' }}
                                                title="บันทึกในรายการโปรด"
                                            >
                                                <i className="fas fa-heart"></i>
                                            </button>
                                            <Link to={`/recipes/${recipe.id}`} className="btn btn-primary btn-sm rounded-pill px-3">
                                                ดูวิธีทำ <i className="fas fa-arrow-right ms-1"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
