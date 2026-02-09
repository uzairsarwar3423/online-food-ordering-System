'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, Menu, Search, UtensilsCrossed } from 'lucide-react';
import styles from './Navbar.module.css';
import Button from '../ui/Button';
import { useCartStore } from '@/store/useCartStore';
import { useUserStore } from '@/store/useUserStore';
import { siteConfig } from '@/config/site';
import AuthModal from '../features/AuthModal';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    const pathname = usePathname();
    const itemCount = useCartStore((state) => state.getItemCount());
    const { user, isAuthenticated, logout } = useUserStore();

    useEffect(() => {
        setIsMounted(true);
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        setIsUserMenuOpen(false);
    };

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <UtensilsCrossed size={32} color="var(--primary)" />
                    <span>FOOD<span>GO</span></span>
                </Link>

                <div className={styles.navLinks}>
                    {siteConfig.navLinks.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`${styles.navLink} ${pathname === item.path ? styles.active : ''}`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className={styles.actions}>
                    <button className={styles.iconBtn} aria-label="Search">
                        <Search size={20} />
                    </button>

                    <Link href="/cart" className={styles.cartIcon} aria-label="Cart">
                        <ShoppingCart size={20} />
                        {isMounted && itemCount > 0 && (
                            <motion.span
                                initial={{ scale: 0.5 }}
                                animate={{ scale: 1 }}
                                className={styles.badge}
                            >
                                {itemCount}
                            </motion.span>
                        )}
                    </Link>

                    {isAuthenticated ? (
                        <div className={styles.userMenuWrapper}>
                            <button
                                className={styles.userTrigger}
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                            >
                                <div className={styles.avatar}>
                                    {user?.displayName?.[0] || <User size={18} />}
                                </div>
                                <span className={styles.userName}>{user?.displayName?.split(' ')[0]}</span>
                            </button>

                            <AnimatePresence>
                                {isUserMenuOpen && (
                                    <motion.div
                                        className={styles.userDropdown}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                    >
                                        <Link href="/profile" className={styles.dropdownItem} onClick={() => setIsUserMenuOpen(false)}>
                                            Profile
                                        </Link>
                                        <Link href="/orders" className={styles.dropdownItem} onClick={() => setIsUserMenuOpen(false)}>
                                            My Orders
                                        </Link>
                                        <button className={styles.dropdownItem} onClick={handleLogout}>
                                            Logout
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <Button
                            variant="primary"
                            size="small"
                            className={styles.loginBtn}
                            onClick={() => setIsAuthModalOpen(true)}
                        >
                            <User size={18} />
                            <span>Login</span>
                        </Button>
                    )}

                    <button className={styles.menuToggle} aria-label="Menu">
                        <Menu size={24} />
                    </button>
                </div>
            </div>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
            />
        </nav>
    );
};

export default Navbar;
