'use client';

import React from 'react';
import Link from 'next/link';
import { Pizza, Beef, CupSoda, IceCreamCone, Sandwich, Soup } from 'lucide-react';
import styles from './Categories.module.css';
import SectionHeader from '../ui/SectionHeader';
import { CATEGORIES_LIST } from '@/utils/menu-data';

const ICON_MAP: Record<string, React.ReactNode> = {
    Pizza: <Pizza size={30} />,
    Beef: <Beef size={30} />,
    CupSoda: <CupSoda size={30} />,
    IceCreamCone: <IceCreamCone size={30} />,
    Sandwich: <Sandwich size={30} />,
    Soup: <Soup size={30} />,
};

const Categories = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <SectionHeader
                    title="Popular"
                    highlight="Categories"
                    subtitle="Browse our wide selection of cuisines and find exactly what you're craving today."
                />
                <div className={styles.grid}>
                    {CATEGORIES_LIST.map((cat, index) => (
                        <Link href={cat.path} key={index} className={styles.categoryCard}>
                            <div className={styles.icon}>
                                {ICON_MAP[cat.icon] || <Pizza size={30} />}
                            </div>
                            <span className={styles.name}>{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
