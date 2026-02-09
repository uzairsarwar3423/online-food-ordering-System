'use client';

import { ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    useAuth(); // Initialize auth listener
    return <>{children}</>;
};
