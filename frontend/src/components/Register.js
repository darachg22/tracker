import React, { useState } from 'react';

export default function Register({ onNavigateLogin }) {
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
        first_name: '',
        role: 'student',
        sex: 'Prefer not to say',
        date_of_birth: ''
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!form.date_of_birth) {
            setError('Date of Birth is required.');
            return;
        }

        // Calculate Age Client Side
        const dob = new Date(form.date_of_birth);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
            age--;
        }

        if (form.role === 'student' && age >= 18) {
            setError('Students must be under 18 years old.');
            return;
        }

        if ((form.role === 'teacher' || form.role === 'owner') && age < 20) {
            let roleName = form.role.charAt(0).toUpperCase() + form.role.slice(1);
            setError(`${roleName}s must be at least 20 years old.`);
            return;
        }

        try {
            const res = await fetch('http://192.168.1.18:5000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await res.json();

            if (data.status === 'success') {
                setSuccess('Account created successfully! You can now log in.');
                setForm({
                    username: '',
                    email: '',
                    password: '',
                    first_name: '',
                    role: 'student',
                    sex: 'Prefer not to say',
                    date_of_birth: ''
                });
            } else {
                setError(data.message || 'Registration failed.');
            }
        } catch (err) {
            setError('Could not connect to the server.');
        }
    };

    return (
        <div className="dashboard-container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <div className="auth-card" style={{ width: '100%' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌱</div>
                <h2>Join Bloom</h2>
                <div className="auth-subtitle">Start tracking your wellbeing today.</div>

                {error && <div className="auth-error">{error}</div>}
                {success && <div className="auth-success">{success}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <label>First Name</label>
                    <input type="text" name="first_name" value={form.first_name} onChange={handleChange} required placeholder="What should we call you?" />

                    <label>Username</label>
                    <input type="text" name="username" value={form.username} onChange={handleChange} required placeholder="Choose a unique username" />

                    <label>Email address</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" />

                    <label>Password</label>
                    <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="••••••••" />
                    <div className="input-group">
                        <label>Role</label>
                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                            required
                        >
                            <option value="student">Student</option>
                            <option value="teacher">Teacher</option>
                            <option value="owner">Owner</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Date of Birth</label>
                        <input
                            type="date"
                            name="date_of_birth"
                            value={form.date_of_birth}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {form.role === 'student' && (
                        <>
                            <label style={{ marginTop: '0', marginBottom: '0.5rem' }}>Biological Sex (for health tracking)</label>
                            <select name="sex" value={form.sex} onChange={handleChange} required style={{ marginBottom: '1.5rem' }}>
                                <option value="Prefer not to say">Prefer not to say</option>
                                <option value="Female">Female</option>
                                <option value="Male">Male</option>
                            </select>
                        </>
                    )}

                    <button type="submit" disabled={success ? true : false}>
                        Create Account
                    </button>
                </form>

                <div className="auth-switch">
                    Already have an account?
                    <button type="button" onClick={onNavigateLogin} className="link-button">
                        Sign in
                    </button>
                </div>
            </div>
        </div>
    );
}
