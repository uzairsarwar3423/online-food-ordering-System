'use client';

import React, { useState } from 'react';
import {
    Plus,
    Search,
    Edit2,
    Trash2,
    MoreVertical
} from 'lucide-react';
import styles from './products.module.css';
import Button from '@/components/ui/Button';

const ProductsPage = () => {
    // Mock Data
    const products = [
        { id: 1, name: 'Margherita Pizza', category: 'Pizza', price: 12.00, stock: 50, status: 'Active', image: '/images/pizza1.png' },
        { id: 2, name: 'Pepperoni Feast', category: 'Pizza', price: 14.50, stock: 32, status: 'Active', image: '/images/pizza2.png' },
        { id: 3, name: 'Classic Burger', category: 'Burger', price: 8.99, stock: 0, status: 'Out of Stock', image: '/images/burger1.png' },
        { id: 4, name: 'Cheesy Fries', category: 'Sides', price: 4.50, stock: 120, status: 'Active', image: '/images/sides1.png' },
    ];

    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleSection}>
                    <h2>Products Management</h2>
                    <p>Manage your food menu, prices, and availability.</p>
                </div>
                <Button variant="primary">
                    <Plus size={18} />
                    <span>Add New Product</span>
                </Button>
            </div>

            <div className={styles.controls}>
                <div className={styles.searchWrapper}>
                    <Search size={18} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className={styles.filters}>
                    <select className={styles.filterSelect}>
                        <option value="all">All Categories</option>
                        <option value="pizza">Pizza</option>
                        <option value="burger">Burger</option>
                    </select>
                    <select className={styles.filterSelect}>
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="out_of_stock">Out of Stock</option>
                    </select>
                </div>
            </div>

            <div className={styles.tableCard}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>
                                    <div className={styles.productCell}>
                                        <div className={styles.imagePlaceholder}>
                                            {/* In real app, use next/image */}
                                            <img src={product.image} alt={product.name} />
                                        </div>
                                        <div>
                                            <span className={styles.productName}>{product.name}</span>
                                            <span className={styles.productId}>ID: #{product.id}</span>
                                        </div>
                                    </div>
                                </td>
                                <td><span className={styles.categoryBadge}>{product.category}</span></td>
                                <td className={styles.price}>${product.price.toFixed(2)}</td>
                                <td>
                                    <span className={`${styles.statusBadge} ${product.stock > 0 ? styles.active : styles.out}`}>
                                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                    </span>
                                </td>
                                <td>
                                    <div className={styles.actions}>
                                        <button className={styles.actionBtn} aria-label="Edit">
                                            <Edit2 size={16} />
                                        </button>
                                        <button className={styles.actionBtn} aria-label="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductsPage;
