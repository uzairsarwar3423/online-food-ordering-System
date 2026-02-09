'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import styles from './ProductModal.module.css';
import Button from './Button';
import { useCartStore } from '@/store/useCartStore';
import { Product } from '@/types';

interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product;
}

const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, product }) => {
    const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]?.name || 'Standard');
    const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
    const [quantity, setQuantity] = useState(1);
    const addItem = useCartStore((state) => state.addItem);

    const toggleExtra = (extraName: string) => {
        setSelectedExtras((prev) =>
            prev.includes(extraName)
                ? prev.filter((name) => name !== extraName)
                : [...prev, extraName]
        );
    };

    const calculateUnitPrice = () => {
        let total = product.price;
        const sizePrice = product.sizes?.find(s => s.name === selectedSize)?.price || 0;
        total += sizePrice;
        selectedExtras.forEach(extraName => {
            const extra = product.extras?.find(e => e.name === extraName);
            if (extra) total += extra.price;
        });
        return total;
    };

    const totalOrderPrice = calculateUnitPrice() * quantity;

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: calculateUnitPrice(),
            image: product.image,
            customizations: {
                size: selectedSize,
                extras: selectedExtras,
            },
        }, quantity);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className={styles.overlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className={styles.modal}
                    initial={{ scale: 0.9, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 50 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className={styles.imageSection}>
                        <motion.img
                            layoutId={`product-image-${product.id}`}
                            src={product.image}
                            alt={product.name}
                            className={styles.image}
                        />
                        <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
                            <X size={20} />
                        </button>
                    </div>

                    <div className={styles.details}>
                        <div className={styles.header}>
                            <motion.h2 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>{product.name}</motion.h2>
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>{product.description}</motion.p>
                        </div>

                        {product.sizes && product.sizes.length > 0 && (
                            <div className={styles.section}>
                                <h3 className={styles.sectionTitle}>Select Size <span>Required</span></h3>
                                <div className={styles.sizeGrid}>
                                    {product.sizes.map((size) => (
                                        <motion.div
                                            key={size.name}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className={`${styles.sizeCard} ${selectedSize === size.name ? styles.activeCard : ''}`}
                                            onClick={() => setSelectedSize(size.name)}
                                        >
                                            <div className={styles.radioTop}>
                                                <div className={styles.customRadio}>
                                                    {selectedSize === size.name && <motion.div layoutId="radio-check" className={styles.radioInner} />}
                                                </div>
                                                <span className={styles.optionPrice}>+${size.price.toFixed(2)}</span>
                                            </div>
                                            <span className={styles.optionName}>{size.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {product.extras && product.extras.length > 0 && (
                            <div className={styles.section}>
                                <h3 className={styles.sectionTitle}>Add Extras <span>Optional</span></h3>
                                <div className={styles.extrasList}>
                                    {product.extras.map((extra) => (
                                        <motion.div
                                            key={extra.name}
                                            whileHover={{ x: 5 }}
                                            className={`${styles.extraItem} ${selectedExtras.includes(extra.name) ? styles.extraActive : ''}`}
                                            onClick={() => toggleExtra(extra.name)}
                                        >
                                            <div className={styles.extraCheckInfo}>
                                                <div className={`${styles.customCheck} ${selectedExtras.includes(extra.name) ? styles.checked : ''}`}>
                                                    {selectedExtras.includes(extra.name) && <Check size={12} strokeWidth={3} />}
                                                </div>
                                                <span className={styles.optionName}>{extra.name}</span>
                                            </div>
                                            <span className={styles.optionPrice}>+${extra.price.toFixed(2)}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className={styles.quantitySection}>
                            <h3 className={styles.sectionTitle}>Quantity</h3>
                            <div className={styles.qSelector}>
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className={styles.qBtn}>-</button>
                                <span className={styles.qVal}>{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)} className={styles.qBtn}>+</button>
                            </div>
                        </div>

                        <div className={styles.footer}>
                            <div className={styles.priceDisplay}>
                                <span>Order Total</span>
                                <motion.strong
                                    key={totalOrderPrice}
                                    initial={{ scale: 0.95, opacity: 0.5 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                >
                                    ${totalOrderPrice.toFixed(2)}
                                </motion.strong>
                            </div>
                            <Button variant="primary" size="large" className={styles.addBtn} onClick={handleAddToCart}>
                                Add to Cart
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ProductModal;
