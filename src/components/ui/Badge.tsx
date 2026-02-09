import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary', className = '' }) => {
    const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300';

    // Mapping variants to styles using our CSS variables
    const variantStyles = {
        primary: {
            background: 'var(--primary)',
            color: 'white',
            boxShadow: 'var(--shadow-glow)'
        },
        secondary: {
            background: 'var(--secondary)',
            color: 'var(--bg-main)',
        },
        outline: {
            background: 'transparent',
            border: '1px solid var(--primary)',
            color: 'var(--primary)',
        },
        ghost: {
            background: 'rgba(255, 255, 255, 0.1)',
            color: 'var(--text-dim)',
        }
    };

    const currentStyle = variantStyles[variant];

    return (
        <span
            className={`${className}`}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '0.7rem',
                fontWeight: 800,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                ...currentStyle
            }}
        >
            {children}
        </span>
    );
};

export default Badge;
