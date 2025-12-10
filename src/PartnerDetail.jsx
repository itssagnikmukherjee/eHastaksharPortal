import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

// Demo partner details with activity tracking
const DEMO_PARTNER_DETAILS = {
    p001: {
        id: "p001",
        orgName: "SecureSign Corp",
        fullName: "Ananya Mehta",
        email: "ananya.mehta@securesign.in",
        phone: "+91 99887 76655",
        designation: "Verification Head",
        city: "Mumbai",
        country: "India",
        verifiedAt: "2024-11-15T09:00:00Z",
        status: "active",
        documentsVerified: 145,
        currentQueue: 3,
        lastActivity: "2024-12-08T16:45:00Z",
        avgResponseTime: "2.4 hours",
        approvalRate: 94,
        // Current documents being verified
        currentDocuments: [
            { id: "d001", orgName: "ABC Enterprises", fullName: "John Doe", type: "Organization Registration", assignedAt: "2024-12-09T08:00:00Z", status: "in_progress" },
            { id: "d002", orgName: "XYZ Corp", fullName: "Jane Smith", type: "Identity Verification", assignedAt: "2024-12-09T09:30:00Z", status: "pending_review" },
            { id: "d003", orgName: "PQR Ltd", fullName: "Mike Johnson", type: "Signature Verification", assignedAt: "2024-12-09T10:15:00Z", status: "in_progress" },
        ],
        // Recent activity log
        activityLog: [
            { id: "a001", action: "approved", documentId: "d100", orgName: "Delta Solutions", timestamp: "2024-12-08T16:45:00Z", note: "All documents verified" },
            { id: "a002", action: "rejected", documentId: "d099", orgName: "Fake Corp", timestamp: "2024-12-08T15:30:00Z", note: "Signature mismatch detected" },
            { id: "a003", action: "requested_info", documentId: "d098", orgName: "Omega Inc", timestamp: "2024-12-08T14:20:00Z", note: "Need clearer ID scan" },
            { id: "a004", action: "approved", documentId: "d097", orgName: "Beta Holdings", timestamp: "2024-12-08T12:00:00Z", note: "Verified successfully" },
            { id: "a005", action: "approved", documentId: "d096", orgName: "Alpha Tech", timestamp: "2024-12-08T10:30:00Z", note: "All checks passed" },
            { id: "a006", action: "approved", documentId: "d095", orgName: "Gamma Ltd", timestamp: "2024-12-07T16:00:00Z", note: "Documents verified" },
        ],
    },
    p002: {
        id: "p002",
        orgName: "TrustMark Verifications",
        fullName: "Karan Joshi",
        email: "karan.joshi@trustmark.co.in",
        phone: "+91 88776 65544",
        designation: "Senior Verifier",
        city: "Delhi",
        country: "India",
        verifiedAt: "2024-10-20T11:30:00Z",
        status: "active",
        documentsVerified: 312,
        currentQueue: 7,
        lastActivity: "2024-12-09T10:20:00Z",
        avgResponseTime: "1.8 hours",
        approvalRate: 89,
        currentDocuments: [
            { id: "d010", orgName: "InfoTech Solutions", fullName: "Rahul Verma", type: "Full Verification", assignedAt: "2024-12-09T07:00:00Z", status: "in_progress" },
            { id: "d011", orgName: "CloudNet Pvt", fullName: "Priya Patel", type: "Identity Check", assignedAt: "2024-12-09T07:30:00Z", status: "in_progress" },
            { id: "d012", orgName: "DataSecure Inc", fullName: "Amit Shah", type: "Org Registration", assignedAt: "2024-12-09T08:00:00Z", status: "pending_review" },
            { id: "d013", orgName: "TechHub", fullName: "Neha Gupta", type: "Signature Check", assignedAt: "2024-12-09T08:30:00Z", status: "pending_review" },
            { id: "d014", orgName: "FinFlow", fullName: "Sanjay Kumar", type: "Full Verification", assignedAt: "2024-12-09T09:00:00Z", status: "in_progress" },
            { id: "d015", orgName: "MediCare Plus", fullName: "Dr. Anil Roy", type: "License Verification", assignedAt: "2024-12-09T09:30:00Z", status: "pending_review" },
            { id: "d016", orgName: "EduBright", fullName: "Sunita Devi", type: "Identity Check", assignedAt: "2024-12-09T10:00:00Z", status: "pending_review" },
        ],
        activityLog: [
            { id: "a010", action: "approved", documentId: "d200", orgName: "Smart Solutions", timestamp: "2024-12-09T10:20:00Z", note: "Verified" },
            { id: "a011", action: "approved", documentId: "d199", orgName: "Quick Services", timestamp: "2024-12-09T09:45:00Z", note: "All clear" },
            { id: "a012", action: "rejected", documentId: "d198", orgName: "Suspicious LLC", timestamp: "2024-12-09T09:00:00Z", note: "Fraudulent documents" },
            { id: "a013", action: "approved", documentId: "d197", orgName: "Genuine Corp", timestamp: "2024-12-09T08:30:00Z", note: "Documents authentic" },
        ],
    },
    p003: {
        id: "p003",
        orgName: "DigiAuth Solutions",
        fullName: "Meera Krishnan",
        email: "meera.k@digiauth.com",
        phone: "+91 77665 54433",
        designation: "Compliance Officer",
        city: "Chennai",
        country: "India",
        verifiedAt: "2024-09-05T14:00:00Z",
        status: "active",
        documentsVerified: 528,
        currentQueue: 12,
        lastActivity: "2024-12-09T11:55:00Z",
        avgResponseTime: "1.2 hours",
        approvalRate: 92,
        currentDocuments: [
            { id: "d020", orgName: "Southern Textiles", fullName: "Rajan Nair", type: "Full Verification", assignedAt: "2024-12-09T06:00:00Z", status: "in_progress" },
            { id: "d021", orgName: "Coastal Exports", fullName: "Mary Thomas", type: "Trade License", assignedAt: "2024-12-09T06:30:00Z", status: "in_progress" },
        ],
        activityLog: [
            { id: "a020", action: "approved", documentId: "d300", orgName: "Tamil Traders", timestamp: "2024-12-09T11:55:00Z", note: "Verified" },
            { id: "a021", action: "approved", documentId: "d299", orgName: "Kerala Exports", timestamp: "2024-12-09T11:30:00Z", note: "All documents clear" },
        ],
    },
    p004: {
        id: "p004",
        orgName: "VerifyNow Pvt Ltd",
        fullName: "Rohit Agarwal",
        email: "rohit.a@verifynow.in",
        phone: "+91 66554 43322",
        designation: "Lead Analyst",
        city: "Kolkata",
        country: "India",
        verifiedAt: "2024-11-28T08:45:00Z",
        status: "inactive",
        documentsVerified: 89,
        currentQueue: 0,
        lastActivity: "2024-12-01T09:00:00Z",
        avgResponseTime: "3.1 hours",
        approvalRate: 86,
        currentDocuments: [],
        activityLog: [
            { id: "a030", action: "approved", documentId: "d400", orgName: "Bengal Industries", timestamp: "2024-12-01T09:00:00Z", note: "Last verification before leave" },
        ],
    },
    p005: {
        id: "p005",
        orgName: "AuthentiCert",
        fullName: "Divya Reddy",
        email: "divya.reddy@authenticert.org",
        phone: "+91 55443 32211",
        designation: "Document Specialist",
        city: "Hyderabad",
        country: "India",
        verifiedAt: "2024-08-12T10:15:00Z",
        status: "active",
        documentsVerified: 721,
        currentQueue: 5,
        lastActivity: "2024-12-09T12:10:00Z",
        avgResponseTime: "1.5 hours",
        approvalRate: 96,
        currentDocuments: [
            { id: "d040", orgName: "Telangana Motors", fullName: "Venkat Rao", type: "Full Verification", assignedAt: "2024-12-09T08:00:00Z", status: "in_progress" },
            { id: "d041", orgName: "AP Builders", fullName: "Lakshmi Devi", type: "Property Docs", assignedAt: "2024-12-09T09:00:00Z", status: "pending_review" },
        ],
        activityLog: [
            { id: "a040", action: "approved", documentId: "d500", orgName: "Hyderabad Tech", timestamp: "2024-12-09T12:10:00Z", note: "Excellent documentation" },
            { id: "a041", action: "approved", documentId: "d499", orgName: "Deccan Enterprises", timestamp: "2024-12-09T11:45:00Z", note: "All verified" },
            { id: "a042", action: "requested_info", documentId: "d498", orgName: "Pending Corp", timestamp: "2024-12-09T11:00:00Z", note: "Awaiting selfie update" },
        ],
    },
};

const getActionColor = (action) => {
    switch (action) {
        case "approved": return "text-green-600 bg-green-50";
        case "rejected": return "text-red-600 bg-red-50";
        case "requested_info": return "text-yellow-600 bg-yellow-50";
        default: return "text-slate-600 bg-slate-50";
    }
};

const getActionIcon = (action) => {
    switch (action) {
        case "approved": return "✓";
        case "rejected": return "✗";
        case "requested_info": return "?";
        default: return "•";
    }
};

const getStatusBadge = (status) => {
    switch (status) {
        case "in_progress": return { text: "In Progress", color: "bg-blue-100 text-blue-700" };
        case "pending_review": return { text: "Pending Review", color: "bg-orange-100 text-orange-700" };
        default: return { text: status, color: "bg-slate-100 text-slate-700" };
    }
};

/**
 * PartnerDetail
 * - Shows detailed view of a verified partner
 * - Lists current documents they are verifying
 * - Shows activity log/history
 */
export default function PartnerDetail() {
    const { id } = useParams();
    const [partner, setPartner] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("queue"); // queue, activity

    useEffect(() => {
        setTimeout(() => {
            setPartner(DEMO_PARTNER_DETAILS[id] || null);
            setLoading(false);
        }, 500);
    }, [id]);

    if (loading) return <div className="p-6">Loading...</div>;
    if (!partner) return <div className="p-6">Partner not found</div>;

    return (
        <div className="max-w-6xl mx-auto p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
                <div>
                    <Link to="/partners" className="text-sm text-blue-600 hover:underline mb-2 inline-block">← Back to Partners</Link>
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        {partner.orgName}
                        <span className={`text-sm px-2 py-1 rounded ${partner.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                            {partner.status}
                        </span>
                    </h2>
                    <p className="text-slate-600">{partner.fullName} — {partner.designation}</p>
                    <p className="text-sm text-slate-500 mt-1">{partner.email} • {partner.phone} • {partner.city}</p>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Total Verified</div>
                    <div className="text-2xl font-bold text-blue-600">{partner.documentsVerified}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Current Queue</div>
                    <div className="text-2xl font-bold text-orange-600">{partner.currentQueue}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Avg Response</div>
                    <div className="text-2xl font-bold text-slate-800">{partner.avgResponseTime}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Approval Rate</div>
                    <div className="text-2xl font-bold text-green-600">{partner.approvalRate}%</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Partner Since</div>
                    <div className="text-lg font-semibold text-slate-800">{new Date(partner.verifiedAt).toLocaleDateString()}</div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4 border-b">
                <button
                    onClick={() => setActiveTab("queue")}
                    className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${activeTab === "queue" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"}`}
                >
                    Current Queue ({partner.currentDocuments.length})
                </button>
                <button
                    onClick={() => setActiveTab("activity")}
                    className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${activeTab === "activity" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"}`}
                >
                    Activity Log ({partner.activityLog.length})
                </button>
            </div>

            {/* Tab content */}
            {activeTab === "queue" && (
                <div className="space-y-3">
                    {partner.currentDocuments.length === 0 ? (
                        <div className="text-center py-12 text-slate-500 bg-white rounded-lg">No documents in queue</div>
                    ) : (
                        partner.currentDocuments.map(doc => {
                            const badge = getStatusBadge(doc.status);
                            return (
                                <div key={doc.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
                                    <div>
                                        <div className="font-semibold">{doc.orgName}</div>
                                        <div className="text-sm text-slate-600">{doc.fullName} — {doc.type}</div>
                                        <div className="text-xs text-slate-400 mt-1">Assigned: {new Date(doc.assignedAt).toLocaleString()}</div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${badge.color}`}>
                                            {badge.text}
                                        </span>
                                        <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-sm">View</button>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            )}

            {activeTab === "activity" && (
                <div className="bg-white rounded-lg shadow">
                    {partner.activityLog.map((log, idx) => (
                        <div key={log.id} className={`flex items-start gap-4 p-4 ${idx !== partner.activityLog.length - 1 ? "border-b" : ""}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${getActionColor(log.action)}`}>
                                {getActionIcon(log.action)}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <div className="font-medium capitalize">{log.action.replace("_", " ")}</div>
                                    <div className="text-xs text-slate-400">{new Date(log.timestamp).toLocaleString()}</div>
                                </div>
                                <div className="text-sm text-slate-600 mt-1">
                                    <span className="font-medium">{log.orgName}</span> — {log.note}
                                </div>
                                <div className="text-xs text-slate-400 mt-1">Document ID: {log.documentId}</div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
