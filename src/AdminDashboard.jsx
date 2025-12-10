import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Admin Dashboard
 * - For system admins who approve partner registrations
 * - Focus: Partner approvals, system overview, all partners management
 */
export default function AdminDashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem("ehastakshar_user");
        if (stored) {
            const userData = JSON.parse(stored);
            if (userData.role !== "admin") {
                navigate("/partner/dashboard");
                return;
            }
            setUser(userData);
        } else {
            navigate("/login");
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("ehastakshar_user");
        navigate("/login");
    };

    if (!user) return null;

    // Demo stats for admin
    const stats = {
        pendingPartners: 5,
        activePartners: 12,
        totalDocuments: 1847,
        verifiedToday: 45,
        forgeryAlerts: 3,
        systemHealth: "Good",
    };

    const pendingPartners = [
        { id: "v001", orgName: "TechCorp Solutions Pvt Ltd", fullName: "Rajesh Kumar", submittedAt: "2024-12-08T10:30:00Z", verificationLevel: "full" },
        { id: "v002", orgName: "FinServe Bank", fullName: "Priya Sharma", submittedAt: "2024-12-07T14:15:00Z", verificationLevel: "standard" },
        { id: "v003", orgName: "GreenEnergy Ltd", fullName: "Amit Patel", submittedAt: "2024-12-06T09:45:00Z", verificationLevel: "basic" },
    ];

    const recentActivity = [
        { id: 1, action: "Partner approved", target: "SecureSign Corp", by: "Admin", time: "2 hours ago" },
        { id: 2, action: "Partner rejected", target: "Fake Corp", by: "Admin", time: "5 hours ago" },
        { id: 3, action: "Forgery flagged", target: "Rahul Sharma", by: "System", time: "6 hours ago" },
        { id: 4, action: "Partner approved", target: "DigiAuth Solutions", by: "Admin", time: "1 day ago" },
    ];

    const topPartners = [
        { name: "Meera Krishnan", org: "DigiAuth", verified: 528, rate: "92%" },
        { name: "Divya Reddy", org: "AuthentiCert", verified: 721, rate: "96%" },
        { name: "Karan Joshi", org: "TrustMark", verified: 312, rate: "89%" },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-slate-900 text-white sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link to="/" className="text-xl font-extrabold">EHASTAKSHAR</Link>
                        <span className="px-2 py-1 bg-purple-600 text-xs rounded font-medium">Admin Portal</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-4">
                        <Link to="/admin/dashboard" className="text-sm font-medium text-orange-400">Dashboard</Link>
                        <Link to="/admin/verification" className="text-sm text-slate-300 hover:text-white">Partner Approvals</Link>
                        <Link to="/partners" className="text-sm text-slate-300 hover:text-white">All Partners</Link>
                        <Link to="/forgery" className="text-sm text-slate-300 hover:text-white">Forgery DB</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <div className="text-sm font-medium">{user.name}</div>
                            <div className="text-xs text-slate-400">Administrator</div>
                        </div>
                        <button onClick={handleLogout} className="text-sm text-red-400 hover:underline">Logout</button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Welcome */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                    <p className="text-slate-600 mt-1">System overview and partner management</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
                    <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500">
                        <div className="text-2xl font-bold text-purple-600">{stats.pendingPartners}</div>
                        <div className="text-sm text-slate-600">Pending Partners</div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-4">
                        <div className="text-2xl font-bold text-blue-600">{stats.activePartners}</div>
                        <div className="text-sm text-slate-600">Active Partners</div>
                    </div>
                    <div className="bg-green-50 rounded-xl p-4">
                        <div className="text-2xl font-bold text-green-600">{stats.totalDocuments}</div>
                        <div className="text-sm text-slate-600">Total Documents</div>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-4">
                        <div className="text-2xl font-bold text-orange-600">{stats.verifiedToday}</div>
                        <div className="text-sm text-slate-600">Verified Today</div>
                    </div>
                    <div className="bg-red-50 rounded-xl p-4">
                        <div className="text-2xl font-bold text-red-600">{stats.forgeryAlerts}</div>
                        <div className="text-sm text-slate-600">Forgery Alerts</div>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-4">
                        <div className="text-lg font-bold text-emerald-600">✓ {stats.systemHealth}</div>
                        <div className="text-sm text-slate-600">System Health</div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Pending Partner Approvals */}
                    <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-lg">🔑 Pending Partner Approvals</h3>
                            <Link to="/admin/verification" className="text-sm text-purple-600 hover:underline">View all →</Link>
                        </div>
                        <div className="space-y-3">
                            {pendingPartners.map(partner => (
                                <div key={partner.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                                    <div>
                                        <div className="font-medium">{partner.orgName}</div>
                                        <div className="text-sm text-slate-500">{partner.fullName}</div>
                                        <div className="text-xs text-slate-400 mt-1">Submitted: {new Date(partner.submittedAt).toLocaleDateString()}</div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded">{partner.verificationLevel}</span>
                                        <Link to={`/admin/verification/${partner.id}`} className="px-4 py-2 bg-purple-600 text-white rounded text-sm hover:bg-purple-700">
                                            Review
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* System Activity */}
                    <div className="bg-white rounded-xl shadow p-6">
                        <h3 className="font-semibold text-lg mb-4">📊 Recent System Activity</h3>
                        <div className="space-y-3">
                            {recentActivity.map(item => (
                                <div key={item.id} className="p-3 bg-slate-50 rounded-lg">
                                    <div className="font-medium text-sm">{item.action}</div>
                                    <div className="text-xs text-slate-500">{item.target}</div>
                                    <div className="text-xs text-slate-400 mt-1">{item.by} • {item.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Top Partners & Quick Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                    {/* Top Partners */}
                    <div className="bg-white rounded-xl shadow p-6">
                        <h3 className="font-semibold text-lg mb-4">🏆 Top Performing Partners</h3>
                        <div className="space-y-3">
                            {topPartners.map((partner, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <span className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-white flex items-center justify-center font-bold text-sm">
                                            {i + 1}
                                        </span>
                                        <div>
                                            <div className="font-medium text-sm">{partner.name}</div>
                                            <div className="text-xs text-slate-500">{partner.org}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-semibold text-sm">{partner.verified}</div>
                                        <div className="text-xs text-green-600">{partner.rate} approval</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Link to="/partners" className="block text-center text-sm text-purple-600 hover:underline mt-4">
                            View all partners →
                        </Link>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white rounded-xl shadow p-6">
                        <h3 className="font-semibold text-lg mb-4">⚡ Quick Actions</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <Link to="/admin/verification" className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition text-center">
                                <div className="text-2xl mb-2">🔑</div>
                                <div className="text-sm font-medium">Partner Approvals</div>
                                <div className="text-xs text-slate-500">{stats.pendingPartners} pending</div>
                            </Link>
                            <Link to="/partners" className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition text-center">
                                <div className="text-2xl mb-2">👥</div>
                                <div className="text-sm font-medium">Manage Partners</div>
                                <div className="text-xs text-slate-500">{stats.activePartners} active</div>
                            </Link>
                            <Link to="/forgery" className="p-4 bg-red-50 rounded-lg hover:bg-red-100 transition text-center">
                                <div className="text-2xl mb-2">⚠️</div>
                                <div className="text-sm font-medium">Forgery Database</div>
                                <div className="text-xs text-slate-500">{stats.forgeryAlerts} alerts</div>
                            </Link>
                            <Link to="/verify" className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition text-center">
                                <div className="text-2xl mb-2">📋</div>
                                <div className="text-sm font-medium">All Documents</div>
                                <div className="text-xs text-slate-500">{stats.verifiedToday} today</div>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
