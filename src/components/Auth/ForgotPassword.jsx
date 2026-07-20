import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { resetPassword } from '../../firebase/auth';
import { FaEnvelope, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import './ForgotPassword.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [emailSent, setEmailSent] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // src/components/Auth/ForgotPassword.jsx - Update handleSubmit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await resetPassword(email);
            setEmailSent(true);
        } catch (error) {
            console.error('Password reset error:', error);
            setError(error.message || 'Failed to send reset email. Please try again.');
        } finally {
            setLoading(false);
        }
    };
    const handleResend = async () => {
        setError('');
        setLoading(true);
        try {
            await resetPassword(email);
        } catch (error) {
            setError(error.message || 'Failed to resend email.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="forgot-password-container">
            <div className="forgot-password-card">
                {/* Back Button */}
                <button className="back-btn" onClick={() => navigate('/login')}>
                    <FaArrowLeft /> Back to Login
                </button>

                {/* Header */}
                <div className="forgot-password-header">
                    <div className="header-icon">🔐</div>
                    <h2>Forgot Password?</h2>
                    <p>
                        {!emailSent
                            ? "Don't worry! Enter your email and we'll send you a reset link."
                            : "We've sent a password reset link to your email."
                        }
                    </p>
                </div>

                {!emailSent ? (
                    // Form - Not Sent Yet
                    <form onSubmit={handleSubmit} className="forgot-password-form">
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <div className="input-wrapper">
                                <FaEnvelope className="input-icon" />
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Enter your registered email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={loading}
                                    className={error ? 'error' : ''}
                                />
                            </div>
                            {error && <span className="error-message">{error}</span>}
                        </div>

                        <button type="submit" className="reset-btn" disabled={loading}>
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </button>

                        <div className="form-footer">
                            <p>
                                Remember your password? <Link to="/login">Sign In</Link>
                            </p>
                        </div>
                    </form>
                ) : (
                    // Success State - Email Sent
                    <div className="success-state">
                        <div className="success-icon">
                            <FaCheckCircle />
                        </div>
                        <h3>Check Your Inbox</h3>
                        <p>
                            We've sent a password reset link to <strong>{email}</strong>
                        </p>
                        <div className="success-actions">
                            <button className="resend-btn" onClick={handleResend} disabled={loading}>
                                {loading ? 'Sending...' : 'Resend Email'}
                            </button>
                            <Link to="/login" className="login-link-btn">
                                Back to Login
                            </Link>
                        </div>
                        <div className="success-tips">
                            <p>💡 Didn't receive the email?</p>
                            <ul>
                                <li>Check your spam folder</li>
                                <li>Make sure you entered the correct email</li>
                                <li>Wait a few minutes and try again</li>
                            </ul>
                        </div>
                    </div>
                )}

                {/* Footer Info */}
                <div className="forgot-password-footer">
                    <p>
                        Need help? <a href="mailto:gdgoc@psit.ac.in">Contact Support</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;