import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Demo user documents uploaded from Android app
const DEMO_USER_DOCUMENTS = [
    {
        id: "ud001",
        userName: "Vikash Gupta",
        email: "vikash.gupta@gmail.com",
        phone: "+91 98123 45678",
        uploadedAt: "2024-12-09T10:30:00Z",
        status: "pending_ml",
        documentType: "Signature Verification",
        metadata: {
            location: "28.6139° N, 77.2090° E (Delhi)",
            timestamp: "2024-12-09T10:28:45Z",
            ip: "103.45.67.89",
            mac: "A4:5E:60:C8:0B:12",
            deviceInfo: "Samsung Galaxy S21, Android 14",
        },
        mlValidation: { status: "passed", confidence: 0.92 },
        biometricValidation: { status: "passed", faceMatch: 0.95 },
        macValidation: { status: "passed" },
    },
    {
        id: "ud002",
        userName: "Priya Nair",
        email: "priya.nair@outlook.com",
        phone: "+91 87654 32100",
        uploadedAt: "2024-12-09T09:15:00Z",
        status: "pending_manual",
        documentType: "Document + Signature",
        metadata: {
            location: "19.0760° N, 72.8777° E (Mumbai)",
            timestamp: "2024-12-09T09:12:30Z",
            ip: "182.73.45.120",
            mac: "B8:27:EB:4C:9D:F1",
            deviceInfo: "OnePlus 9 Pro, Android 13",
        },
        mlValidation: { status: "passed", confidence: 0.88 },
        biometricValidation: { status: "passed", faceMatch: 0.91 },
        macValidation: { status: "passed" },
    },
    {
        id: "ud003",
        userName: "Rahul Sharma",
        email: "rahul.sharma@yahoo.com",
        phone: "+91 76543 21098",
        uploadedAt: "2024-12-09T08:45:00Z",
        status: "flagged_forgery",
        documentType: "Signature Verification",
        metadata: {
            location: "12.9716° N, 77.5946° E (Bangalore)",
            timestamp: "2024-12-09T08:42:15Z",
            ip: "49.206.12.88",
            mac: "00:1B:44:11:3A:B7",
            deviceInfo: "Xiaomi Redmi Note 12, Android 12",
        },
        mlValidation: { status: "failed", confidence: 0.34 },
        biometricValidation: { status: "failed", faceMatch: 0.42 },
        macValidation: { status: "passed" },
        forgeryReason: "Signature pattern mismatch, Face match below threshold",
    },
    {
        id: "ud004",
        userName: "Sneha Reddy",
        email: "sneha.reddy@gmail.com",
        phone: "+91 65432 10987",
        uploadedAt: "2024-12-09T07:30:00Z",
        status: "verified",
        documentType: "Full Verification",
        metadata: {
            location: "17.3850° N, 78.4867° E (Hyderabad)",
            timestamp: "2024-12-09T07:28:00Z",
            ip: "157.49.22.145",
            mac: "DC:A6:32:7F:8E:2B",
            deviceInfo: "Google Pixel 7, Android 14",
        },
        mlValidation: { status: "passed", confidence: 0.96 },
        biometricValidation: { status: "passed", faceMatch: 0.98 },
        macValidation: { status: "passed" },
        ipfsHash: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
        verificationUrl: "https://gateway.pinata.cloud/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
        verifiedBy: "Ananya Mehta",
        verifiedAt: "2024-12-09T08:00:00Z",
    },
    {
        id: "ud005",
        userName: "Amit Kumar",
        email: "amit.kumar@hotmail.com",
        phone: "+91 54321 09876",
        uploadedAt: "2024-12-09T06:00:00Z",
        status: "pending_ml",
        documentType: "Document Verification",
        metadata: {
            location: "22.5726° N, 88.3639° E (Kolkata)",
            timestamp: "2024-12-09T05:58:30Z",
            ip: "114.31.78.201",
            mac: "F4:96:34:E7:2A:9C",
            deviceInfo: "Vivo V27, Android 13",
        },
        mlValidation: { status: "pending", confidence: null },
        biometricValidation: { status: "pending", faceMatch: null },
        macValidation: { status: "passed" },
    },
    {
        id: "ud006",
        userName: "Kavitha Menon",
        email: "kavitha.m@gmail.com",
        phone: "+91 43210 98765",
        uploadedAt: "2024-12-08T18:30:00Z",
        status: "pending_manual",
        documentType: "Signature + Fingerprint",
        metadata: {
            location: "9.9312° N, 76.2673° E (Kochi)",
            timestamp: "2024-12-08T18:28:00Z",
            ip: "59.97.44.163",
            mac: "3C:5A:B4:12:FF:E9",
            deviceInfo: "Samsung Galaxy A54, Android 14",
        },
        mlValidation: { status: "passed", confidence: 0.85 },
        biometricValidation: { status: "review_needed", faceMatch: 0.76 },
        macValidation: { status: "passed" },
    },
];

const getStatusBadge = (status) => {
    switch (status) {
        case "pending_ml": return { text: "ML Validation", color: "bg-purple-100 text-purple-700", icon: "🤖" };
        case "pending_manual": return { text: "Manual Review", color: "bg-orange-100 text-orange-700", icon: "👁" };
        case "flagged_forgery": return { text: "Forgery Alert", color: "bg-red-100 text-red-700", icon: "⚠️" };
        case "verified": return { text: "Verified", color: "bg-green-100 text-green-700", icon: "✓" };
        default: return { text: status, color: "bg-slate-100 text-slate-700", icon: "•" };
    }
};

/**
 * UserDocumentsList
 * - Shows documents uploaded by users from Android app
 * - Partners can review and verify these documents
 */
export default function UserDocumentsList() {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        setTimeout(() => {
            setDocuments(DEMO_USER_DOCUMENTS);
            setLoading(false);
        }, 500);
    }, []);

    const filteredDocs = documents.filter(doc => {
        if (filter === "all") return true;
        if (filter === "pending") return doc.status.startsWith("pending");
        if (filter === "forgery") return doc.status === "flagged_forgery";
        return doc.status === filter;
    });

    const stats = {
        total: documents.length,
        pendingMl: documents.filter(d => d.status === "pending_ml").length,
        pendingManual: documents.filter(d => d.status === "pending_manual").length,
        forgery: documents.filter(d => d.status === "flagged_forgery").length,
        verified: documents.filter(d => d.status === "verified").length,
    };

    if (loading) return <div className="p-6">Loading documents...</div>;

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold">User Document Verification</h2>
                    <p className="text-slate-600 text-sm mt-1">Documents uploaded from Android app for verification</p>
                </div>
                <Link to="/partners" className="text-sm text-blue-600 hover:underline">← Back to Partners</Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Total Uploads</div>
                    <div className="text-2xl font-bold text-slate-800">{stats.total}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">🤖 ML Pending</div>
                    <div className="text-2xl font-bold text-purple-600">{stats.pendingMl}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">👁 Manual Review</div>
                    <div className="text-2xl font-bold text-orange-600">{stats.pendingManual}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">⚠️ Forgery Alerts</div>
                    <div className="text-2xl font-bold text-red-600">{stats.forgery}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">✓ Verified</div>
                    <div className="text-2xl font-bold text-green-600">{stats.verified}</div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-4 flex-wrap">
                {[
                    { key: "all", label: "All" },
                    { key: "pending", label: "Pending" },
                    { key: "pending_manual", label: "Manual Review" },
                    { key: "forgery", label: "Forgery Alerts" },
                    { key: "verified", label: "Verified" },
                ].map(f => (
                    <button
                        key={f.key}
                        onClick={() => setFilter(f.key)}
                        className={`px-4 py-2 rounded-lg text-sm ${filter === f.key ? "bg-slate-900 text-white" : "bg-slate-100 hover:bg-slate-200"}`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Documents list */}
            <div className="space-y-3">
                {filteredDocs.map(doc => {
                    const badge = getStatusBadge(doc.status);
                    return (
                        <div key={doc.id} className={`p-4 bg-white rounded-lg shadow ${doc.status === "flagged_forgery" ? "border-l-4 border-red-500" : ""}`}>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3">
                                        <span className="font-semibold text-lg">{doc.userName}</span>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}>
                                            {badge.icon} {badge.text}
                                        </span>
                                    </div>
                                    <div className="text-sm text-slate-600 mt-1">{doc.email} • {doc.phone}</div>
                                    <div className="text-sm text-slate-500 mt-1">{doc.documentType}</div>

                                    {/* Metadata preview */}
                                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                                        <span>📍 {doc.metadata.location.split("(")[1]?.replace(")", "") || doc.metadata.location}</span>
                                        <span>📱 {doc.metadata.deviceInfo.split(",")[0]}</span>
                                        <span>🕐 {new Date(doc.uploadedAt).toLocaleString()}</span>
                                    </div>

                                    {/* Validation status */}
                                    <div className="mt-3 flex gap-4 text-xs">
                                        <span className={doc.mlValidation.status === "passed" ? "text-green-600" : doc.mlValidation.status === "failed" ? "text-red-600" : "text-slate-400"}>
                                            ML: {doc.mlValidation.status === "passed" ? `✓ ${(doc.mlValidation.confidence * 100).toFixed(0)}%` : doc.mlValidation.status === "failed" ? `✗ ${(doc.mlValidation.confidence * 100).toFixed(0)}%` : "Pending"}
                                        </span>
                                        <span className={doc.biometricValidation.status === "passed" ? "text-green-600" : doc.biometricValidation.status === "failed" ? "text-red-600" : doc.biometricValidation.status === "review_needed" ? "text-orange-600" : "text-slate-400"}>
                                            Bio: {doc.biometricValidation.faceMatch ? `${(doc.biometricValidation.faceMatch * 100).toFixed(0)}%` : "Pending"}
                                        </span>
                                        <span className={doc.macValidation.status === "passed" ? "text-green-600" : "text-red-600"}>
                                            MAC: {doc.macValidation.status === "passed" ? "✓" : "✗"}
                                        </span>
                                    </div>

                                    {doc.forgeryReason && (
                                        <div className="mt-2 text-sm text-red-600 bg-red-50 p-2 rounded">
                                            ⚠️ {doc.forgeryReason}
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col items-end gap-2">
                                    <Link
                                        to={`/verify/${doc.id}`}
                                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                                    >
                                        {doc.status === "verified" ? "View Details" : "Verify Now"}
                                    </Link>
                                    {doc.status === "verified" && doc.ipfsHash && (
                                        <a
                                            href={doc.verificationUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-xs text-blue-600 hover:underline"
                                        >
                                            View on IPFS →
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredDocs.length === 0 && (
                <div className="text-center py-12 text-slate-500 bg-white rounded-lg">No documents found</div>
            )}
        </div>
    );
}
