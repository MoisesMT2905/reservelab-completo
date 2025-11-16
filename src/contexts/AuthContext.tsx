import React, { createContext, useContext, useEffect, useState } from 'react';
import { localAuth, User } from '../auth/localAuth';

interface AuthContextType {
    user: User | null;
    userRole: 'student' | 'admin' | null;
    loading: boolean;
    login: (email: string) => Promise<void>;
    register: (email: string, name: string, role: 'student' | 'admin') => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [userRole, setUserRole] = useState<'student' | 'admin' | null>(null);
    const [loading, setLoading] = useState(true);

    // Al cargar la app, verificar si hay usuario en memoria
    useEffect(() => {
        const currentUser = localAuth.getCurrentUser();
        if (currentUser) {
            setUser(currentUser);
            setUserRole(currentUser.role);
        }
        setLoading(false);
    }, []);

    const login = async (email: string) => {
        setLoading(true);
        try {
            const user = await localAuth.login(email);
            setUser(user);
            setUserRole(user.role);
        } catch (error: any) {
            throw new Error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const register = async (email: string, name: string, role: 'student' | 'admin') => {
        setLoading(true);
        try {
            const user = await localAuth.register(email, name, role);
            setUser(user);
            setUserRole(user.role);
        } catch (error: any) {
            throw new Error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            await localAuth.logout();
            setUser(null);
            setUserRole(null);
        } catch (error: any) {
            throw new Error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const value = {
        user,
        userRole,
        loading,
        login,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
