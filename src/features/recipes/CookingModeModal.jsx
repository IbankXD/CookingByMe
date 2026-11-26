import React, { useState, useEffect, useRef } from 'react';

export default function CookingModeModal({ recipe, onClose }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [preppedIngredients, setPreppedIngredients] = useState({});
    const [activeTab, setActiveTab] = useState('prep'); // 'prep' | 'cooking'

    // Timer state
    const [timerSeconds, setTimerSeconds] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const [initialTimerDuration, setInitialTimerDuration] = useState(0);
    const timerIntervalRef = useRef(null);

    const totalSteps = recipe.instructions.length;

    const toggleIngredientPrep = (index) => {
        setPreppedIngredients(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    // Keyboard navigation (Escape to close, Left/Right for steps)
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            } else if (activeTab === 'cooking') {
                if (e.key === 'ArrowRight' && currentStep < totalSteps - 1) {
                    setCurrentStep(prev => prev + 1);
                } else if (e.key === 'ArrowLeft' && currentStep > 0) {
                    setCurrentStep(prev => prev - 1);
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeTab, currentStep, totalSteps, onClose]);

    // Play chime sound using Web Audio API (cross-browser, no external audio file required)
    const playTimerAlert = () => {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const now = audioCtx.currentTime;
            
            // Beep 1
            const osc1 = audioCtx.createOscillator();
            const gain1 = audioCtx.createGain();
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(587.33, now); // D5
            gain1.gain.setValueAtTime(0.3, now);
            gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
            osc1.connect(gain1);
            gain1.connect(audioCtx.destination);
            osc1.start(now);
            osc1.stop(now + 0.5);

            // Beep 2
            const osc2 = audioCtx.createOscillator();
            const gain2 = audioCtx.createGain();
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(880, now + 0.2); // A5
            gain2.gain.setValueAtTime(0.4, now + 0.2);
            gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
            osc2.connect(gain2);
            gain2.connect(audioCtx.destination);
            osc2.start(now + 0.2);
            osc2.stop(now + 0.8);
        } catch (e) {
            console.error('Audio playback error', e);
        }
    };

    useEffect(() => {
        if (isTimerRunning && timerSeconds > 0) {
            timerIntervalRef.current = setInterval(() => {
                setTimerSeconds(prev => {
                    if (prev <= 1) {
                        clearInterval(timerIntervalRef.current);
                        setIsTimerRunning(false);
                        playTimerAlert();
                        alert('⏰ นาฬิกาจับเวลาในครัว: ครบกำหนดเวลาแล้วครับ!');
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            clearInterval(timerIntervalRef.current);
        }

        return () => clearInterval(timerIntervalRef.current);
    }, [isTimerRunning, timerSeconds]);

    const startPresetTimer = (seconds) => {
        setInitialTimerDuration(seconds);
        setTimerSeconds(seconds);
        setIsTimerRunning(true);
    };

    const toggleTimer = () => {
        if (timerSeconds === 0) return;
        setIsTimerRunning(prev => !prev);
    };

    const resetTimer = () => {
        setIsTimerRunning(false);
        setTimerSeconds(initialTimerDuration);
    };

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const preppedCount = Object.values(preppedIngredients).filter(Boolean).length;

    return (
        <div className="cooking-mode-overlay d-flex flex-column">
            {/* Top Bar */}
            <div className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom border-secondary border-opacity-30" style={{ background: '#0F172A' }}>
                <div className="d-flex align-items-center gap-3">
                    <span style={{ fontSize: '2rem' }}>👨‍🍳</span>
                    <div>
                        <div className="d-flex align-items-center gap-2">
                            <h4 className="mb-0 fw-bold text-white">{recipe.title}</h4>
                            <span className="badge rounded-pill" style={{ background: '#EA580C', color: '#FFFFFF', fontSize: '0.7rem' }}>
                                CHEF FOCUS MODE
                            </span>
                        </div>
                        <small className="text-secondary">ใช้ปุ่มลูกศร ◀ ▶ เพื่อเลื่อนขั้นตอน หรือกด ESC เพื่อออก</small>
                    </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                    <div className="btn-group p-1 rounded-pill" style={{ background: '#1E293B' }}>
                        <button 
                            className={`btn btn-sm rounded-pill px-3.5 ${activeTab === 'prep' ? 'btn-primary' : 'text-secondary border-0'}`}
                            onClick={() => setActiveTab('prep')}
                        >
                            <i className="fas fa-tasks me-1.5"></i> เตรียมของ ({preppedCount}/{recipe.ingredients.length})
                        </button>
                        <button 
                            className={`btn btn-sm rounded-pill px-3.5 ${activeTab === 'cooking' ? 'btn-primary' : 'text-secondary border-0'}`}
                            onClick={() => setActiveTab('cooking')}
                        >
                            <i className="fas fa-fire me-1.5"></i> ปรุง ({currentStep + 1}/{totalSteps})
                        </button>
                    </div>

                    <button 
                        className="btn btn-outline-secondary btn-sm rounded-circle ms-2" 
                        onClick={onClose} 
                        title="ออกจากโหมดทำอาหาร (ESC)"
                        style={{ width: '38px', height: '38px' }}
                    >
                        <i className="fas fa-times text-light"></i>
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="container py-4 flex-grow-1 d-flex flex-column justify-content-center" style={{ maxWidth: '880px' }}>
                
                {/* TAB 1: PREPARATION CHECKLIST */}
                {activeTab === 'prep' && (
                    <div className="cooking-card p-4 p-md-5">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <h3 className="fw-bold mb-1 text-white d-flex align-items-center gap-2">
                                    <i className="fas fa-clipboard-check text-warning"></i> 
                                    <span>เตรียมวัตถุดิบให้พร้อม</span>
                                </h3>
                                <p className="text-secondary small mb-0">คลิกที่รายการเมื่อคุณหยิบหรือหั่นวัตถุดิบเสร็จแล้ว</p>
                            </div>
                            <span className="badge rounded-pill bg-secondary bg-opacity-25 text-warning px-3 py-1.5 fs-6">
                                พร้อมแล้ว {preppedCount} จาก {recipe.ingredients.length}
                            </span>
                        </div>

                        <div className="list-group list-group-flush mb-4">
                            {recipe.ingredients.map((ing, idx) => {
                                const isDone = !!preppedIngredients[idx];
                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => toggleIngredientPrep(idx)}
                                        className={`list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 px-3.5 rounded-3 mb-2 transition-all border ${
                                            isDone 
                                                ? 'bg-success bg-opacity-15 text-white-50 text-decoration-line-through border-success border-opacity-30' 
                                                : 'bg-dark bg-opacity-40 text-light border-secondary border-opacity-30 hover-border-warning'
                                        }`}
                                    >
                                        <div className="fs-5">
                                            {isDone ? (
                                                <i className="fas fa-circle-check text-success"></i>
                                            ) : (
                                                <i className="far fa-circle text-secondary"></i>
                                            )}
                                        </div>
                                        <span className="fs-5" style={{ letterSpacing: '0.01em' }}>{ing}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="text-center pt-2">
                            <button 
                                className="btn btn-cooking-mode btn-lg px-5 shadow-lg"
                                onClick={() => setActiveTab('cooking')}
                            >
                                วัตถุดิบพร้อมแล้ว เริ่มลงมือปรุง! <i className="fas fa-arrow-right ms-2"></i>
                            </button>
                        </div>
                    </div>
                )}

                {/* TAB 2: STEP-BY-STEP COOKING */}
                {activeTab === 'cooking' && (
                    <div>
                        {/* Progress Bar */}
                        <div className="mb-4">
                            <div className="d-flex justify-content-between text-secondary mb-2 small fw-bold">
                                <span>ขั้นตอนที่ {currentStep + 1} จาก {totalSteps}</span>
                                <span className="text-warning">{Math.round(((currentStep + 1) / totalSteps) * 100)}% เสร็จสิ้น</span>
                            </div>
                            <div className="progress" style={{ height: '8px', backgroundColor: '#1E293B', borderRadius: '9999px' }}>
                                <div 
                                    className="progress-bar" 
                                    style={{ 
                                        width: `${((currentStep + 1) / totalSteps) * 100}%`,
                                        background: 'linear-gradient(90deg, #EA580C, #F59E0B)'
                                    }}
                                ></div>
                            </div>
                        </div>

                        {/* Step Card */}
                        <div className="cooking-card p-4 p-md-5 mb-4 text-center position-relative">
                            <span 
                                className="badge text-dark fs-6 rounded-pill mx-auto mb-4 px-3.5 py-1.5 fw-bold"
                                style={{ background: '#F59E0B' }}
                            >
                                STEP {currentStep + 1}
                            </span>

                            <h2 className="display-6 fw-bold mb-5 text-white" style={{ minHeight: '130px', lineHeight: 1.5 }}>
                                {recipe.instructions[currentStep]}
                            </h2>

                            {/* Navigation Buttons */}
                            <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
                                <button 
                                    className="btn btn-outline-light rounded-pill px-4 py-2.5"
                                    disabled={currentStep === 0}
                                    onClick={() => setCurrentStep(prev => prev - 1)}
                                >
                                    <i className="fas fa-chevron-left me-2"></i> ย้อนกลับ
                                </button>

                                {currentStep < totalSteps - 1 ? (
                                    <button 
                                        className="btn btn-cooking-mode btn-lg px-5 fw-bold"
                                        onClick={() => setCurrentStep(prev => prev + 1)}
                                    >
                                        ขั้นตอนถัดไป <i className="fas fa-chevron-right ms-2"></i>
                                    </button>
                                ) : (
                                    <button 
                                        className="btn btn-success btn-lg rounded-pill px-5 fw-bold shadow-lg"
                                        onClick={() => {
                                            alert('🎉 ยินดีด้วยครับ! คุณปรุงอาหารเมนูนี้เสร็จเรียบร้อยแล้ว น่าทานมากๆ');
                                            onClose();
                                        }}
                                    >
                                        <i className="fas fa-circle-check me-2"></i> ปรุงอาหารเสร็จสิ้น!
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Interactive Digital Kitchen Timer */}
                        <div className="cooking-card p-3 p-md-4 text-center">
                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                <div className="d-flex align-items-center gap-2.5">
                                    <div className="p-2 rounded-circle" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' }}>
                                        <i className="fas fa-stopwatch fs-4"></i>
                                    </div>
                                    <div className="text-start">
                                        <span className="small text-secondary d-block">นาฬิกาจับเวลาในครัว</span>
                                        <span className="timer-display fs-2 fw-extrabold text-warning">
                                            {formatTime(timerSeconds)}
                                        </span>
                                    </div>
                                </div>

                                <div className="d-flex gap-2 align-items-center flex-wrap">
                                    {timerSeconds > 0 && (
                                        <>
                                            <button 
                                                className={`btn btn-sm rounded-pill px-3.5 py-1.5 fw-bold ${isTimerRunning ? 'btn-warning text-dark' : 'btn-success'}`}
                                                onClick={toggleTimer}
                                            >
                                                {isTimerRunning ? (
                                                    <><i className="fas fa-pause me-1"></i> พักเวลา</>
                                                ) : (
                                                    <><i className="fas fa-play me-1"></i> เริ่มต่อ</>
                                                )}
                                            </button>
                                            <button className="btn btn-sm btn-outline-secondary rounded-circle text-light" onClick={resetTimer} title="รีเซ็ต">
                                                <i className="fas fa-rotate-left"></i>
                                            </button>
                                        </>
                                    )}

                                    <div className="btn-group btn-group-sm rounded-pill overflow-hidden border border-secondary">
                                        <button className="btn btn-dark text-light px-2.5" onClick={() => startPresetTimer(60)}>1 นาที</button>
                                        <button className="btn btn-dark text-light px-2.5" onClick={() => startPresetTimer(180)}>3 นาที</button>
                                        <button className="btn btn-dark text-light px-2.5" onClick={() => startPresetTimer(300)}>5 นาที</button>
                                        <button className="btn btn-dark text-light px-2.5" onClick={() => startPresetTimer(600)}>10 นาที</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
