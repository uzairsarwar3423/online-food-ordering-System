'use client';

import React from 'react';
import Link from 'next/link';
import { UtensilsCrossed, Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react';
import styles from './Footer.module.css';
import { siteConfig } from '@/config/site';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.logoArea}>
                        <div className={styles.logo}>
                            <UtensilsCrossed size={32} color="var(--primary)" />
                            <span>FOOD<span>GO</span></span>
                        </div>
                        <p className={styles.description}>
                            {siteConfig.description}
                        </p>
                        <div className={styles.socials}>
                            <a href={siteConfig.socialLinks.facebook} className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
                                <Facebook size={20} />
                            </a>
                            <a href={siteConfig.socialLinks.twitter} className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
                                <Twitter size={20} />
                            </a>
                            <a href={siteConfig.socialLinks.instagram} className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
                                <Instagram size={20} />
                            </a>
                            <a href={siteConfig.socialLinks.youtube} className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    {siteConfig.footerLinks.map((section, idx) => (
                        <div key={idx}>
                            <h4 className={styles.title}>{section.title}</h4>
                            <div className={styles.links}>
                                {section.links.map((link, lIdx) => (
                                    <Link key={lIdx} href={link.path} className={styles.link}>
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className={styles.newsletter}>
                        <h4 className={styles.title}>Subscribe to News</h4>
                        <p className={styles.description} style={{ fontSize: '0.875rem' }}>
                            Join our newsletter to get latest updates and offers.
                        </p>
                        <div className={styles.inputGroup}>
                            <input type="email" placeholder="Your email address" className={styles.input} />
                            <button style={{ background: 'var(--primary)', color: 'white', padding: '8px 16px', borderRadius: 'var(--radius-full)' }} aria-label="Subscribe">
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
                    <p>Designed with ❤️ for Food Lovers</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
