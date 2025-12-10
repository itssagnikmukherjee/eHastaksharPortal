import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Partner Dashboard
 * - For verified partners who verify user documents
 * - Focus: Document verification queue, their activity, stats
 */
export default function PartnerDashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem("ehastakshar_user");
        if (stored) {
            const userData = JSON.parse(stored);
            if (userData.role !== "partner") {
                navigate("/admin/dashboard");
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

    // Demo stats for partner
    const stats = {
        myQueue: 8,
        verifiedToday: 5,
        totalVerified: 127,
        pendingReview: 3,
        forgeryFlagged: 1,
    };

    const myQueue = [
        { id: "ud001", userName: "Vikash Gupta", documentType: "Signature Verification", uploadedAt: "2024-12-09T10:30:00Z", priority: "normal" },
        { id: "ud002", userName: "Priya Nair", documentType: "Document + Signature", uploadedAt: "2024-12-09T09:15:00Z", priority: "high" },
        { id: "ud006", userName: "Kavitha Menon", documentType: "Signature + Fingerprint", uploadedAt: "2024-12-08T18:30:00Z", priority: "normal" },
        { id: "ud005", userName: "Amit Kumar", documentType: "Document Verification", uploadedAt: "2024-12-09T06:00:00Z", priority: "low" },
    ];

    const recentVerifications = [
        { id: 1, userName: "Sneha Reddy", status: "approved", time: "10 min ago" },
        { id: 2, userName: "Rahul Sharma", status: "flagged", time: "25 min ago" },
        { id: 3, userName: "Meera Krishnan", status: "approved", time: "1 hour ago" },
        { id: 4, userName: "Karan Joshi", status: "approved", time: "2 hours ago" },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-white border-b sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link to="/" className="text-xl font-extrabold text-slate-900">EHASTAKSHAR</Link>
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">Partner Portal</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-4">
                        <Link to="/partner/dashboard" className="text-sm font-medium text-orange-600">Dashboard</Link>
                        <Link to="/verify" className="text-sm text-slate-600 hover:text-slate-900">Verify Documents</Link>
                        <Link to="/forgery" className="text-sm text-slate-600 hover:text-slate-900">Forgery DB</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <div className="text-sm font-medium">{user.name}</div>
                            <div className="text-xs text-slate-500">Partner</div>
                        </div>
                        <button onClick={handleLogout} className="text-sm text-red-600 hover:underline">Logout</button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Welcome */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold">Welcome, {user.name.split(" ")[0]}! 👋</h1>
                    <p className="text-slate-600 mt-1">You have <span className="font-semibold text-orange-600">{stats.myQueue} documents</span> waiting for verification.</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                    <div className="bg-orange-50 rounded-xl p-4">
                        <div className="text-2xl font-bold text-orange-600">{stats.myQueue}</div>
                        <div className="text-sm text-slate-600">My Queue</div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-4">
                        <div className="text-2xl font-bold text-blue-600">{stats.pendingReview}</div>
                        <div className="text-sm text-slate-600">Pending Review</div>
                    </div>
                    <div className="bg-green-50 rounded-xl p-4">
                        <div className="text-2xl font-bold text-green-600">{stats.verifiedToday}</div>
                        <div className="text-sm text-slate-600">Verified Today</div>
                    </div>
                    <div className="bg-slate-100 rounded-xl p-4">
                        <div className="text-2xl font-bold text-slate-700">{stats.totalVerified}</div>
                        <div className="text-sm text-slate-600">Total Verified</div>
                    </div>
                    <div className="bg-red-50 rounded-xl p-4">
                        <div className="text-2xl font-bold text-red-600">{stats.forgeryFlagged}</div>
                        <div className="text-sm text-slate-600">Flagged Today</div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* My Queue */}
                    <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-lg">📋 My Verification Queue</h3>
                            <Link to="/verify" className="text-sm text-orange-600 hover:underline">View all →</Link>
                        </div>
                        <div className="space-y-3">
                            {myQueue.map(doc => (
                                <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition">
                                    <div>
                                        <div className="font-medium">{doc.userName}</div>
                                        <div className="text-sm text-slate-500">{doc.documentType}</div>
                                        <div className="text-xs text-slate-400 mt-1">{new Date(doc.uploadedAt).toLocaleString()}</div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        {doc.priority === "high" && (
                                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">High Priority</span>
                                        )}
                                        <Link to={`/verify/${doc.id}`} className="px-4 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600">
                                            Verify
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white rounded-xl shadow p-6">
                        <h3 className="font-semibold text-lg mb-4">🕐 My Recent Activity</h3>
                        <div className="space-y-3">
                            {recentVerifications.map(item => (
                                <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <div>
                                        <div className="font-medium text-sm">{item.userName}</div>
                                        <div className="text-xs text-slate-400">{item.time}</div>
                                    </div>
                                    <span className={`text-xs font-medium px-2 py-1 rounded ${item.status === "approved" ? "bg-green-100 text-green-700" :
                                            item.status === "flagged" ? "bg-red-100 text-red-700" : "bg-slate-100"
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Stats Bar */}
                <div className="mt-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold text-lg">Your Performance This Week</h3>
                            <p className="text-orange-100 text-sm mt-1">Keep up the great work!</p>
                        </div>
                        <div className="flex gap-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold">32</div>
                                <div className="text-xs text-orange-100">Documents</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold">94%</div>
                                <div className="text-xs text-orange-100">Approval Rate</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold">1.8h</div>
                                <div className="text-xs text-orange-100">Avg Response</div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
