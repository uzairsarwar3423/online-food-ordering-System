import React from 'react';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    icon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({ label, error, icon, ...props }) => {
    return (
        <div className={styles.container}>
            <div className={styles.inputWrapper}>
                {icon && <div className={styles.icon}>{icon}</div>}
                <input
                    className={`${styles.input} ${icon ? styles.withIcon : ''} ${error ? styles.errorInput : ''}`}
                    placeholder=" "
                    {...props}
                />
                <label className={styles.label}>{label}</label>
            </div>
            {error && <span className={styles.errorMessage}>{error}</span>}
        </div>
    );
};

export default Input;
