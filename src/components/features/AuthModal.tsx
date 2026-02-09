'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Github, Chrome } from 'lucide-react';
import styles from './AuthModal.module.css';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useAuth } from '@/hooks/useAuth';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
    const [mode, setMode] = useState<'login' | 'signup'>('login');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form State
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const { login, signUp, signInWithGoogle } = useAuth();

    const resetForm = () => {
        setEmail('');
        setPassword('');
        setName('');
        setError(null);
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            if (mode === 'login') {
                await login(email, password);
            } else {
                await signUp(email, password, name);
            }
            handleClose();
        } catch (err: any) {
            console.error(err);
            if (err.code === 'auth/invalid-credential') {
                setError('Invalid email or password.');
            } else if (err.code === 'auth/email-already-in-use') {
                setError('Email is already registered.');
            } else if (err.code === 'auth/weak-password') {
                setError('Password should be at least 6 characters.');
            } else {
                setError('An error occurred. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setIsLoading(true);
        setError(null);
        try {
            await signInWithGoogle();
            handleClose();
        } catch (err: any) {
            console.error(err);
            setError('Failed to sign in with Google.');
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className={styles.overlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClose}
            >
                <motion.div
                    className={styles.modal}
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className={styles.closeBtn} onClick={handleClose}>
                        <X size={20} />
                    </button>

                    <div className={styles.content}>
                        <div className={styles.header}>
                            <h2>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
                            <p>{mode === 'login' ? 'Enter your credentials to access your account.' : 'Join us today and enjoy premium food delivery.'}</p>
                        </div>

                        {error && (
                            <div style={{ color: '#ff4d4d', background: 'rgba(255, 77, 77, 0.1)', padding: '10px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem', textAlign: 'center' }}>
                                {error}
                            </div>
                        )}

                        <div className={styles.socialGrid}>
                            <button className={styles.socialBtn} onClick={handleGoogleSignIn} disabled={isLoading} type="button">
                                <Chrome size={20} />
                                <span>Google</span>
                            </button>
                            <button className={styles.socialBtn} type="button">
                                <Github size={20} />
                                <span>Github</span>
                            </button>
                        </div>

                        <div className={styles.divider}>
                            <span>Or continue with email</span>
                        </div>

                        <form className={styles.form} onSubmit={handleSubmit}>
                            {mode === 'signup' && (
                                <Input
                                    label="Full Name"
                                    icon={<User size={18} />}
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            )}
                            <Input
                                label="Email Address"
                                type="email"
                                icon={<Mail size={18} />}
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <Input
                                label="Password"
                                type="password"
                                icon={<Lock size={18} />}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            {mode === 'login' && (
                                <div className={styles.forgot}>
                                    <a href="#">Forgot password?</a>
                                </div>
                            )}

                            <Button
                                variant="primary"
                                fullWidth
                                size="large"
                                type="submit"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Processing...' : (mode === 'login' ? 'Sign In' : 'Create Account')}
                            </Button>
                        </form>

                        <div className={styles.footer}>
                            {mode === 'login' ? (
                                <p>Don't have an account? <button onClick={() => { setMode('signup'); resetForm(); }} type="button">Sign Up</button></p>
                            ) : (
                                <p>Already have an account? <button onClick={() => { setMode('login'); resetForm(); }} type="button">Sign In</button></p>
                            )}
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AuthModal;
