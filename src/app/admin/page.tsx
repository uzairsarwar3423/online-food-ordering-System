'use client';

import React from 'react';
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    DollarSign,
    TrendingUp,
    Clock
} from 'lucide-react';
import StatCard from '@/components/admin/StatCard';
import styles from './page.module.css';

const AdminDashboard = () => {
    // Mock Data (replace with real Firebase data later)
    const stats = [
        {
            title: 'Total Revenue',
            value: '$48,290',
            icon: DollarSign,
            trend: '+12.5%',
            description: 'vs last month',
            color: 'primary'
        },
        {
            title: 'Total Orders',
            value: '1,245',
            icon: ShoppingBag,
            trend: '+8.2%',
            description: 'vs last month',
            color: 'secondary'
        },
        {
            title: 'Total Customers',
            value: '3,820',
            icon: Users,
            trend: '+5.4%',
            description: 'vs last month',
            color: 'info'
        },
        {
            title: 'Avg. Order Value',
            value: '$38.50',
            icon: TrendingUp,
            trend: '-2.1%',
            description: 'vs last month',
            color: 'success'
        },
    ];

    const recentOrders = [
        { id: '#ORD-001', customer: 'John Doe', items: 3, total: '$45.00', status: 'Delivered', time: '2 mins ago' },
        { id: '#ORD-002', customer: 'Jane Smith', items: 1, total: '$12.50', status: 'In Kitchen', time: '15 mins ago' },
        { id: '#ORD-003', customer: 'Mike Johnson', items: 5, total: '$89.00', status: 'Pending', time: '1 hour ago' },
        { id: '#ORD-004', customer: 'Sarah Connor', items: 2, total: '$28.00', status: 'Delivered', time: '3 hours ago' },
    ];

    return (
        <div className={styles.dashboard}>
            <div className={styles.grid}>
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2>Recent Orders</h2>
                    <button className={styles.viewAllBtn}>View All</button>
                </div>

                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order) => (
                                <tr key={order.id}>
                                    <td className={styles.orderId}>{order.id}</td>
                                    <td className={styles.customer}>{order.customer}</td>
                                    <td>{order.items}</td>
                                    <td className={styles.total}>{order.total}</td>
                                    <td>
                                        <span className={`${styles.status} ${styles[order.status.toLowerCase().replace(' ', '')]}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className={styles.time}>
                                        <Clock size={14} />
                                        {order.time}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
