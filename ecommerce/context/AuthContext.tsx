"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export interface TelegramUser {
	id: number;
	first_name?: string;
	last_name?: string;
	username?: string;
	photo_url?: string;
}

interface AuthContextType {
	user: TelegramUser | null;
	token: string | null;
	isLoading: boolean;
	isMiniApp: boolean;
	login: (user: TelegramUser, token: string) => void;
	logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
	user: null,
	token: null,
	isLoading: true,
	isMiniApp: false,
	login: () => {},
	logout: () => {},
});

const API_BASE = process.env.NEXT_PUBLIC_MIXARO_API_URL || "http://localhost:9090";

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<TelegramUser | null>(null);
	const [token, setToken] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isMiniApp, setIsMiniApp] = useState(false);

	// Restore session from localStorage
	useEffect(() => {
		try {
			const storedToken = localStorage.getItem("mixaro_token");
			const storedUser = localStorage.getItem("mixaro_user");
			if (storedToken && storedUser) {
				setToken(storedToken);
				setUser(JSON.parse(storedUser));
			}
		} catch {}
		setIsLoading(false);
	}, []);

	// Auto-auth via Telegram Mini App
	useEffect(() => {
		const tg = (window as any).Telegram?.WebApp;
		if (!tg) return;

		tg.ready();
		tg.expand();

		const initData = tg.initData;
		if (!initData) return;

		setIsMiniApp(true);

		// Authenticate with backend
		fetch(`${API_BASE}/api/auth/telegram-miniapp`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ initData }),
		})
			.then((r) => r.json())
			.then((data) => {
				if (data.token && data.user) {
					login(data.user, data.token);
				}
			})
			.catch(() => {});
	}, []);

	const login = useCallback((userData: TelegramUser, authToken: string) => {
		setUser(userData);
		setToken(authToken);
		try {
			localStorage.setItem("mixaro_token", authToken);
			localStorage.setItem("mixaro_user", JSON.stringify(userData));
		} catch {}
	}, []);

	const logout = useCallback(() => {
		setUser(null);
		setToken(null);
		try {
			localStorage.removeItem("mixaro_token");
			localStorage.removeItem("mixaro_user");
		} catch {}
	}, []);

	return (
		<AuthContext.Provider value={{ user, token, isLoading, isMiniApp, login, logout }}>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth() {
	return useContext(AuthContext);
}
