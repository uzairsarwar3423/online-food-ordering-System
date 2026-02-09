import React from 'react';

interface SectionHeaderProps {
    title: string;
    highlight?: string;
    subtitle?: string;
    align?: 'left' | 'center' | 'right';
    className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
    title,
    highlight,
    subtitle,
    align = 'center',
    className = ''
}) => {
    return (
        <div className={className} style={{ textAlign: align, marginBottom: '48px' }}>
            <h2 style={{
                fontSize: '2.5rem',
                fontWeight: 800,
                marginBottom: '16px',
                fontFamily: 'var(--font-outfit)'
            }}>
                {title} {highlight && <span style={{ color: 'var(--primary)' }}>{highlight}</span>}
            </h2>
            {subtitle && (
                <p style={{
                    color: 'var(--text-dim)',
                    fontSize: '1.1rem',
                    maxWidth: '600px',
                    margin: align === 'center' ? '0 auto' : '0'
                }}>
                    {subtitle}
                </p>
            )}
        </div>
    );
};

export default SectionHeader;
