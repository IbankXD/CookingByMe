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
                        alert('⏰ นาฬิกาจับเวลา: ครบกำหนดเวลาแล้วครับ!');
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
        <div 
            className="cooking-mode-overlay position-fixed top-0 start-0 w-100 h-100 d-flex flex-column"
            style={{ 
                zIndex: 9999, 
                backgroundColor: '#1a1e29', 
                color: '#f8fafc',
                overflowY: 'auto' 
            }}
        >
            {/* Top Bar */}
            <div className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom border-secondary">
                <div className="d-flex align-items-center gap-3">
                    <span style={{ fontSize: '2rem' }}>👨‍🍳</span>
                    <div>
                        <h4 className="mb-0 fw-bold">{recipe.title}</h4>
                        <span className="badge bg-danger rounded-pill">Cooking Mode (โหมดเข้าครัว)</span>
                    </div>
                </div>
                <div className="d-flex gap-2">
                    <button 
                        className={`btn btn-sm rounded-pill px-3 ${activeTab === 'prep' ? 'btn-light fw-bold' : 'btn-outline-secondary text-light'}`}
                        onClick={() => setActiveTab('prep')}
                    >
                        <i className="fas fa-tasks me-1"></i> เตรียมวัตถุดิบ ({preppedCount}/{recipe.ingredients.length})
                    </button>
                    <button 
                        className={`btn btn-sm rounded-pill px-3 ${activeTab === 'cooking' ? 'btn-light fw-bold' : 'btn-outline-secondary text-light'}`}
                        onClick={() => setActiveTab('cooking')}
                    >
                        <i className="fas fa-fire me-1"></i> ขั้นตอนทำ ({currentStep + 1}/{totalSteps})
                    </button>
                    <button className="btn btn-outline-danger btn-sm rounded-circle ms-2" onClick={onClose} title="ออกจากโหมดทำอาหาร">
                        <i className="fas fa-times"></i>
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="container py-4 flex-grow-1 d-flex flex-column justify-content-center" style={{ maxWidth: '850px' }}>
                
                {/* TAB 1: PREPARATION CHECKLIST */}
                {activeTab === 'prep' && (
                    <div className="bg-dark bg-opacity-50 p-4 rounded-4 border border-secondary shadow-lg">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h4 className="fw-bold mb-0">
                                <i className="fas fa-clipboard-check text-warning me-2"></i> 
                                ตรวจสอบและเตรียมวัตถุดิบ
                            </h4>
                            <span className="text-secondary small">คลิกเพื่อติ๊กเลือกเมื่อเตรียมเสร็จ</span>
                        </div>
                        <div className="list-group list-group-flush mb-4">
                            {recipe.ingredients.map((ing, idx) => {
                                const isDone = !!preppedIngredients[idx];
                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => toggleIngredientPrep(idx)}
                                        className={`list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 px-3 rounded-3 mb-2 transition-all ${
                                            isDone ? 'bg-success bg-opacity-25 text-light text-decoration-line-through border-success' : 'bg-secondary bg-opacity-20 text-light border-secondary'
                                        }`}
                                    >
                                        <div className="fs-5">
                                            {isDone ? (
                                                <i className="fas fa-check-circle text-success"></i>
                                            ) : (
                                                <i className="far fa-circle text-muted"></i>
                                            )}
                                        </div>
                                        <span className="fs-5">{ing}</span>
                                    </button>
                                );
                            })}
                        </div>
                        <div className="text-center">
                            <button 
                                className="btn btn-primary btn-lg rounded-pill px-5 shadow"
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
                            <div className="d-flex justify-content-between text-secondary mb-2">
                                <span>ขั้นตอนที่ {currentStep + 1} จาก {totalSteps}</span>
                                <span>{Math.round(((currentStep + 1) / totalSteps) * 100)}% เสร็จสิ้น</span>
                            </div>
                            <div className="progress" style={{ height: '8px', backgroundColor: '#334155' }}>
                                <div 
                                    className="progress-bar bg-warning" 
                                    style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Step Card */}
                        <div className="card bg-dark bg-opacity-50 border border-secondary shadow-lg rounded-4 p-4 p-md-5 mb-4 text-center">
                            <span className="badge bg-warning text-dark fs-6 rounded-pill mx-auto mb-3 px-3 py-1">
                                STEP {currentStep + 1}
                            </span>
                            <h2 className="display-6 fw-bold mb-4 line-height-base" style={{ minHeight: '120px' }}>
                                {recipe.instructions[currentStep]}
                            </h2>

                            {/* Step Navigation Buttons */}
                            <div className="d-flex justify-content-between align-items-center mt-3">
                                <button 
                                    className="btn btn-outline-light rounded-pill px-4"
                                    disabled={currentStep === 0}
                                    onClick={() => setCurrentStep(prev => prev - 1)}
                                >
                                    <i className="fas fa-chevron-left me-2"></i> ขั้นก่อนหน้า
                                </button>

                                {currentStep < totalSteps - 1 ? (
                                    <button 
                                        className="btn btn-warning btn-lg rounded-pill px-5 fw-bold"
                                        onClick={() => setCurrentStep(prev => prev + 1)}
                                    >
                                        ขั้นถัดไป <i className="fas fa-chevron-right ms-2"></i>
                                    </button>
                                ) : (
                                    <button 
                                        className="btn btn-success btn-lg rounded-pill px-5 fw-bold shadow"
                                        onClick={() => {
                                            alert('🎉 ยินดีด้วยครับ! คุณปรุงอาหารเมนูนี้เสร็จเรียบร้อยแล้ว');
                                            onClose();
                                        }}
                                    >
                                        <i className="fas fa-check-circle me-2"></i> ปรุงอาหารเสร็จแล้ว!
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Interactive Kitchen Timer Widget */}
                        <div className="card bg-secondary bg-opacity-20 border border-secondary rounded-4 p-3 text-center shadow-sm">
                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                <div className="d-flex align-items-center gap-2">
                                    <i className="fas fa-stopwatch text-warning fs-4"></i>
                                    <span className="fw-bold">นาฬิกาจับเวลาในครัว:</span>
                                    <span className="font-monospace fs-3 fw-bold text-warning mx-2">
                                        {formatTime(timerSeconds)}
                                    </span>
                                </div>
                                <div className="d-flex gap-2 align-items-center">
                                    {timerSeconds > 0 && (
                                        <>
                                            <button 
                                                className={`btn btn-sm rounded-pill px-3 ${isTimerRunning ? 'btn-warning' : 'btn-success'}`}
                                                onClick={toggleTimer}
                                            >
                                                {isTimerRunning ? <><i className="fas fa-pause me-1"></i> หยุดชั่วคราว</> : <><i className="fas fa-play me-1"></i> จับเวลาต่อ</>}
                                            </button>
                                            <button className="btn btn-sm btn-outline-light rounded-pill" onClick={resetTimer}>
                                                <i className="fas fa-undo"></i>
                                            </button>
                                        </>
                                    )}
                                    <div className="btn-group btn-group-sm">
                                        <button className="btn btn-outline-secondary text-light" onClick={() => startPresetTimer(60)}>1 นาที</button>
                                        <button className="btn btn-outline-secondary text-light" onClick={() => startPresetTimer(180)}>3 นาที</button>
                                        <button className="btn btn-outline-secondary text-light" onClick={() => startPresetTimer(300)}>5 นาที</button>
                                        <button className="btn btn-outline-secondary text-light" onClick={() => startPresetTimer(600)}>10 นาที</button>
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
