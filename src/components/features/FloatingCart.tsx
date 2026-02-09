'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './FloatingCart.module.css';
import { useCartStore } from '@/store/useCartStore';

const FloatingCart = () => {
    const itemCount = useCartStore((state) => state.getItemCount());
    const total = useCartStore((state) => state.getTotal());
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(itemCount > 0);
    }, [itemCount]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 50, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    style={{ position: 'fixed', bottom: 30, right: 30, zIndex: 100 }}
                >
                    <Link href="/cart" className={styles.floatingCart}>
                        <div className={styles.iconWrapper}>
                            <ShoppingBag size={24} />
                            <span className={styles.badge}>{itemCount}</span>
                        </div>
                        <div className={styles.info}>
                            <span className={styles.label}>Total</span>
                            <span className={styles.total}>${total.toFixed(2)}</span>
                        </div>
                        <ArrowRight size={20} className={styles.arrow} />
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FloatingCart;
