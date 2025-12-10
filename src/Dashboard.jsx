import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Dashboard
 * - Central hub after login
 * - Shows stats, quick actions, and recent activity
 */
export default function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem("ehastakshar_user");
        if (stored) {
            setUser(JSON.parse(stored));
        } else {
            navigate("/login");
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("ehastakshar_user");
        navigate("/login");
    };

    if (!user) return null;

    const isAdmin = user.role === "admin";

    // Demo stats
    const stats = {
        pendingVerifications: 12,
        verifiedToday: 8,
        totalVerified: 847,
        forgeryAlerts: 3,
        activePartners: 5,
        pendingAdmins: 4,
    };

    const recentActivity = [
        { id: 1, type: "verified", user: "Sneha Reddy", document: "Property Deed", time: "10 min ago" },
        { id: 2, type: "pending", user: "Vikash Gupta", document: "Signature Verification", time: "25 min ago" },
        { id: 3, type: "forgery", user: "Rahul Sharma", document: "Bank Document", time: "1 hour ago" },
        { id: 4, type: "verified", user: "Priya Nair", document: "Agreement", time: "2 hours ago" },
        { id: 5, type: "pending", user: "Amit Kumar", document: "Legal Document", time: "3 hours ago" },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-white border-b sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link to="/" className="text-xl font-extrabold text-slate-900">EHASTAKSHAR</Link>
                        <nav className="hidden md:flex items-center gap-4">
                            <Link to="/dashboard" className="text-sm font-medium text-orange-600">Dashboard</Link>
                            <Link to="/verify" className="text-sm text-slate-600 hover:text-slate-900">Verify Documents</Link>
                            <Link to="/partners" className="text-sm text-slate-600 hover:text-slate-900">Partners</Link>
                            {isAdmin && (
                                <Link to="/admin/verification" className="text-sm text-slate-600 hover:text-slate-900">Admin Approvals</Link>
                            )}
                            <Link to="/forgery" className="text-sm text-slate-600 hover:text-slate-900">Forgery DB</Link>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <div className="text-sm font-medium">{user.name}</div>
                            <div className="text-xs text-slate-500 capitalize">{user.role}</div>
                        </div>
                        <button onClick={handleLogout} className="text-sm text-red-600 hover:underline">Logout</button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Welcome */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold">Welcome back, {user.name.split(" ")[0]}! 👋</h1>
                    <p className="text-slate-600 mt-1">Here's what's happening with your verifications today.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                    <StatCard
                        label="Pending"
                        value={stats.pendingVerifications}
                        color="text-orange-600"
                        bgColor="bg-orange-50"
                        link="/verify"
                    />
                    <StatCard
                        label="Verified Today"
                        value={stats.verifiedToday}
                        color="text-green-600"
                        bgColor="bg-green-50"
                    />
                    <StatCard
                        label="Total Verified"
                        value={stats.totalVerified}
                        color="text-blue-600"
                        bgColor="bg-blue-50"
                    />
                    <StatCard
                        label="Forgery Alerts"
                        value={stats.forgeryAlerts}
                        color="text-red-600"
                        bgColor="bg-red-50"
                        link="/forgery"
                    />
                    <StatCard
                        label="Active Partners"
                        value={stats.activePartners}
                        color="text-purple-600"
                        bgColor="bg-purple-50"
                        link="/partners"
                    />
                    {isAdmin && (
                        <StatCard
                            label="Pending Admins"
                            value={stats.pendingAdmins}
                            color="text-slate-600"
                            bgColor="bg-slate-100"
                            link="/admin/verification"
                        />
                    )}
                </div>

                {/* Quick Actions & Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Quick Actions */}
                    <div className="bg-white rounded-xl shadow p-6">
                        <h3 className="font-semibold mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <Link to="/verify" className="flex items-center gap-3 p-3 rounded-lg bg-orange-50 hover:bg-orange-100 transition">
                                <span className="text-xl">📋</span>
                                <div>
                                    <div className="font-medium text-sm">Verify Documents</div>
                                    <div className="text-xs text-slate-500">{stats.pendingVerifications} pending</div>
                                </div>
                            </Link>
                            <Link to="/partners" className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition">
                                <span className="text-xl">👥</span>
                                <div>
                                    <div className="font-medium text-sm">View Partners</div>
                                    <div className="text-xs text-slate-500">{stats.activePartners} active</div>
                                </div>
                            </Link>
                            <Link to="/forgery" className="flex items-center gap-3 p-3 rounded-lg bg-red-50 hover:bg-red-100 transition">
                                <span className="text-xl">⚠️</span>
                                <div>
                                    <div className="font-medium text-sm">Forgery Database</div>
                                    <div className="text-xs text-slate-500">{stats.forgeryAlerts} flagged</div>
                                </div>
                            </Link>
                            {isAdmin && (
                                <Link to="/admin/verification" className="flex items-center gap-3 p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition">
                                    <span className="text-xl">🔑</span>
                                    <div>
                                        <div className="font-medium text-sm">Admin Approvals</div>
                                        <div className="text-xs text-slate-500">{stats.pendingAdmins} waiting</div>
                                    </div>
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold">Recent Activity</h3>
                            <Link to="/verify" className="text-sm text-orange-600 hover:underline">View all</Link>
                        </div>
                        <div className="space-y-3">
                            {recentActivity.map(activity => (
                                <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                                    <div className="flex items-center gap-3">
                                        <span className={`w-2 h-2 rounded-full ${activity.type === "verified" ? "bg-green-500" :
                                                activity.type === "forgery" ? "bg-red-500" : "bg-orange-500"
                                            }`}></span>
                                        <div>
                                            <div className="font-medium text-sm">{activity.user}</div>
                                            <div className="text-xs text-slate-500">{activity.document}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`text-xs font-medium capitalize ${activity.type === "verified" ? "text-green-600" :
                                                activity.type === "forgery" ? "text-red-600" : "text-orange-600"
                                            }`}>
                                            {activity.type}
                                        </div>
                                        <div className="text-xs text-slate-400">{activity.time}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Verification Pipeline Overview */}
                <div className="mt-8 bg-white rounded-xl shadow p-6">
                    <h3 className="font-semibold mb-4">Verification Pipeline</h3>
                    <div className="flex items-center justify-between gap-4 overflow-x-auto py-4">
                        <PipelineStep label="Upload" count={15} color="bg-slate-200" />
                        <div className="text-slate-300">→</div>
                        <PipelineStep label="MAC Check" count={14} color="bg-blue-200" />
                        <div className="text-slate-300">→</div>
                        <PipelineStep label="Biometric" count={13} color="bg-purple-200" />
                        <div className="text-slate-300">→</div>
                        <PipelineStep label="ML Validation" count={12} color="bg-orange-200" />
                        <div className="text-slate-300">→</div>
                        <PipelineStep label="Manual Review" count={8} color="bg-yellow-200" />
                        <div className="text-slate-300">→</div>
                        <PipelineStep label="IPFS Storage" count={847} color="bg-green-200" active />
                    </div>
                </div>
            </main>
        </div>
    );
}

function StatCard({ label, value, color, bgColor, link }) {
    const content = (
        <div className={`${bgColor} rounded-xl p-4 transition hover:shadow-md`}>
            <div className={`text-2xl font-bold ${color}`}>{value}</div>
            <div className="text-sm text-slate-600 mt-1">{label}</div>
        </div>
    );

    return link ? <Link to={link}>{content}</Link> : content;
}

function PipelineStep({ label, count, color, active }) {
    return (
        <div className={`text-center min-w-[100px] ${active ? "scale-105" : ""}`}>
            <div className={`${color} rounded-lg py-3 px-4 ${active ? "ring-2 ring-green-500" : ""}`}>
                <div className="text-lg font-bold">{count}</div>
            </div>
            <div className="text-xs text-slate-600 mt-2">{label}</div>
        </div>
    );
}
