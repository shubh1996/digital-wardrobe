"use client";

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isSignUp, setIsSignUp] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');
        setLoading(true);

        console.log('Login form submitted with email:', email);

        const success = await login(email, password);
        if (!success) {
            console.error('Login failed for email:', email);
            setError('Invalid email or password. Please check your credentials.');
            setLoading(false);
        }
    };

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        // Validate password confirmation
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            console.log('Starting signup for email:', email);

            const { data, error: signUpError } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        name: name || email.split('@')[0]
                    }
                }
            });

            console.log('Signup response:', { data, error: signUpError });

            if (signUpError) {
                console.error('Signup error:', signUpError);
                setError(signUpError.message);
                setLoading(false);
                return;
            }

            if (data.user) {
                // Check if user already exists
                if (data.user.identities && data.user.identities.length === 0) {
                    setError('This email is already registered. Please log in instead.');
                    setIsSignUp(false);
                    setLoading(false);
                    return;
                }

                // Check if email confirmation is required
                const session = data.session;
                if (!session) {
                    // Email confirmation required
                    setSuccessMessage('Account created! Please check your email to confirm your account, then log in.');
                    setIsSignUp(false);
                    setLoading(false);
                    return;
                }

                // Auto-login after signup (if no email confirmation required)
                console.log('Attempting auto-login after signup');
                const success = await login(email, password);
                if (success) {
                    router.push('/');
                } else {
                    setSuccessMessage('Account created! Please log in.');
                    setIsSignUp(false);
                }
            }
        } catch (err: any) {
            console.error('Signup exception:', err);
            setError(err.message || 'Failed to create account');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={`${styles.card} glass-panel animate-enter`}>
                <div className={styles.header}>
                    <h1 className="text-h1 text-gradient">Wardrobe AI</h1>
                    <p className="text-sm">
                        {isSignUp ? 'Create your digital closet' : 'Enter your digital closet'}
                    </p>
                </div>

                <form onSubmit={isSignUp ? handleSignUp : handleLogin} className={styles.form}>
                    {isSignUp && (
                        <div className={styles.inputGroup}>
                            <label>Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                className={styles.input}
                            />
                        </div>
                    )}

                    <div className={styles.inputGroup}>
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className={styles.input}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className={styles.input}
                            required
                            minLength={6}
                        />
                    </div>

                    {isSignUp && (
                        <div className={styles.inputGroup}>
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                className={styles.input}
                                required
                                minLength={6}
                            />
                        </div>
                    )}

                    {error && <p className={styles.error}>{error}</p>}
                    {successMessage && <p className={styles.success}>{successMessage}</p>}

                    <button
                        type="submit"
                        className="glass-button"
                        disabled={loading}
                        style={{ width: '100%', marginTop: '10px' }}
                    >
                        {loading
                            ? (isSignUp ? 'Creating Account...' : 'Signing In...')
                            : (isSignUp ? 'Create Account' : 'Sign In')
                        }
                    </button>

                    <div style={{ textAlign: 'center', marginTop: '16px' }}>
                        <button
                            type="button"
                            onClick={() => {
                                setIsSignUp(!isSignUp);
                                setError('');
                                setSuccessMessage('');
                                setConfirmPassword('');
                            }}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--primary)',
                                cursor: 'pointer',
                                textDecoration: 'underline',
                                fontSize: '0.9rem'
                            }}
                        >
                            {isSignUp
                                ? 'Already have an account? Sign In'
                                : "Don't have an account? Sign Up"
                            }
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
