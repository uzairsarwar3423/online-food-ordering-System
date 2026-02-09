'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';
import styles from './cart.module.css';
import Button from '@/components/ui/Button';

const CartPage = () => {
    const { items, removeItem, updateQuantity, getTotal, getItemCount } = useCartStore();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    if (items.length === 0) {
        return (
            <div className="container">
                <motion.div
                    className={styles.emptyState}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <div style={{ position: 'relative' }}>
                        <ShoppingBag size={100} color="var(--primary)" style={{ opacity: 0.2 }} />
                        <motion.div
                            style={{ position: 'absolute', top: '50%', left: '50%', x: '-50%', y: '-50%' }}
                            animate={{ y: [-5, 5, -5] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <ShoppingBag size={60} color="var(--primary)" />
                        </motion.div>
                    </div>
                    <h2 className={styles.title}>Your cart is lonely</h2>
                    <p style={{ color: 'var(--text-dim)', maxWidth: '400px', margin: '0 auto' }}>
                        Explore our delicious menu and find something that makes your taste buds dance.
                    </p>
                    <Link href="/">
                        <Button variant="primary" size="large">
                            <ArrowLeft size={20} />
                            <span>Continue Shopping</span>
                        </Button>
                    </Link>
                </motion.div>
            </div>
        );
    }

    const subtotal = getTotal();
    const deliveryFee = 2.50;
    const total = subtotal + deliveryFee;

    return (
        <div className={`${styles.page} container`}>
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <Link href="/" className={styles.backLink} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-dim)' }}>
                    <ArrowLeft size={18} />
                    <span>Back to Menu</span>
                </Link>

                <h1 className={styles.title}>Your Shopping Cart</h1>
            </motion.div>

            <div className={styles.content}>
                <div className={styles.itemList}>
                    <AnimatePresence mode="popLayout">
                        {items.map((item) => (
                            <motion.div
                                key={item.uniqueId}
                                className={styles.cartItem}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, x: -50 }}
                                transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                            >
                                <img src={item.image} alt={item.name} className={styles.itemImage} />
                                <div className={styles.itemInfo}>
                                    <h3 className={styles.itemName}>{item.name}</h3>
                                    <div className={styles.customs}>
                                        {item.customizations?.size && <span>{item.customizations.size}</span>}
                                        {item.customizations?.extras?.map(extra => (
                                            <span key={extra}>{extra}</span>
                                        ))}
                                    </div>
                                    <div className={styles.itemPrice}>${item.price.toFixed(2)}</div>
                                </div>

                                <div className={styles.controls}>
                                    <button
                                        className={styles.controlBtn}
                                        onClick={() => updateQuantity(item.uniqueId, item.quantity - 1)}
                                        aria-label="Decrease quantity"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className={styles.quantity}>{item.quantity}</span>
                                    <button
                                        className={styles.controlBtn}
                                        onClick={() => updateQuantity(item.uniqueId, item.quantity + 1)}
                                        aria-label="Increase quantity"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>

                                <button
                                    className={styles.removeBtn}
                                    onClick={() => removeItem(item.uniqueId)}
                                    aria-label="Remove item"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <motion.div
                    className={styles.summary}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className={styles.summaryTitle}>Order Summary</h2>
                    <div className={styles.row}>
                        <span>Subtotal ({getItemCount()} items)</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className={styles.row}>
                        <span>Delivery Fee</span>
                        <span>${deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className={styles.row}>
                        <span>Estimated Tax</span>
                        <span>$0.00</span>
                    </div>

                    <div className={styles.totalRow}>
                        <span>Total</span>
                        <motion.span
                            key={total}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                        >
                            ${total.toFixed(2)}
                        </motion.span>
                    </div>

                    <Link href="/checkout">
                        <Button variant="primary" fullWidth className={styles.checkoutBtn} size="large">
                            Proceed to Checkout
                        </Button>
                    </Link>

                    <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Secure Payment Powered by Stripe
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default CartPage;
