'use client';

import React, { useState } from 'react';
import {
    Search,
    Filter,
    Eye,
    CheckCircle,
    XCircle,
    Clock
} from 'lucide-react';
import styles from './orders.module.css';

const OrdersPage = () => {
    // Mock Data
    const [orders, setOrders] = useState([
        { id: '#ORD-7829', customer: 'Alex Morgan', date: 'Oct 24, 2023', total: '$54.20', status: 'Pending', items: 4 },
        { id: '#ORD-7828', customer: 'Sarah Connor', date: 'Oct 24, 2023', total: '$126.50', status: 'In Kitchen', items: 8 },
        { id: '#ORD-7827', customer: 'John Wick', date: 'Oct 23, 2023', total: '$24.00', status: 'Delivered', items: 2 },
        { id: '#ORD-7826', customer: 'Bruce Wayne', date: 'Oct 23, 2023', total: '$245.80', status: 'Cancelled', items: 12 },
    ]);

    const handleStatusChange = (id: string, newStatus: string) => {
        setOrders(orders.map(order =>
            order.id === id ? { ...order, status: newStatus } : order
        ));
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'pending': return styles.pending;
            case 'in kitchen': return styles.processing;
            case 'delivered': return styles.completed;
            case 'cancelled': return styles.cancelled;
            default: return styles.default;
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleSection}>
                    <h2>Order Management</h2>
                    <p>Track and manage customer orders in real-time.</p>
                </div>
            </div>

            <div className={styles.controls}>
                <div className={styles.searchWrapper}>
                    <Search size={18} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search by Order ID or Customer..."
                        className={styles.searchInput}
                    />
                </div>
                <button className={styles.filterBtn}>
                    <Filter size={18} />
                    <span>Filter</span>
                </button>
            </div>

            <div className={styles.tableCard}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Items</th>
                            <th>Total Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td className={styles.orderId}>{order.id}</td>
                                <td className={styles.customer}>
                                    <div className={styles.customerInfo}>
                                        <div className={styles.avatar}>{order.customer[0]}</div>
                                        <span>{order.customer}</span>
                                    </div>
                                </td>
                                <td className={styles.date}>{order.date}</td>
                                <td>{order.items} Items</td>
                                <td className={styles.total}>{order.total}</td>
                                <td>
                                    <select
                                        className={`${styles.statusSelect} ${getStatusColor(order.status)}`}
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Kitchen">In Kitchen</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </td>
                                <td>
                                    <button className={styles.actionBtn}>
                                        <Eye size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrdersPage;
