'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';
import styles from './AdminCard.module.css';
import { motion } from 'framer-motion';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: string;
    description?: string;
    color?: string;
    onClick?: () => void;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, description, color = 'primary', onClick }) => {
    return (
        <motion.div
            className={`${styles.card} ${styles[color]}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)' }}
            onClick={onClick}
        >
            <div className={styles.header}>
                <span className={styles.title}>{title}</span>
                <div className={styles.iconWrapper}>
                    <Icon size={20} />
                </div>
            </div>
            <div className={styles.content}>
                <h3 className={styles.value}>{value}</h3>
                {trend && (
                    <div className={styles.trendWrapper}>
                        <span className={trend.startsWith('+') ? styles.positive : styles.negative}>{trend}</span>
                        <span className={styles.description}>{description}</span>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default StatCard;
