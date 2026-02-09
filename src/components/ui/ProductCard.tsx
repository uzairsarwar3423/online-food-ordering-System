'use client';

import React, { useState } from 'react';
import { Star, Plus } from 'lucide-react';
import styles from './ProductCard.module.css';
import { useCartStore } from '@/store/useCartStore';
import ProductModal from './ProductModal';
import Badge from './Badge';
import { Product } from '@/types';

const ProductCard: React.FC<Product> = (product) => {
    const {
        id,
        name,
        price,
        rating,
        image,
        description,
        badge,
        sizes,
        extras
    } = product;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const addItem = useCartStore((state) => state.addItem);

    const handleAddClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (sizes || extras) {
            setIsModalOpen(true);
        } else {
            addItem({ id, name, price, image });
        }
    };

    return (
        <>
            <div className={styles.card} onClick={() => (sizes || extras) && setIsModalOpen(true)}>
                {badge && (
                    <div className={styles.badgeWrapper}>
                        <Badge variant="primary">{badge}</Badge>
                    </div>
                )}
                <div className={styles.imageWrapper}>
                    <img src={image} alt={name} className={styles.image} />
                </div>
                <div className={styles.content}>
                    <div className={styles.header}>
                        <h3 className={styles.title}>{name}</h3>
                        <div className={styles.rating}>
                            <Star size={14} fill="var(--secondary)" />
                            <span>{rating}</span>
                        </div>
                    </div>
                    <p className={styles.description}>{description}</p>
                    <div className={styles.footer}>
                        <div className={styles.price}>
                            <span>$</span>{price.toFixed(2)}
                        </div>
                        <button className={styles.addBtn} onClick={handleAddClick}>
                            <Plus size={24} />
                        </button>
                    </div>
                </div>
            </div>

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                product={product}
            />
        </>
    );
};

export default ProductCard;
