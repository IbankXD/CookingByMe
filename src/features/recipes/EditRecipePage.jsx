import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecipes } from '../../context/RecipeContext';
import { useAuth } from '../../context/AuthContext';

export default function EditRecipePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { recipes, updateRecipe, categories } = useRecipes();
    const { currentUser } = useAuth();

    const recipe = recipes.find(r => r.id === parseInt(id));

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        servings: 2,
        ingredients: [''],
        instructions: [''],
        tags: [],
        image: '',
        emoji: '🍽️'
    });

    const [imagePreview, setImagePreview] = useState('');
    const [imageType, setImageType] = useState('upload'); // 'upload' | 'url' | 'emoji'

    const foodEmojis = ['🍽️', '🍜', '🍲', '🍝', '🍕', '🍔', '🌮', '🍱', '🍛', '🍳', '🥘', '🍖', '🍗', '🥗', '🍰', '🧁', '🍪', '🥧'];

    useEffect(() => {
        if (!recipe) {
            alert('ไม่พบสูตรอาหารที่ต้องการแก้ไข');
            navigate('/recipes');
            return;
        }

        // Authorization check: only author or admin can edit
        if (currentUser.role !== 'admin' && recipe.authorId !== currentUser.id) {
            alert('คุณไม่มีสิทธิ์แก้ไขสูตรอาหารนี้');
            navigate('/recipes');
            return;
        }

        setFormData({
            title: recipe.title || '',
            description: recipe.description || '',
            servings: recipe.servings || 2,
            ingredients: recipe.ingredients || [''],
            instructions: recipe.instructions || [''],
            tags: recipe.tags || [],
            image: recipe.image || '',
            emoji: recipe.emoji || '🍽️'
        });

        if (recipe.image && recipe.image.startsWith('http')) {
            setImagePreview(recipe.image);
            setImageType('url');
        } else if (recipe.image && recipe.image.startsWith('data:image')) {
            setImagePreview(recipe.image);
            setImageType('upload');
        } else {
            setImageType('emoji');
        }
    }, [recipe, currentUser, navigate]);

    if (!recipe) {
        return <div className="text-center py-5">กำลังโหลดข้อมูล...</div>;
    }

    const handleImageFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert('ขนาดไฟล์ภาพต้องไม่เกิน 2MB');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
                setFormData(prev => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImageUrlChange = (url) => {
        setImagePreview(url);
        setFormData(prev => ({ ...prev, image: url }));
    };

    const handleArrayChange = (arrayName, index, value) => {
        const newArray = [...formData[arrayName]];
        newArray[index] = value;
        setFormData({ ...formData, [arrayName]: newArray });
    };

    const addInput = (arrayName) => {
        setFormData({ ...formData, [arrayName]: [...formData[arrayName], ''] });
    };

    const removeInput = (arrayName, index) => {
        if (formData[arrayName].length <= 1) return;
        setFormData({ ...formData, [arrayName]: formData[arrayName].filter((_, i) => i !== index) });
    };
    
    const toggleTag = (tag) => {
        setFormData({
            ...formData,
            tags: formData.tags.includes(tag)
                ? formData.tags.filter(t => t !== tag)
                : [...formData.tags, tag]
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.description.trim()) {
            alert('กรุณากรอกชื่อสูตรและคำอธิบาย');
            return;
        }

        const validIngredients = formData.ingredients.filter(item => item.trim());
        const validInstructions = formData.instructions.filter(item => item.trim());

        if (validIngredients.length === 0) {
            alert('กรุณากรอกวัตถุดิบอย่างน้อย 1 อย่าง');
            return;
        }

        if (validInstructions.length === 0) {
            alert('กรุณากรอกขั้นตอนการทำอย่างน้อย 1 ขั้นตอน');
            return;
        }

        const cleanedData = {
            ...formData,
            ingredients: validIngredients,
            instructions: validInstructions,
            image: formData.image || formData.emoji
        };

        updateRecipe(recipe.id, cleanedData);
        alert('แก้ไขสูตรอาหารสำเร็จ!');
        navigate(`/recipes/${recipe.id}`);
    };

    return (
        <div className="edit-recipe-page pb-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold mb-1">แก้ไขสูตรอาหาร</h2>
                    <p className="text-muted mb-0">{recipe.title}</p>
                </div>
                <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => navigate(-1)}>
                    ยกเลิก
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row g-4">
                    {/* Left Column: Media & Servings */}
                    <div className="col-lg-5">
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-body p-4">
                                <h5 className="fw-bold mb-3">
                                    <i className="fas fa-camera text-primary me-2"></i> รูปภาพอาหาร
                                </h5>

                                <div 
                                    className="border rounded-4 mb-3 d-flex align-items-center justify-content-center overflow-hidden bg-light"
                                    style={{ height: '220px', position: 'relative' }}
                                >
                                    {imagePreview ? (
                                        <img 
                                            src={imagePreview} 
                                            alt="Preview" 
                                            className="w-100 h-100 object-fit-cover"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <div className="text-center text-muted p-3">
                                            <span style={{ fontSize: '4rem' }}>{formData.emoji}</span>
                                            <p className="small mb-0 mt-2">เลือกอัปโหลดรูปภาพอาหารจริงเพื่อความน่าทาน</p>
                                        </div>
                                    )}
                                </div>

                                <div className="btn-group w-100 mb-3" role="group">
                                    <button 
                                        type="button" 
                                        className={`btn btn-sm ${imageType === 'upload' ? 'btn-primary' : 'btn-outline-secondary'}`}
                                        onClick={() => setImageType('upload')}
                                    >
                                        <i className="fas fa-upload me-1"></i> อัปโหลดไฟล์
                                    </button>
                                    <button 
                                        type="button" 
                                        className={`btn btn-sm ${imageType === 'url' ? 'btn-primary' : 'btn-outline-secondary'}`}
                                        onClick={() => setImageType('url')}
                                    >
                                        <i className="fas fa-link me-1"></i> วาง URL รูป
                                    </button>
                                    <button 
                                        type="button" 
                                        className={`btn btn-sm ${imageType === 'emoji' ? 'btn-primary' : 'btn-outline-secondary'}`}
                                        onClick={() => setImageType('emoji')}
                                    >
                                        <i className="fas fa-smile me-1"></i> เลือก Emoji
                                    </button>
                                </div>

                                {imageType === 'upload' && (
                                    <div className="mb-3">
                                        <label className="form-label small text-muted">เลือกรูปภาพจากเครื่อง (ไม่เกิน 2MB)</label>
                                        <input 
                                            type="file" 
                                            className="form-control" 
                                            accept="image/*"
                                            onChange={handleImageFileUpload}
                                        />
                                    </div>
                                )}

                                {imageType === 'url' && (
                                    <div className="mb-3">
                                        <label className="form-label small text-muted">ใส่ Web Link ของรูปภาพ</label>
                                        <input 
                                            type="url" 
                                            className="form-control" 
                                            placeholder="https://images.unsplash.com/..."
                                            value={formData.image}
                                            onChange={(e) => handleImageUrlChange(e.target.value)}
                                        />
                                    </div>
                                )}

                                {imageType === 'emoji' && (
                                    <div className="mb-3">
                                        <label className="form-label small text-muted">เลือกไอคอนอาหาร</label>
                                        <div className="d-flex flex-wrap gap-2">
                                            {foodEmojis.map(emoji => (
                                                <button
                                                    key={emoji}
                                                    type="button"
                                                    className={`btn btn-light rounded-circle fs-4 ${formData.emoji === emoji ? 'border-primary border-2' : ''}`}
                                                    style={{ width: '48px', height: '48px', padding: 0 }}
                                                    onClick={() => {
                                                        setFormData(prev => ({ ...prev, emoji, image: '' }));
                                                        setImagePreview('');
                                                    }}
                                                >
                                                    {emoji}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <hr />

                                <div className="mb-3">
                                    <label className="form-label fw-bold">สัดส่วนเริ่มต้น (จำนวนที่ทาน):</label>
                                    <div className="input-group">
                                        <input 
                                            type="number" 
                                            className="form-control" 
                                            min="1" 
                                            max="20"
                                            value={formData.servings}
                                            onChange={(e) => setFormData({...formData, servings: parseInt(e.target.value) || 1})}
                                        />
                                        <span className="input-group-text">ที่</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Category Tags */}
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4">
                                <h5 className="fw-bold mb-3">
                                    <i className="fas fa-tags text-primary me-2"></i> หมวดหมู่ & แท็ก
                                </h5>
                                <div className="d-flex flex-wrap gap-1">
                                    {categories.map(cat => {
                                        const selected = formData.tags.includes(cat);
                                        return (
                                            <button
                                                key={cat}
                                                type="button"
                                                className={`btn btn-sm rounded-pill transition-all ${
                                                    selected ? 'btn-primary' : 'btn-outline-secondary'
                                                }`}
                                                onClick={() => toggleTag(cat)}
                                            >
                                                {selected && <i className="fas fa-check me-1"></i>}
                                                {cat}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Title, Description, Ingredients & Steps */}
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-body p-4">
                                <div className="mb-3">
                                    <label className="form-label fw-bold">ชื่อสูตรอาหาร <span className="text-danger">*</span></label>
                                    <input 
                                        type="text" 
                                        className="form-control form-control-lg rounded-3" 
                                        value={formData.title}
                                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">คำอธิบายสั้นๆ <span className="text-danger">*</span></label>
                                    <textarea 
                                        className="form-control rounded-3" 
                                        rows="3"
                                        value={formData.description}
                                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                                        required
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Ingredients */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h5 className="fw-bold mb-0">
                                        <i className="fas fa-carrot text-danger me-2"></i> วัตถุดิบและสัดส่วน
                                    </h5>
                                    <button 
                                        type="button" 
                                        className="btn btn-sm btn-outline-primary rounded-pill"
                                        onClick={() => addInput('ingredients')}
                                    >
                                        <i className="fas fa-plus me-1"></i> เพิ่มวัตถุดิบ
                                    </button>
                                </div>

                                {formData.ingredients.map((ing, index) => (
                                    <div key={index} className="input-group mb-2">
                                        <span className="input-group-text bg-light text-muted small">{index + 1}</span>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={ing}
                                            onChange={(e) => handleArrayChange('ingredients', index, e.target.value)}
                                        />
                                        <button 
                                            type="button" 
                                            className="btn btn-outline-danger"
                                            onClick={() => removeInput('ingredients', index)}
                                            disabled={formData.ingredients.length <= 1}
                                        >
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Instructions */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h5 className="fw-bold mb-0">
                                        <i className="fas fa-list-ol text-primary me-2"></i> ขั้นตอนการทำ
                                    </h5>
                                    <button 
                                        type="button" 
                                        className="btn btn-sm btn-outline-primary rounded-pill"
                                        onClick={() => addInput('instructions')}
                                    >
                                        <i className="fas fa-plus me-1"></i> เพิ่มขั้นตอน
                                    </button>
                                </div>

                                {formData.instructions.map((inst, index) => (
                                    <div key={index} className="input-group mb-2">
                                        <span className="input-group-text bg-light fw-bold">ขั้นตอน {index + 1}</span>
                                        <textarea 
                                            className="form-control" 
                                            rows="2"
                                            value={inst}
                                            onChange={(e) => handleArrayChange('instructions', index, e.target.value)}
                                        ></textarea>
                                        <button 
                                            type="button" 
                                            className="btn btn-outline-danger"
                                            onClick={() => removeInput('instructions', index)}
                                            disabled={formData.instructions.length <= 1}
                                        >
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="d-flex justify-content-end gap-2">
                            <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => navigate(-1)}>
                                ยกเลิก
                            </button>
                            <button type="submit" className="btn btn-primary rounded-pill px-5 shadow fw-bold">
                                <i className="fas fa-save me-2"></i> บันทึกการแก้ไข
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}