'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import SectionHeader from '@/components/ui/SectionHeader';
import { ALL_PRODUCTS } from '@/utils/menu-data';
import styles from './menu.module.css';

const CATEGORIES = ['All', 'Pizza', 'Burger', 'Sides', 'Drinks'];

const MenuContent = () => {
    const searchParams = useSearchParams();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        const category = searchParams.get('category');
        if (category && CATEGORIES.includes(category)) {
            setActiveCategory(category);
        } else {
            setActiveCategory('All');
        }
    }, [searchParams]);

    const filteredProducts = useMemo(() => {
        return ALL_PRODUCTS.filter((product) => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, activeCategory]);

    return (
        <div className={`${styles.page} container`}>
            <header className={styles.header}>
                <SectionHeader
                    title="Explore Our"
                    highlight="Menu"
                    subtitle="From hand-tossed pizzas to gourmet burgers, find your perfect meal and get it delivered in minutes."
                />

                <div className={styles.searchWrapper}>
                    <Search className={styles.searchIcon} size={24} />
                    <input
                        type="text"
                        placeholder="Search for your favorite food..."
                        className={styles.searchInput}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </header>

            <div className={styles.filterContainer}>
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        className={`${styles.filterBtn} ${activeCategory === cat ? styles.activeFilter : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <motion.div
                layout
                className={styles.menuGrid}
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.1
                        }
                    }
                }}
            >
                <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => (
                        <motion.div
                            key={product.id}
                            layout
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            initial="hidden"
                            animate="visible"
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                            <ProductCard {...product} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 && (
                <div className={styles.noResults}>
                    <h3>No items found for "{searchQuery}"</h3>
                    <p>Try searching for something else or change the category.</p>
                </div>
            )}
        </div>
    );
};

const MenuPage = () => {
    return (
        <Suspense fallback={<div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading Menu...</div>}>
            <MenuContent />
        </Suspense>
    );
};

export default MenuPage;
