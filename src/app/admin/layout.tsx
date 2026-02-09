'use client';

import React from 'react';
import Sidebar from '@/components/admin/Sidebar';
import styles from './admin.module.css';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={styles.adminLayout}>
            <Sidebar />
            <div className={styles.mainContent}>
                <header className={styles.topBar}>
                    <h1 className={styles.pageTitle}>Dashboard</h1>
                    <div className={styles.userSection}>
                        <div className={styles.avatar}>A</div>
                        <span>Admin</span>
                    </div>
                </header>
                <main className={styles.contentArea}>
                    {children}
                </main>
            </div>
        </div>
    );
}
