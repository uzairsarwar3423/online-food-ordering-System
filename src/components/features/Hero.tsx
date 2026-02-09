'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';
import Button from '../ui/Button';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.backgroundMesh} />

            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <motion.div
                        className={styles.badge}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <ShoppingBag size={16} />
                        <span>Free delivery on first order</span>
                    </motion.div>

                    <h1 className={styles.title}>
                        Fastest <span className={styles.highlight}>Delivery</span> <br />
                        & Easy <span className={styles.highlight}>Pickup</span>.
                    </h1>

                    <p className={styles.description}>
                        When you're hungry, every minute counts. We deliver your favorite food
                        from local restaurants in less than 20 minutes.
                    </p>

                    <motion.div
                        className={styles.cta}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Button variant="primary" size="large">
                            <span>Order Now</span>
                            <ArrowRight size={20} />
                        </Button>

                        <Button variant="ghost" size="large">
                            <Play size={20} fill="currentColor" />
                            <span>How it works</span>
                        </Button>
                    </motion.div>
                </motion.div>

                <motion.div
                    className={styles.imageWrapper}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
                >
                    <div className={styles.imageContainer}>
                        <img
                            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop"
                            alt="Premium Burger"
                            className={styles.mainImage}
                        />

                        {/* Floating elements */}
                        <motion.div
                            className={`${styles.floatingCard} ${styles.card1}`}
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <span>🔥 Hot</span>
                        </motion.div>

                        <motion.div
                            className={`${styles.floatingCard} ${styles.card2}`}
                            animate={{ y: [10, -10, 10] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        >
                            <span>⭐ 4.9</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
