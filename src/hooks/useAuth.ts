'use client';

import { useEffect } from 'react';
import { authService } from '@/services/authService';
import { useUserStore } from '@/store/useUserStore';

export const useAuth = () => {
    const setUser = useUserStore((state) => state.setUser);

    useEffect(() => {
        const unsubscribe = authService.onAuthStateChanged((firebaseUser) => {
            if (firebaseUser) {
                setUser({
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    displayName: firebaseUser.displayName,
                    photoURL: firebaseUser.photoURL,
                });
            } else {
                setUser(null);
            }
        });

        return () => unsubscribe();
    }, [setUser]);

    return {
        login: authService.login,
        signUp: authService.signUp,
        signInWithGoogle: authService.signInWithGoogle,
        logout: authService.logout,
    };
};
