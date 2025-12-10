import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Login Page
 * - Admin and Partner authentication
 * - Demo mode: any email/password works
 */
export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("partner"); // partner or admin
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please enter email and password");
            return;
        }

        setLoading(true);

        // Demo: Simulate API call
        setTimeout(() => {
            setLoading(false);
            // Store demo session
            localStorage.setItem("ehastakshar_user", JSON.stringify({
                email,
                role,
                name: role === "admin" ? "Admin User" : "Partner User",
                loggedInAt: new Date().toISOString(),
            }));
            // Redirect to role-specific dashboard
            navigate(role === "admin" ? "/admin/dashboard" : "/partner/dashboard");
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-slate-100 flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link to="/" className="text-3xl font-extrabold text-slate-900">EHASTAKSHAR</Link>
                    <p className="text-slate-600 mt-2">Secure, verifiable signatures</p>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-xl font-bold text-center mb-6">Welcome Back</h2>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                        {/* Role Toggle */}
                        <div className="flex rounded-lg bg-slate-100 p-1">
                            <button
                                type="button"
                                onClick={() => setRole("partner")}
                                className={`flex-1 py-2 rounded-md text-sm font-medium transition ${role === "partner" ? "bg-white shadow text-orange-600" : "text-slate-600"
                                    }`}
                            >
                                Partner Login
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole("admin")}
                                className={`flex-1 py-2 rounded-md text-sm font-medium transition ${role === "admin" ? "bg-white shadow text-orange-600" : "text-slate-600"
                                    }`}
                            >
                                Admin Login
                            </button>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                placeholder="you@example.com"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                placeholder="••••••••"
                            />
                        </div>

                        {/* Remember & Forgot */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" className="rounded" />
                                <span className="text-slate-600">Remember me</span>
                            </label>
                            <a href="#" className="text-orange-600 hover:underline">Forgot password?</a>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 disabled:opacity-50 transition"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-6 flex items-center gap-4">
                        <div className="flex-1 h-px bg-slate-200"></div>
                        <span className="text-sm text-slate-400">or</span>
                        <div className="flex-1 h-px bg-slate-200"></div>
                    </div>

                    {/* Register Link */}
                    <div className="text-center text-sm text-slate-600">
                        Don't have an account?{" "}
                        <Link to="/register" className="text-orange-600 font-medium hover:underline">
                            Register as Partner
                        </Link>
                    </div>
                </div>

                {/* Demo Note */}
                <div className="mt-6 text-center text-xs text-slate-500">
                    <p>Demo Mode: Use any email and password to login</p>
                </div>
            </div>
        </div>
    );
}
