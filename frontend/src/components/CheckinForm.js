import React, { useState } from 'react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';
import vibeAmazing from '../assets/vibe_amazing.png';
import vibeGood from '../assets/vibe_good.png';
import vibeOkay from '../assets/vibe_okay.png';
import vibeLow from '../assets/vibe_low.png';
import vibeStruggling from '../assets/vibe_struggling.png';

export default function CheckinForm({ userId, sex, onComplete }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    mood: '', sleep: 8, stress: '', exercise: '', excluded: '', talk: '', water: 0, period: 0, steps: 0
  });
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleMoodSelect = (moodItem) => {
    setForm({ ...form, mood: moodItem });
    setStep(2); // Auto advance on mood select
  };

  const canProceed = () => {
    switch (step) {
      case 1: return form.mood !== '';
      case 2: return true; // Sleep has a default value (8)
      case 3: return form.stress !== '';
      case 4: return true; // Water has a default value (0)
      case 5: return form.exercise !== '' && form.excluded !== '' && form.talk !== '';
      case 6: return form.period !== ''; // 1 or 0 is fine, just not empty string
      default: return true;
    }
  };

  const handleNext = () => {
    if (canProceed()) setStep(step + 1);
  };
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://192.168.1.18:5000/api/checkin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, user_id: userId })
    });
    const data = await res.json();
    if (data.status === 'success') {
      setShowConfetti(true);
      setTimeout(() => {
        setShowConfetti(false);
        onComplete();
      }, 4000);
    } else {
      alert(data.message);
    }
  };

  const maxStep = sex === 'Female' ? 6 : 5;

  return (
    <form onSubmit={handleSubmit} className="multi-step-form">
      {showConfetti && <Confetti width={width} height={height} recycle={false} numberOfPieces={500} />}

      <div className="step-indicator">Step {step} of {maxStep}</div>

      {step === 1 && (
        <div className="step-content">
          <label style={{ fontSize: '1.25rem', textAlign: 'center', marginBottom: '1.5rem' }}>Whats your vibe today?</label>
          <div className="vibe-cards-container">
            <button type="button" className={`vibe-btn ${form.mood === 'amazing' ? 'selected' : ''}`} onClick={() => handleMoodSelect('amazing')}>
              <img src={vibeAmazing} alt="Amazing" className="vibe-icon" />
            </button>
            <button type="button" className={`vibe-btn ${form.mood === 'good' ? 'selected' : ''}`} onClick={() => handleMoodSelect('good')}>
              <img src={vibeGood} alt="Good" className="vibe-icon" />
            </button>
            <button type="button" className={`vibe-btn ${form.mood === 'okay' ? 'selected' : ''}`} onClick={() => handleMoodSelect('okay')}>
              <img src={vibeOkay} alt="Okay" className="vibe-icon" />
            </button>
            <button type="button" className={`vibe-btn ${form.mood === 'low' ? 'selected' : ''}`} onClick={() => handleMoodSelect('low')}>
              <img src={vibeLow} alt="Low" className="vibe-icon" />
            </button>
            <button type="button" className={`vibe-btn ${form.mood === 'struggling' ? 'selected' : ''}`} onClick={() => handleMoodSelect('struggling')}>
              <img src={vibeStruggling} alt="Struggling" className="vibe-icon" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="step-content">
          <label style={{ textAlign: 'center' }}>How many hours did you sleep last night?</label>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Goal: 8-10 hours</p>
          <div style={{ fontSize: '5rem', textAlign: 'center', margin: '1rem 0', animation: 'fadeIn 0.3s ease-in' }}>
            {form.sleep >= 8 ? '😴' : form.sleep >= 6 ? '🥱' : '🧟'}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', marginTop: '1rem' }}>
            <button
              type="button"
              className="water-btn minus"
              onClick={() => setForm({ ...form, sleep: Math.max(0, Number(form.sleep) - 0.5) })}>
              - 0.5h
            </button>
            <div className="water-display">
              {form.sleep} hrs
            </div>
            <button
              type="button"
              className="water-btn plus"
              onClick={() => setForm({ ...form, sleep: Math.min(24, Number(form.sleep) + 0.5) })}>
              + 0.5h
            </button>
          </div>
          {form.sleep < 8 && (
            <div style={{ marginTop: '2rem', padding: '1rem', background: '#FFF4E5', borderLeft: '4px solid #FFD96A', borderRadius: '8px', color: '#5C4A3D', fontSize: '0.9rem' }}>
              <strong>Tip:</strong> Having trouble sleeping? Try avoiding screens an hour before bed and keeping your room cool. Teens need 8-10 hours of sleep for healthy brain development.
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="step-content">
          <label style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.25rem' }}>Stress Thermometer</label>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>How hot is your stress running today?</p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', height: '300px' }}>
            {/* Thermometer Graphic */}
            <div style={{
              width: '40px',
              height: '100%',
              background: 'var(--bg-primary)',
              borderRadius: '20px',
              border: '2px solid var(--border-color)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: '100%',
                height: `${(form.stress || 1) * 10}%`,
                background: `linear-gradient(to top, #7ED9B4, #FFD96A, #F28C8C)`,
                borderRadius: '16px',
                transition: 'height 0.3s ease'
              }}></div>
            </div>

            {/* Slider Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', padding: '10px 0' }}>
              <button type="button" onClick={() => setForm({ ...form, stress: Math.min(10, Number(form.stress || 5) + 1) })} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', width: '50px', height: '50px', borderRadius: '50%', fontSize: '1.5rem', cursor: 'pointer' }}>+</button>
              <div style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 'bold', color: form.stress >= 8 ? '#F28C8C' : form.stress >= 5 ? '#FFD96A' : '#7ED9B4' }}>
                {form.stress || '?'}
              </div>
              <button type="button" onClick={() => setForm({ ...form, stress: Math.max(1, Number(form.stress || 5) - 1) })} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', width: '50px', height: '50px', borderRadius: '50%', fontSize: '1.5rem', cursor: 'pointer' }}>-</button>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="step-content">
          <label style={{ textAlign: 'center' }}>How much water have you drank today?</label>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Goal: 2000ml (Approx 8 glasses)</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', marginTop: '1rem' }}>
            <button
              type="button"
              className="water-btn minus"
              onClick={() => setForm({ ...form, water: Math.max(0, form.water - 250) })}>
              - 250ml
            </button>
            <div className="water-display">
              {form.water} ml
            </div>
            <button
              type="button"
              className="water-btn plus"
              onClick={() => setForm({ ...form, water: form.water + 250 })}>
              + 250ml
            </button>
          </div>
          {form.water < 2000 && (
            <div style={{ marginTop: '2rem', padding: '1rem', background: '#E6F0FA', borderLeft: '4px solid #6BA4E9', borderRadius: '8px', color: '#5C4A3D', fontSize: '0.9rem' }}>
              <strong>Tip:</strong> Keep sipping! Staying hydrated helps prevent headaches, boosts your mood, and clears up your skin.
            </div>
          )}
        </div>
      )}

      {step === 5 && (
        <div className="step-content">
          <label>How many steps did you track today?</label>
          <input type="number" name="steps" value={form.steps} onChange={handleChange} min="0" max="50000" style={{ marginBottom: '0.5rem' }} />
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>Goal: 8,000 - 10,000 steps</p>

          <label>Did you exercise today?</label>
          <select name="exercise" value={form.exercise} onChange={handleChange} required>
            <option value="">Select...</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
          </select>
          <label>Did you feel excluded today?</label>
          <select name="excluded" value={form.excluded} onChange={handleChange} required>
            <option value="">Select...</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
          </select>
          <label>Do you need to talk to someone?</label>
          <select name="talk" value={form.talk} onChange={handleChange} required>
            <option value="">Select...</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
          </select>

          {form.exercise === '0' && (
            <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#E5F4ED', borderLeft: '4px solid #7ED9B4', borderRadius: '8px', color: '#5C4A3D', fontSize: '0.9rem' }}>
              <strong>Tip:</strong> You don't need a gym! Even a 15-minute walk, stretching while watching TV, or dancing to your favorite song counts as exercise.
            </div>
          )}
        </div>
      )}

      {step === 6 && sex === 'Female' && (
        <div className="step-content">
          <label style={{ fontSize: '1.25rem', textAlign: 'center', marginBottom: '1.5rem' }}>Personalized Health Tracking</label>
          <label>Are you currently on your period?</label>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button
              type="button"
              className={`mood-card ${form.period === 1 ? 'selected' : ''}`}
              onClick={() => setForm({ ...form, period: 1 })}
              style={{ flex: 1, padding: '1.5rem', border: form.period === 1 ? '2px solid #F28C8C' : '1px solid var(--border-color)' }}>
              <span className="emoji">🩸</span>
              <span className="label">Yes</span>
            </button>
            <button
              type="button"
              className={`mood-card ${form.period === 0 ? 'selected' : ''}`}
              onClick={() => setForm({ ...form, period: 0 })}
              style={{ flex: 1, padding: '1.5rem', border: form.period === 0 ? '2px solid var(--accent-blue)' : '1px solid var(--border-color)' }}>
              <span className="emoji">✨</span>
              <span className="label">No</span>
            </button>
          </div>
        </div>
      )}

      <div className="form-navigation">
        {step > 1 && (
          <button type="button" className="btn-back" disabled={showConfetti} onClick={handleBack}>Back</button>
        )}

        {step > 1 && step < maxStep && (
          <button type="button" className="btn-next" onClick={handleNext} disabled={!canProceed()} style={{ opacity: canProceed() ? 1 : 0.5, cursor: canProceed() ? 'pointer' : 'not-allowed' }}>
            Next
          </button>
        )}

        {step === maxStep && (
          <button type="submit" className="btn-submit" disabled={showConfetti}>
            {showConfetti ? 'Awesome! 🎉' : 'Complete Check-in'}
          </button>
        )}
      </div>
    </form>
  );
}
