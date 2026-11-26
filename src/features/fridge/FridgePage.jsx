import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../../context/RecipeContext';

const commonIngredientsGrouped = [
    {
        category: 'เนื้อสัตว์ & โปรตีน',
        items: ['ไข่ไก่', 'หมูสับ', 'เนื้อไก่', 'กุ้งสด', 'หมูกรอบ', 'เต้าหู้เหลือง']
    },
    {
        category: 'ผัก & สมุนไพร',
        items: ['ใบกะเพรา', 'กระเทียม', 'พริก', 'มะนาว', 'หอมใหญ่', 'มะเขือเทศ', 'ถั่วงอก', 'ใบโหระพา', 'ข่า', 'ตะไคร้']
    },
    {
        category: 'เส้น & เครื่องปรุง',
        items: ['วุ้นเส้น', 'เส้นผัดไทย', 'ข้าวสวย', 'กะทิ', 'น้ำปลา', 'น้ำตาลปี๊บ', 'น้ำมันหอย', 'น้ำพริกเผา']
    }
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
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                        <span className="badge rounded-pill px-2.5 py-1" style={{ background: '#ECFDF5', color: '#059669', fontWeight: 700, fontSize: '0.75rem' }}>
                            <i className="fas fa-magic me-1"></i> Smart Matching
                        </span>
                    </div>
                    <h2 className="display-6 fw-extrabold mb-1" style={{ letterSpacing: '-0.03em' }}>
                        🧊 ตู้เย็นของฉัน (What's in my fridge?)
                    </h2>
                    <p className="text-muted mb-0">
                        เลือกหรือพิมพ์วัตถุดิบที่คุณมีในบ้าน แล้วระบบจะจับคู่สูตรอาหารที่พร้อมทำทันที
                    </p>
                </div>

                {selectedIngredients.length > 0 && (
                    <button className="btn btn-outline-danger btn-sm rounded-pill px-3 py-1.5" onClick={clearAll}>
                        <i className="fas fa-trash-alt me-1.5"></i> ล้างวัตถุดิบทั้งหมด
                    </button>
                )}
            </div>

            {/* Ingredient Selector Card */}
            <div className="card shadow-sm border-0 rounded-4 mb-4" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                <div className="card-body p-4">
                    <label className="form-label fw-bold mb-2 small text-uppercase text-muted" style={{ letterSpacing: '0.05em' }}>
                        <i className="fas fa-plus-circle me-1" style={{ color: '#EA580C' }}></i> พิมพ์เพิ่มวัตถุดิบที่คุณมี:
                    </label>
                    
                    <form 
                        onSubmit={(e) => { e.preventDefault(); addIngredient(inputItem); }}
                        className="d-flex gap-2 mb-4"
                    >
                        <input
                            type="text"
                            className="form-control rounded-pill px-3.5 shadow-none"
                            placeholder="พิมพ์ชื่อวัตถุดิบ เช่น กุ้งสด, หมูกรอบ, คะน้า แล้วกด Enter..."
                            value={inputItem}
                            onChange={(e) => setInputItem(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary rounded-pill px-4 text-nowrap d-flex align-items-center gap-1.5">
                            <i className="fas fa-plus"></i>
                            <span>เพิ่ม</span>
                        </button>
                    </form>

                    {/* Common Quick Tags by Category */}
                    <div className="mb-4">
                        <small className="text-muted fw-bold d-block mb-2">
                            วัตถุดิบยอดนิยม (คลิกเพื่อเลือกหรือนำออก):
                        </small>
                        <div className="d-flex flex-column gap-2.5">
                            {commonIngredientsGrouped.map(group => (
                                <div key={group.category} className="d-flex flex-wrap align-items-center gap-1.5">
                                    <span className="text-secondary small fw-bold me-1" style={{ minWidth: '110px', fontSize: '0.78rem' }}>
                                        {group.category}:
                                    </span>
                                    {group.items.map(item => {
                                        const isSelected = selectedIngredients.includes(item);
                                        return (
                                            <button
                                                key={item}
                                                type="button"
                                                className={`ingredient-chip ${isSelected ? 'selected' : ''}`}
                                                onClick={() => toggleCommon(item)}
                                            >
                                                {isSelected && <i className="fas fa-check text-success" style={{ fontSize: '0.75rem' }}></i>}
                                                <span>{item}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Selected Ingredients Basket */}
                    <div className="p-3.5 rounded-3" style={{ background: '#F8FAFC', border: '1px dashed #CBD5E1' }}>
                        <div className="d-flex justify-content-between align-items-center mb-2.5">
                            <span className="fw-bold small text-dark d-flex align-items-center gap-1.5">
                                <i className="fas fa-basket-shopping" style={{ color: '#059669' }}></i> 
                                ของในตู้เย็นที่คุณเลือกไว้ ({selectedIngredients.length} รายการ):
                            </span>
                        </div>
                        {selectedIngredients.length === 0 ? (
                            <p className="text-muted small mb-0">ยังไม่ได้เลือกวัตถุดิบ ลองคลิกที่ปุ่มด้านบนได้เลยครับ!</p>
                        ) : (
                            <div className="d-flex flex-wrap gap-2">
                                {selectedIngredients.map(item => (
                                    <span 
                                        key={item} 
                                        className="badge bg-white text-dark border d-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-xs"
                                        style={{ fontSize: '0.875rem', fontWeight: 600 }}
                                    >
                                        <span>{item}</span>
                                        <i 
                                            className="fas fa-circle-xmark text-muted hover-danger cursor-pointer" 
                                            onClick={() => removeIngredient(item)}
                                            title="นำออก"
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
                <div className="d-flex align-items-center justify-content-between mb-3">
                    <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
                        <i className="fas fa-utensils" style={{ color: '#EA580C' }}></i> 
                        <span>เมนูที่ทำได้จากของในตู้เย็น</span>
                        <span className="badge rounded-pill bg-light text-dark border fs-6">{matchedRecipes.length}</span>
                    </h4>
                </div>

                {matchedRecipes.length === 0 ? (
                    <div className="text-center py-5 bg-white rounded-4 border p-4 shadow-sm">
                        <span style={{ fontSize: '3.5rem' }}>🥣</span>
                        <h5 className="fw-bold text-dark mt-3 mb-1">ยังไม่พบเมนูที่ตรงกับวัตถุดิบที่เลือก</h5>
                        <p className="text-muted small mb-0">ลองเพิ่มวัตถุดิบพื้นฐาน เช่น ไข่ไก่, หมูสับ, หรือเครื่องปรุงรส</p>
                    </div>
                ) : (
                    <div className="row g-4">
                        {matchedRecipes.map(recipe => (
                            <div key={recipe.id} className="col-12 col-md-6 col-lg-4">
                                <div className="card recipe-card h-100 position-relative">
                                    {/* Match Badge */}
                                    <div 
                                        className="position-absolute top-0 end-0 m-3 badge rounded-pill px-3 py-1.5 shadow-sm"
                                        style={{ 
                                            zIndex: 10, 
                                            fontSize: '0.8rem',
                                            fontWeight: 700,
                                            background: recipe.isFullMatch ? '#059669' : recipe.isPartialMatch ? '#F59E0B' : '#64748B',
                                            color: '#FFFFFF'
                                        }}
                                    >
                                        {recipe.isFullMatch ? '🟢 วัตถุดิบครบ 100%' : `🟡 วัตถุดิบตรง ${recipe.matchPercent}%`}
                                    </div>

                                    {/* Image */}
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
                                    </div>

                                    <div className="card-body p-3.5 d-flex flex-column">
                                        <h5 className="card-title fw-bold mb-1">
                                            <Link to={`/recipes/${recipe.id}`} className="text-dark text-decoration-none hover-primary">
                                                {recipe.title}
                                            </Link>
                                        </h5>
                                        <p className="card-text text-muted small mb-3 text-truncate-2">
                                            {recipe.description}
                                        </p>

                                        {/* Match progress bar */}
                                        <div className="mb-3">
                                            <div className="d-flex justify-content-between text-muted small mb-1" style={{ fontSize: '0.75rem' }}>
                                                <span>ความพร้อมของวัตถุดิบ</span>
                                                <span className="fw-bold text-dark">{recipe.matchPercent}%</span>
                                            </div>
                                            <div className="match-meter">
                                                <div 
                                                    className="match-meter-fill"
                                                    style={{ 
                                                        width: `${recipe.matchPercent}%`,
                                                        background: recipe.isFullMatch ? '#059669' : recipe.isPartialMatch ? '#F59E0B' : '#94A3B8'
                                                    }}
                                                ></div>
                                            </div>
                                        </div>

                                        {/* Missing Ingredients Box */}
                                        <div className="mb-3 mt-auto p-2.5 rounded-3 bg-light border small">
                                            {recipe.isFullMatch ? (
                                                <span className="text-success fw-bold d-flex align-items-center gap-1">
                                                    <i className="fas fa-check-circle"></i>
                                                    <span>วัตถุดิบครบถ้วน พร้อมเริ่มปรุงทันที!</span>
                                                </span>
                                            ) : (
                                                <div>
                                                    <span className="text-danger fw-bold d-block mb-1" style={{ fontSize: '0.78rem' }}>
                                                        <i className="fas fa-circle-exclamation me-1"></i> ขาดอีก {recipe.missingList.length} อย่าง:
                                                    </span>
                                                    <span className="text-muted d-block text-truncate" style={{ fontSize: '0.78rem' }}>
                                                        {recipe.missingList.slice(0, 2).join(', ')}
                                                        {recipe.missingList.length > 2 && ` และอีก ${recipe.missingList.length - 2} อย่าง`}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="d-flex justify-content-between align-items-center pt-2.5 border-top">
                                            <button 
                                                className={`btn btn-sm ${userFavoritesList.includes(recipe.id) ? 'btn-danger' : 'btn-outline-danger'} rounded-circle`}
                                                onClick={() => toggleFavorite(recipe.id)}
                                                style={{ width: '34px', height: '34px' }}
                                                title="บันทึกในรายการโปรด"
                                            >
                                                <i className="fas fa-heart"></i>
                                            </button>
                                            <Link to={`/recipes/${recipe.id}`} className="btn btn-primary btn-sm rounded-pill px-3.5 d-inline-flex align-items-center gap-1.5">
                                                <span>เข้าดูสูตร</span>
                                                <i className="fas fa-arrow-right" style={{ fontSize: '0.7rem' }}></i>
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
