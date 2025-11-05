import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import api from '../utils/api';

interface User {
	id: string;
	username: string;
	email: string;
	role: 'member' | 'manager';
}

interface AuthContextType {
	user: User | null;
	token: string | null;
	login: (email: string, password: string) => Promise<void>;
	register: (username: string, email: string, password: string, role?: string) => Promise<void>;
	logout: () => void;
	loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error('useAuth must be used within an AuthProvider');
	}
	return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [user, setUser] = useState<User | null>(null);
	const [token, setToken] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const storedToken = localStorage.getItem('token');
		const storedUser = localStorage.getItem('user');

		if (storedToken && storedUser) {
			setToken(storedToken);
			setUser(JSON.parse(storedUser));
			api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
		}
		setLoading(false);
	}, []);

	const login = async (email: string, password: string) => {
		try {
			const response = await api.post('/auth/login', { email, password });
			const { token: newToken, user: newUser } = response.data;

			setToken(newToken);
			setUser(newUser);
			localStorage.setItem('token', newToken);
			localStorage.setItem('user', JSON.stringify(newUser));
			api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
		} catch (error: any) {
			throw new Error(error.response?.data?.message || 'Login failed');
		}
	};

	const register = async (
		username: string,
		email: string,
		password: string,
		role?: string
	) => {
		try {
			const response = await api.post('/auth/register', {
				username,
				email,
				password,
				role,
			});
			const { token: newToken, user: newUser } = response.data;

			setToken(newToken);
			setUser(newUser);
			localStorage.setItem('token', newToken);
			localStorage.setItem('user', JSON.stringify(newUser));
			api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
		} catch (error: any) {
			throw new Error(error.response?.data?.message || 'Registration failed');
		}
	};

	const logout = () => {
		setToken(null);
		setUser(null);
		localStorage.removeItem('token');
		localStorage.removeItem('user');
		delete api.defaults.headers.common['Authorization'];
	};

	return (
		<AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
			{children}
		</AuthContext.Provider>
	);
};

