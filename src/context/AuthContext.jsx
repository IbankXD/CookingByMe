import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const initialUsers = [
    {
        id: 1,
        username: "admin",
        password: "admin123",
        email: "admin@recipe.com",
        phone: "081-234-5678",
        role: "admin",
    },
    {
        id: 2,
        username: "member1",
        password: "member123",
        email: "member1@recipe.com",
        phone: "081-234-5679",
        role: "member",
    },
];

export function AuthProvider({ children }) {
    const [users, setUsers] = useState(() => {
        try {
            const saved = localStorage.getItem('recipeUsers');
            return saved ? JSON.parse(saved) : initialUsers;
        } catch {
            return initialUsers;
        }
    });

    const [currentUser, setCurrentUser] = useState(() => {
        try {
            const saved = localStorage.getItem('recipeCurrentUser');
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        localStorage.setItem('recipeUsers', JSON.stringify(users));
    }, [users]);

    useEffect(() => {
        if (currentUser) {
            localStorage.setItem('recipeCurrentUser', JSON.stringify(currentUser));
        } else {
            localStorage.removeItem('recipeCurrentUser');
        }
    }, [currentUser]);

    const login = (username, password) => {
        const user = users.find(
            (u) => u.username === username && u.password === password
        );
        if (user) {
            setCurrentUser(user);
            return { success: true };
        }
        return { success: false, message: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' };
    };

    const register = (userData) => {
        const isExist = users.find(
            (u) => u.username === userData.username || u.email === userData.email
        );
        if (isExist) {
            return { success: false, message: 'ชื่อผู้ใช้หรืออีเมลนี้มีผู้ใช้งานแล้ว' };
        }

        const newUser = {
            id: Date.now(),
            ...userData,
            role: "member",
        };
        setUsers(prev => [...prev, newUser]);
        return { success: true };
    };

    const logout = () => {
        setCurrentUser(null);
    };

    return (
        <AuthContext.Provider value={{ currentUser, users, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
