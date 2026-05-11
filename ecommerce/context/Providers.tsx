"use client";

import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./AuthContext";
import { I18nProvider } from "./I18nContext";
import { CartProvider } from "./CartContext";

const Providers = ({ children }: { children: React.ReactNode }) => {
	return (
		<I18nProvider>
			<AuthProvider>
				<CartProvider>
				<Toaster
					position="top-right"
					toastOptions={{
						duration: 3000,
						style: {
							background: "#16161e",
							color: "#f0f0ff",
							border: "1px solid rgba(108, 99, 255, 0.2)",
							borderRadius: "12px",
							padding: "12px 16px",
							fontSize: "0.9rem",
						},
					}}
				/>
				{children}
				</CartProvider>
			</AuthProvider>
		</I18nProvider>
	);
};
export default Providers;
