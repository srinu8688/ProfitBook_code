import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const INITIAL_FORM = {
  fullName: '',
  phoneNumber: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();

  const [form, setForm] = useState(INITIAL_FORM);
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [alert, setAlert] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setFieldErrors(prev => ({ ...prev, [e.target.name]: '' }));
    setAlert(null);
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    else if (form.fullName.trim().length < 2) errs.fullName = 'Name must be at least 2 characters';

    if (!form.phoneNumber.trim()) errs.phoneNumber = 'Phone number is required';
    else if (!/^[+]?[\d\s\-().]{7,20}$/.test(form.phoneNumber)) errs.phoneNumber = 'Enter a valid phone number';

    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email address';

    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    else if (!/\d/.test(form.password)) errs.password = 'Password must contain at least one number';

    if (!form.confirmPassword) errs.confirmPassword = 'Please confirm your password';
    else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }

    const result = await register(form);
    if (result.success) {
      navigate('/dashboard');
    } else {
      // Map backend validation errors to field errors
      if (result.errors && result.errors.length) {
        const backendErrs = {};
        result.errors.forEach(e => { backendErrs[e.field] = e.message; });
        setFieldErrors(backendErrs);
      } else {
        setAlert({ type: 'error', message: result.message });
      }
    }
  };

  const fields = [
    { name: 'fullName', placeholder: 'Full Name', type: 'text', icon: '👤', autoComplete: 'name' },
    { name: 'phoneNumber', placeholder: 'Phone Number', type: 'tel', icon: '📱', autoComplete: 'tel' },
    { name: 'email', placeholder: 'Email', type: 'email', icon: '✉️', autoComplete: 'email' },
    { name: 'password', placeholder: 'Password', type: 'password', icon: '🔑', autoComplete: 'new-password', toggle: true },
    { name: 'confirmPassword', placeholder: 'Confirm Password', type: 'password', icon: '🔒', autoComplete: 'new-password', toggleConfirm: true },
  ];

  return (
    <div className="app-bg">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div className="auth-card">
          {/* Back */}
          <button className="back-btn" onClick={() => navigate('/')} style={{ position: 'relative', top: 0, left: 0, marginBottom: 12 }}>
            ← Back
          </button>

          {/* Title */}
          <h2 className="page-title">Let's complete your profile!</h2>
          <p className="page-subtitle">Fill in your details to get started.</p>

          {/* Alert */}
          {alert && (
            <div className={`alert alert-${alert.type}`}>
              <span>{alert.type === 'error' ? '⚠️' : '✅'}</span>
              <span>{alert.message}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            {fields.map(({ name, placeholder, type, icon, autoComplete, toggle, toggleConfirm }) => {
              const isShowPw = toggle ? showPw : showConfirmPw;
              const actualType = (toggle || toggleConfirm) ? (isShowPw ? 'text' : 'password') : type;

              return (
                <div className="input-group" key={name}>
                  <span className="input-icon">{icon}</span>
                  <input
                    className={`input-field ${fieldErrors[name] ? 'error' : ''}`}
                    type={actualType}
                    name={name}
                    placeholder={placeholder}
                    value={form[name]}
                    onChange={handleChange}
                    autoComplete={autoComplete}
                  />
                  {(toggle || toggleConfirm) && (
                    <button
                      type="button"
                      className="eye-btn"
                      onClick={() => toggle ? setShowPw(v => !v) : setShowConfirmPw(v => !v)}
                      tabIndex={-1}
                    >
                      {isShowPw ? '🙈' : '👁️'}
                    </button>
                  )}
                  {fieldErrors[name] && <p className="field-error">⚠ {fieldErrors[name]}</p>}
                </div>
              );
            })}

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? <><span className="spinner" /> Creating account...</> : 'Sign Up'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: 'var(--text-gray)' }}>
            Already have an account?{' '}
            <button className="btn-link" onClick={() => navigate('/')}>Sign In</button>
          </p>
        </div>

        <p className="version-text">Version 1.0.0</p>
      </div>
    </div>
  );
};

export default RegisterPage;
