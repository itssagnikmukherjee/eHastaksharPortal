import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Demo forgery cases
const DEMO_FORGERY_CASES = [
    {
        id: "fg001",
        userName: "Rahul Sharma",
        email: "rahul.sharma@yahoo.com",
        phone: "+91 76543 21098",
        documentType: "Signature Verification",
        flaggedAt: "2024-12-09T08:44:30Z",
        uploadedAt: "2024-12-09T08:42:15Z",
        location: "Bangalore, India",
        riskLevel: "high",
        status: "under_investigation",
        reasons: [
            "Face match score below threshold: 42%",
            "Signature confidence below threshold: 34%",
            "Document authenticity check failed: 28%",
        ],
        metadata: {
            ip: "49.206.12.88",
            mac: "00:1B:44:11:3A:B7",
            device: "Xiaomi Redmi Note 12",
        },
        investigatedBy: null,
        notes: [],
    },
    {
        id: "fg002",
        userName: "Unknown User",
        email: "fake.email@tempmail.com",
        phone: "+91 00000 00000",
        documentType: "Bank Document",
        flaggedAt: "2024-12-08T14:20:00Z",
        uploadedAt: "2024-12-08T14:15:00Z",
        location: "VPN Detected",
        riskLevel: "critical",
        status: "confirmed_forgery",
        reasons: [
            "VPN/Proxy detected - real location hidden",
            "Face match failed completely: 12%",
            "Signature pattern: Known forgery template",
            "MAC address: Previously flagged device",
        ],
        metadata: {
            ip: "185.107.56.78 (VPN)",
            mac: "00:00:00:00:00:00",
            device: "Unknown Device",
        },
        investigatedBy: "Ananya Mehta",
        notes: [
            { by: "Ananya Mehta", at: "2024-12-08T15:00:00Z", text: "Confirmed as forgery. Same device and pattern used in 3 previous attempts." },
            { by: "System", at: "2024-12-08T15:01:00Z", text: "Device and IP added to blocklist." },
        ],
    },
    {
        id: "fg003",
        userName: "Suspicious Actor",
        email: "actor123@gmail.com",
        phone: "+91 98765 12345",
        documentType: "Property Deed",
        flaggedAt: "2024-12-07T11:30:00Z",
        uploadedAt: "2024-12-07T11:25:00Z",
        location: "Delhi, India",
        riskLevel: "medium",
        status: "cleared",
        reasons: [
            "Face match slightly below threshold: 68%",
            "Different device than registered",
        ],
        metadata: {
            ip: "103.45.67.89",
            mac: "A4:5E:60:C8:0B:99",
            device: "OnePlus 8T",
        },
        investigatedBy: "Karan Joshi",
        notes: [
            { by: "Karan Joshi", at: "2024-12-07T12:00:00Z", text: "Manual review completed. User was wearing glasses in selfie. Identity confirmed via video call." },
            { by: "System", at: "2024-12-07T12:01:00Z", text: "Marked as false positive. Document approved." },
        ],
    },
    {
        id: "fg004",
        userName: "Amit Dubey",
        email: "amit.dubey@outlook.com",
        phone: "+91 87654 00000",
        documentType: "Affidavit",
        flaggedAt: "2024-12-06T09:15:00Z",
        uploadedAt: "2024-12-06T09:10:00Z",
        location: "Chennai, India",
        riskLevel: "high",
        status: "under_investigation",
        reasons: [
            "Signature doesn't match registered pattern: 45%",
            "Multiple failed attempts from same IP",
            "Time gap between photo and signature suspicious",
        ],
        metadata: {
            ip: "59.97.44.163",
            mac: "3C:5A:B4:12:FF:E9",
            device: "Vivo Y21",
        },
        investigatedBy: null,
        notes: [],
    },
];

const getRiskBadge = (level) => {
    switch (level) {
        case "critical": return { color: "bg-red-600 text-white", text: "CRITICAL" };
        case "high": return { color: "bg-red-100 text-red-700", text: "HIGH RISK" };
        case "medium": return { color: "bg-yellow-100 text-yellow-700", text: "MEDIUM" };
        case "low": return { color: "bg-slate-100 text-slate-700", text: "LOW" };
        default: return { color: "bg-slate-100", text: level };
    }
};

const getStatusBadge = (status) => {
    switch (status) {
        case "under_investigation": return { color: "bg-orange-100 text-orange-700", text: "Under Investigation" };
        case "confirmed_forgery": return { color: "bg-red-100 text-red-700", text: "Confirmed Forgery" };
        case "cleared": return { color: "bg-green-100 text-green-700", text: "Cleared" };
        default: return { color: "bg-slate-100", text: status };
    }
};

/**
 * ForgeryDatabase
 * - Shows all flagged forgery cases
 * - Can filter by status and risk level
 */
export default function ForgeryDatabase() {
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const [expandedId, setExpandedId] = useState(null);

    useEffect(() => {
        setTimeout(() => {
            setCases(DEMO_FORGERY_CASES);
            setLoading(false);
        }, 500);
    }, []);

    const filteredCases = cases.filter(c => {
        if (filter === "all") return true;
        return c.status === filter;
    });

    const stats = {
        total: cases.length,
        underInvestigation: cases.filter(c => c.status === "under_investigation").length,
        confirmed: cases.filter(c => c.status === "confirmed_forgery").length,
        cleared: cases.filter(c => c.status === "cleared").length,
        critical: cases.filter(c => c.riskLevel === "critical").length,
    };

    if (loading) return <div className="p-6">Loading forgery database...</div>;

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-red-700">⚠️ Forgery Database</h2>
                    <p className="text-slate-600 text-sm mt-1">Flagged cases and confirmed forgeries</p>
                </div>
                <Link to="/dashboard" className="text-sm text-blue-600 hover:underline">← Back to Dashboard</Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Total Flagged</div>
                    <div className="text-2xl font-bold text-slate-800">{stats.total}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4 border-l-4 border-orange-500">
                    <div className="text-sm text-slate-500">Under Investigation</div>
                    <div className="text-2xl font-bold text-orange-600">{stats.underInvestigation}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
                    <div className="text-sm text-slate-500">Confirmed Forgery</div>
                    <div className="text-2xl font-bold text-red-600">{stats.confirmed}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
                    <div className="text-sm text-slate-500">Cleared</div>
                    <div className="text-2xl font-bold text-green-600">{stats.cleared}</div>
                </div>
                <div className="bg-red-50 rounded-lg shadow p-4">
                    <div className="text-sm text-red-600">Critical Risk</div>
                    <div className="text-2xl font-bold text-red-700">{stats.critical}</div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-4 flex-wrap">
                {[
                    { key: "all", label: "All Cases" },
                    { key: "under_investigation", label: "Under Investigation" },
                    { key: "confirmed_forgery", label: "Confirmed Forgery" },
                    { key: "cleared", label: "Cleared" },
                ].map(f => (
                    <button
                        key={f.key}
                        onClick={() => setFilter(f.key)}
                        className={`px-4 py-2 rounded-lg text-sm ${filter === f.key ? "bg-red-600 text-white" : "bg-slate-100 hover:bg-slate-200"}`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Cases List */}
            <div className="space-y-4">
                {filteredCases.map(fcase => {
                    const riskBadge = getRiskBadge(fcase.riskLevel);
                    const statusBadge = getStatusBadge(fcase.status);
                    const isExpanded = expandedId === fcase.id;

                    return (
                        <div
                            key={fcase.id}
                            className={`bg-white rounded-lg shadow overflow-hidden ${fcase.riskLevel === "critical" ? "border-l-4 border-red-600" :
                                    fcase.riskLevel === "high" ? "border-l-4 border-red-400" : ""
                                }`}
                        >
                            {/* Main row */}
                            <div
                                className="p-4 cursor-pointer hover:bg-slate-50"
                                onClick={() => setExpandedId(isExpanded ? null : fcase.id)}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3">
                                            <span className="font-semibold text-lg">{fcase.userName}</span>
                                            <span className={`px-2 py-0.5 rounded text-xs font-bold ${riskBadge.color}`}>
                                                {riskBadge.text}
                                            </span>
                                            <span className={`px-2 py-0.5 rounded text-xs ${statusBadge.color}`}>
                                                {statusBadge.text}
                                            </span>
                                        </div>
                                        <div className="text-sm text-slate-600 mt-1">{fcase.email} • {fcase.documentType}</div>
                                        <div className="text-xs text-slate-500 mt-1">
                                            📍 {fcase.location} • Flagged: {new Date(fcase.flaggedAt).toLocaleString()}
                                        </div>
                                    </div>
                                    <div className="text-slate-400">
                                        {isExpanded ? "▲" : "▼"}
                                    </div>
                                </div>

                                {/* Reasons preview */}
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {fcase.reasons.slice(0, 2).map((reason, i) => (
                                        <span key={i} className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded">
                                            {reason.length > 40 ? reason.substring(0, 40) + "..." : reason}
                                        </span>
                                    ))}
                                    {fcase.reasons.length > 2 && (
                                        <span className="text-xs text-slate-500">+{fcase.reasons.length - 2} more</span>
                                    )}
                                </div>
                            </div>

                            {/* Expanded details */}
                            {isExpanded && (
                                <div className="border-t bg-slate-50 p-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Reasons */}
                                        <div>
                                            <h4 className="font-medium text-sm text-slate-700 mb-2">Detection Reasons</h4>
                                            <ul className="space-y-2">
                                                {fcase.reasons.map((reason, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-sm">
                                                        <span className="text-red-500">✗</span>
                                                        <span>{reason}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Device Info */}
                                        <div>
                                            <h4 className="font-medium text-sm text-slate-700 mb-2">Device Metadata</h4>
                                            <div className="space-y-1 text-sm">
                                                <div><span className="text-slate-500">IP:</span> <span className="font-mono">{fcase.metadata.ip}</span></div>
                                                <div><span className="text-slate-500">MAC:</span> <span className="font-mono">{fcase.metadata.mac}</span></div>
                                                <div><span className="text-slate-500">Device:</span> {fcase.metadata.device}</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Investigation Notes */}
                                    {fcase.notes.length > 0 && (
                                        <div className="mt-4 pt-4 border-t">
                                            <h4 className="font-medium text-sm text-slate-700 mb-2">Investigation Notes</h4>
                                            <div className="space-y-2">
                                                {fcase.notes.map((note, i) => (
                                                    <div key={i} className="p-3 bg-white rounded text-sm">
                                                        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                                                            <span>{note.by}</span>
                                                            <span>{new Date(note.at).toLocaleString()}</span>
                                                        </div>
                                                        <div>{note.text}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Actions */}
                                    {fcase.status === "under_investigation" && (
                                        <div className="mt-4 pt-4 border-t flex gap-3">
                                            <button className="px-4 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700">
                                                Confirm as Forgery
                                            </button>
                                            <button className="px-4 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700">
                                                Clear & Approve
                                            </button>
                                            <button className="px-4 py-2 bg-slate-200 rounded text-sm hover:bg-slate-300">
                                                Add Note
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {filteredCases.length === 0 && (
                <div className="text-center py-12 text-slate-500 bg-white rounded-lg">No cases found</div>
            )}
        </div>
    );
}
