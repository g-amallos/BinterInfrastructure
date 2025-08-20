"use client";

import { useState } from "react";
import { useAuth } from "../Providers/AuthProvider";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);
        if (!email || !password) {
            setError("Please fill out all required fields.");
            setIsLoading(false);
            return;
        }

        try {
            const result = await login(email, password);

            if (result && !result.success) {
                setError(result.message || "Login failed");
            }
        } catch (error) {
            setError("An unexpected error occurred");
            console.error("Login error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4 transition-all ease-in-out duration-200">
            <form
                noValidate
                onSubmit={handleSubmit}
                className="bg-bg2 shadow-login-dark dark:shadow-login rounded-2xl p-8 w-full max-w-sm space-y-6 transition-all ease-in-out duration-200"
            >   <div className="flex flex-col items-center">
                    <h2 className="text-2xl font-bold text-center text-fg1 transition-all ease-in-out duration-200">Are you an Admin?</h2>
                    <p className="text-sm text-center text-gray-700 dark:text-gray-300 transition-all ease-in-out duration-200">Log into the Binter Admin Dashboard</p>
                </div>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                    className="w-full px-4 py-2 text-fg2 placeholder-gray-400 dark:placeholder-gray-600 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand caret-brand disabled:opacity-50 transition-all ease-in-out duration-200"
                />
                <div className="relative w-full">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={isLoading}
                        className="w-full px-4 py-2 text-fg2 placeholder-gray-400 dark:placeholder-gray-600 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand caret-brand disabled:opacity-50 transition-all ease-in-out duration-200"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 dark:text-gray-300 hover:text-brand focus:outline-none focus:cursor-pointer transition-all ease-in-out duration-200"
                        tabIndex={-1}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        <div className="relative w-5 h-5 hover:cursor-pointer">
                            <Eye
                                size={20}
                                className={`absolute top-0 left-0 transition-opacity duration-300 ease-in-out ${showPassword ? "opacity-0 scale-90" : "opacity-100 scale-100"}`}
                            />
                            <EyeOff
                              size={20}
                              className={`absolute top-0 left-0 transition-opacity duration-300 ease-in-out ${showPassword ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
                            />
                        </div>
                    </button>
                </div>
                {error && <p className="text-brand text-sm text-center">{error}</p>}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full hover:cursor-pointer bg-brand text-white py-2 rounded-lg hover:opacity-80 disabled:opacity-50 transition-all ease-in-out duration-200"
                >
                    {isLoading ? "Logging in..." : "Log in"}
                </button>
            </form>
        </div>
    );
}
