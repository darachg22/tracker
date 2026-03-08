import React, { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

export default function Toolkit() {
    const [activeTab, setActiveTab] = useState('meditation');
    const { width, height } = useWindowSize();

    // Workout State
    const [activeWorkout, setActiveWorkout] = useState(null);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [workoutComplete, setWorkoutComplete] = useState(false);
    const [isReady, setIsReady] = useState(false);

    const meditations = [
        {
            title: "4-7-8 Breathing",
            description: "A simple technique to quickly calm your nervous system. Inhale for 4 seconds, hold for 7, exhale completely for 8.",
            duration: "3 mins",
            icon: "🌬️",
            steps: [
                { name: "Get comfortable & close eyes", duration: 15 },
                { name: "Inhale gently through nose", duration: 4 },
                { name: "Hold your breath", duration: 7 },
                { name: "Exhale through mouth", duration: 8 },
                { name: "Inhale gently through nose", duration: 4 },
                { name: "Hold your breath", duration: 7 },
                { name: "Exhale through mouth", duration: 8 },
                { name: "Inhale gently through nose", duration: 4 },
                { name: "Hold your breath", duration: 7 },
                { name: "Exhale through mouth", duration: 8 },
                { name: "Breathe normally & relax", duration: 15 },
            ]
        },
        {
            title: "Body Scan Relaxation",
            description: "Mentally scan down your body, bringing awareness to every single part and intentionally relaxing it.",
            duration: "5 mins",
            icon: "🧘",
            steps: [
                { name: "Settle into a comfortable position", duration: 20 },
                { name: "Deep breaths in and out", duration: 20 },
                { name: "Focus on your feet & toes", duration: 30 },
                { name: "Relax your legs & knees", duration: 30 },
                { name: "Soften your stomach & chest", duration: 30 },
                { name: "Drop your shoulders away from ears", duration: 30 },
                { name: "Relax your jaw and facial muscles", duration: 30 },
                { name: "Rest in full body stillness", duration: 30 }
            ]
        },
        {
            title: "5-Senses Grounding",
            description: "Feeling overwhelmed? Find 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste.",
            duration: "2 mins",
            icon: "🌿",
            steps: [
                { name: "Take a deep centering breath", duration: 10 },
                { name: "Find 5 things you can SEE", duration: 25 },
                { name: "Notice 4 things you can TOUCH", duration: 20 },
                { name: "Listen for 3 things you can HEAR", duration: 20 },
                { name: "Detect 2 things you can SMELL", duration: 15 },
                { name: "Notice 1 thing you can TASTE", duration: 10 },
                { name: "Final deep, grounding breath", duration: 10 }
            ]
        }
    ];

    const exercises = [
        {
            title: "Morning Energizer",
            description: "Wake up your body with this quick mobility routine.",
            duration: "2 mins",
            icon: "☀️",
            steps: [
                { name: "Jumping Jacks", duration: 30 },
                { name: "Arm Circles (Forward)", duration: 15 },
                { name: "Arm Circles (Backward)", duration: 15 },
                { name: "High Knees", duration: 30 },
                { name: "Torso Twists", duration: 30 }
            ]
        },
        {
            title: "Release Tension",
            description: "Stretches to undo the stiffness of sitting at a desk all day.",
            duration: "3.5 mins",
            icon: "🤸",
            steps: [
                { name: "Neck Rolls (Left to Right)", duration: 30 },
                { name: "Shoulder Shrugs", duration: 30 },
                { name: "Child's Pose", duration: 60 },
                { name: "Cat-Cow Stretch", duration: 45 },
                { name: "Seated Forward Fold", duration: 60 }
            ]
        },
        {
            title: "Quick Cardio Burst",
            description: "Get your heart rate up and shake off that sluggish feeling without any equipment.",
            duration: "3 mins",
            icon: "🏃",
            steps: [
                { name: "Run in place", duration: 60 },
                { name: "Burpees", duration: 45 },
                { name: "Mountain Climbers", duration: 30 },
                { name: "Squat Jumps", duration: 45 }
            ]
        }
    ];

    // Timer Logic
    useEffect(() => {
        let interval = null;
        if (activeWorkout && !isPaused && !workoutComplete && isReady) {
            interval = setInterval(() => {
                setTimeLeft((time) => {
                    if (time <= 1) {
                        // Move to next step or finish
                        const nextStepIndex = currentStepIndex + 1;
                        if (nextStepIndex < activeWorkout.steps.length) {
                            setCurrentStepIndex(nextStepIndex);
                            return activeWorkout.steps[nextStepIndex].duration;
                        } else {
                            setWorkoutComplete(true);
                            clearInterval(interval);
                            return 0;
                        }
                    }
                    return time - 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [activeWorkout, isPaused, workoutComplete, currentStepIndex, isReady]);

    const startWorkout = (workout) => {
        setActiveWorkout(workout);
        setCurrentStepIndex(0);
        setTimeLeft(workout.steps[0].duration);
        setIsPaused(false);
        setWorkoutComplete(false);
        setIsReady(false);
    };

    const quitWorkout = () => {
        setActiveWorkout(null);
        setWorkoutComplete(false);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Render Active Workout View
    if (activeWorkout) {
        const currentStep = activeWorkout.steps[currentStepIndex];
        const progressPercent = workoutComplete ? 100 : (currentStepIndex / activeWorkout.steps.length) * 100;

        return (
            <div className="dashboard-container" style={{ paddingBottom: '2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                {workoutComplete && <Confetti width={width} height={height} recycle={false} numberOfPieces={500} />}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <button onClick={quitWorkout} style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', padding: '0.5rem 1rem', borderRadius: '20px', cursor: 'pointer' }}>
                        Leave Workout
                    </button>
                    <div style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{activeWorkout.title} {activeWorkout.icon}</div>
                </div>

                {/* Progress Bar */}
                <div style={{ width: '100%', height: '8px', background: 'var(--bg-card)', borderRadius: '4px', marginBottom: '3rem', overflow: 'hidden' }}>
                    <div style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--accent-blue)', transition: 'width 0.3s ease' }}></div>
                </div>

                {workoutComplete ? (
                    <div style={{ animation: 'fadeIn 0.5s ease-out', padding: '4rem 0' }}>
                        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🎉</div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Workout Complete!</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2rem' }}>Amazing job. You moved your body and energized your mind today.</p>
                        <button onClick={quitWorkout} style={{ background: 'var(--accent-blue)', color: '#1E2235', border: 'none', padding: '1rem 2rem', fontSize: '1.2rem', fontWeight: 'bold', borderRadius: '30px', cursor: 'pointer' }}>
                            Finish & Return
                        </button>
                    </div>
                ) : !isReady ? (
                    <div style={{ animation: 'fadeIn 0.3s ease-out', padding: '4rem 0' }}>
                        <h2 style={{ fontSize: '3rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Ready?</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '3rem' }}>Get into position for: <strong>{activeWorkout.steps[0].name}</strong></p>
                        <button
                            onClick={() => setIsReady(true)}
                            style={{
                                background: 'var(--accent-blue)',
                                color: '#1E2235',
                                border: 'none',
                                padding: '1.5rem 4rem',
                                fontSize: '1.5rem',
                                fontWeight: 'bold',
                                borderRadius: '40px',
                                cursor: 'pointer',
                                boxShadow: '0 4px 15px rgba(73, 182, 165, 0.4)'
                            }}>
                            Let's Go!
                        </button>
                    </div>
                ) : (
                    <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                        <h3 style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>
                            Step {currentStepIndex + 1} of {activeWorkout.steps.length}
                        </h3>

                        <h2 style={{ fontSize: '3.5rem', color: 'var(--text-primary)', marginBottom: '3rem' }}>
                            {currentStep.name}
                        </h2>

                        {/* Giant Timer */}
                        <div style={{
                            fontSize: '6rem',
                            fontWeight: 'bold',
                            color: timeLeft <= 5 ? '#F28C8C' : 'var(--accent-blue)',
                            fontVariantNumeric: 'tabular-nums',
                            marginBottom: '3rem',
                            transition: 'color 0.3s ease'
                        }}>
                            {formatTime(timeLeft)}
                        </div>

                        {/* Controls */}
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                            <button
                                onClick={() => setIsPaused(!isPaused)}
                                style={{
                                    background: isPaused ? 'var(--accent-blue)' : 'var(--bg-card)',
                                    color: isPaused ? '#1E2235' : 'var(--text-primary)',
                                    border: isPaused ? 'none' : '2px solid var(--border-color)',
                                    pointer: 'cursor',
                                    padding: '1rem 2.5rem',
                                    fontSize: '1.2rem',
                                    fontWeight: 'bold',
                                    borderRadius: '30px',
                                    cursor: 'pointer'
                                }}>
                                {isPaused ? '▶️ Resume' : '⏸️ Pause'}
                            </button>

                            <button
                                onClick={() => {
                                    const nextStepIndex = currentStepIndex + 1;
                                    if (nextStepIndex < activeWorkout.steps.length) {
                                        setCurrentStepIndex(nextStepIndex);
                                        setTimeLeft(activeWorkout.steps[nextStepIndex].duration);
                                    } else {
                                        setWorkoutComplete(true);
                                    }
                                }}
                                style={{
                                    background: 'var(--bg-card)',
                                    color: 'var(--text-primary)',
                                    border: '2px solid var(--border-color)',
                                    padding: '1rem 2.5rem',
                                    fontSize: '1.2rem',
                                    fontWeight: 'bold',
                                    borderRadius: '30px',
                                    cursor: 'pointer'
                                }}>
                                Skip ⏭️
                            </button>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="dashboard-container" style={{ paddingBottom: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Wellness Toolkit 🧰</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Practical guides to help you center your mind and move your body.</p>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', background: 'var(--bg-card)', padding: '0.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
                <button
                    onClick={() => setActiveTab('meditation')}
                    style={{
                        flex: 1,
                        padding: '1rem',
                        borderRadius: '0.75rem',
                        border: 'none',
                        background: activeTab === 'meditation' ? 'var(--accent-purple)' : 'transparent',
                        color: activeTab === 'meditation' ? '#1E2235' : 'var(--text-primary)',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                    }}
                >
                    Meditation 🧘‍♀️
                </button>
                <button
                    onClick={() => setActiveTab('exercise')}
                    style={{
                        flex: 1,
                        padding: '1rem',
                        borderRadius: '0.75rem',
                        border: 'none',
                        background: activeTab === 'exercise' ? 'var(--accent-blue)' : 'transparent',
                        color: activeTab === 'exercise' ? '#1E2235' : 'var(--text-primary)',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                    }}
                >
                    Exercise 💪
                </button>
            </div>

            {/* Content Area */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {activeTab === 'meditation' && meditations.map((item, idx) => (
                    <div key={idx} style={{
                        background: 'var(--bg-card)',
                        borderRadius: '1rem',
                        padding: '1.5rem',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                        transition: 'transform 0.2s',
                        cursor: 'pointer'
                    }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontSize: '2.5rem', background: 'rgba(198, 183, 245, 0.2)', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                                {item.icon}
                            </div>
                            <span style={{ fontSize: '0.9rem', color: 'var(--accent-purple)', fontWeight: 'bold', background: 'rgba(198, 183, 245, 0.1)', padding: '0.4rem 0.8rem', borderRadius: '2rem' }}>
                                ⏱️ {item.duration}
                            </span>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginTop: '0.5rem' }}>{item.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', flexGrow: 1 }}>{item.description}</p>

                        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px dashed var(--border-color)' }}>
                            <h4 style={{ color: 'var(--accent-purple)', marginBottom: '0.5rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>The Steps:</h4>
                            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.5rem', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>
                                {item.steps.map((step, sIdx) => (
                                    <li key={sIdx} style={{ marginBottom: '0.25rem' }}>{step.name} ({step.duration}s)</li>
                                ))}
                            </ul>
                        </div>

                        <button
                            onClick={() => startWorkout(item)}
                            style={{ background: 'var(--accent-purple)', color: '#1E2235', border: 'none', padding: '0.75rem', borderRadius: '0.75rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '1rem', width: '100%' }}>
                            Play Meditation ▶️
                        </button>
                    </div>
                ))}

                {activeTab === 'exercise' && exercises.map((item, idx) => (
                    <div key={idx} style={{
                        background: 'var(--bg-card)',
                        borderRadius: '1rem',
                        padding: '1.5rem',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                        transition: 'transform 0.2s',
                        cursor: 'default'
                    }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontSize: '2.5rem', background: 'rgba(73, 182, 165, 0.2)', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                                {item.icon}
                            </div>
                            <span style={{ fontSize: '0.9rem', color: 'var(--accent-blue)', fontWeight: 'bold', background: 'rgba(73, 182, 165, 0.1)', padding: '0.4rem 0.8rem', borderRadius: '2rem' }}>
                                ⏱️ {item.duration}
                            </span>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginTop: '0.5rem' }}>{item.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', flexGrow: 1 }}>{item.description}</p>

                        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px dashed var(--border-color)' }}>
                            <h4 style={{ color: 'var(--accent-blue)', marginBottom: '0.5rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>The Routine:</h4>
                            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.5rem', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>
                                {item.steps.map((step, sIdx) => (
                                    <li key={sIdx} style={{ marginBottom: '0.25rem' }}>{step.name} ({step.duration}s)</li>
                                ))}
                            </ul>
                        </div>

                        <button
                            onClick={() => startWorkout(item)}
                            style={{ background: 'var(--accent-blue)', color: '#1E2235', border: 'none', padding: '0.75rem', borderRadius: '0.75rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '1rem', width: '100%' }}>
                            Play Routine ▶️
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
