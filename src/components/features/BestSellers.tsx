'use client';

import React from 'react';
import ProductCard from '../ui/ProductCard';
import SectionHeader from '../ui/SectionHeader';
import { ALL_PRODUCTS } from '@/utils/menu-data';
import styles from './BestSellers.module.css';

const BestSellers = () => {
    // For now, we take products with a "Best Seller" badge or just the first few
    const bestSellers = ALL_PRODUCTS.filter(p => !p.id.startsWith('d')).slice(0, 4);

    return (
        <section className={styles.section}>
            <div className="container">
                <SectionHeader
                    title="Our"
                    highlight="Best Sellers"
                    subtitle="Taste the favorites that our community can't get enough of. Freshly prepared and delivered hot to your doorstep."
                />
                <div className={styles.grid}>
                    {bestSellers.map((product) => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BestSellers;
