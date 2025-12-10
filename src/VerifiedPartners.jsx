import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Demo verified partners data
const DEMO_PARTNERS = [
    {
        id: "p001",
        orgName: "SecureSign Corp",
        fullName: "Ananya Mehta",
        email: "ananya.mehta@securesign.in",
        phone: "+91 99887 76655",
        designation: "Verification Head",
        city: "Mumbai",
        verifiedAt: "2024-11-15T09:00:00Z",
        status: "active",
        documentsVerified: 145,
        currentQueue: 3,
        lastActivity: "2024-12-08T16:45:00Z",
    },
    {
        id: "p002",
        orgName: "TrustMark Verifications",
        fullName: "Karan Joshi",
        email: "karan.joshi@trustmark.co.in",
        phone: "+91 88776 65544",
        designation: "Senior Verifier",
        city: "Delhi",
        verifiedAt: "2024-10-20T11:30:00Z",
        status: "active",
        documentsVerified: 312,
        currentQueue: 7,
        lastActivity: "2024-12-09T10:20:00Z",
    },
    {
        id: "p003",
        orgName: "DigiAuth Solutions",
        fullName: "Meera Krishnan",
        email: "meera.k@digiauth.com",
        phone: "+91 77665 54433",
        designation: "Compliance Officer",
        city: "Chennai",
        verifiedAt: "2024-09-05T14:00:00Z",
        status: "active",
        documentsVerified: 528,
        currentQueue: 12,
        lastActivity: "2024-12-09T11:55:00Z",
    },
    {
        id: "p004",
        orgName: "VerifyNow Pvt Ltd",
        fullName: "Rohit Agarwal",
        email: "rohit.a@verifynow.in",
        phone: "+91 66554 43322",
        designation: "Lead Analyst",
        city: "Kolkata",
        verifiedAt: "2024-11-28T08:45:00Z",
        status: "inactive",
        documentsVerified: 89,
        currentQueue: 0,
        lastActivity: "2024-12-01T09:00:00Z",
    },
    {
        id: "p005",
        orgName: "AuthentiCert",
        fullName: "Divya Reddy",
        email: "divya.reddy@authenticert.org",
        phone: "+91 55443 32211",
        designation: "Document Specialist",
        city: "Hyderabad",
        verifiedAt: "2024-08-12T10:15:00Z",
        status: "active",
        documentsVerified: 721,
        currentQueue: 5,
        lastActivity: "2024-12-09T12:10:00Z",
    },
];

/**
 * VerifiedPartners
 * - Shows list of verified partners who can approve documents
 * - Shows their activity stats and current workload
 */
export default function VerifiedPartners() {
    const [partners, setPartners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all"); // all, active, inactive

    useEffect(() => {
        setTimeout(() => {
            setPartners(DEMO_PARTNERS);
            setLoading(false);
        }, 500);
    }, []);

    const filteredPartners = partners.filter(p => {
        if (filter === "all") return true;
        return p.status === filter;
    });

    const totalVerified = partners.reduce((sum, p) => sum + p.documentsVerified, 0);
    const totalQueue = partners.reduce((sum, p) => sum + p.currentQueue, 0);
    const activeCount = partners.filter(p => p.status === "active").length;

    if (loading) return <div className="p-6">Loading...</div>;

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold">Verified Partners</h2>
                    <p className="text-slate-600 text-sm mt-1">Partners who can approve and verify documents</p>
                </div>
                <Link to="/" className="text-sm text-blue-600 hover:underline">← Back to Home</Link>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Total Partners</div>
                    <div className="text-2xl font-bold text-slate-800">{partners.length}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Active Partners</div>
                    <div className="text-2xl font-bold text-green-600">{activeCount}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">Docs Verified (Total)</div>
                    <div className="text-2xl font-bold text-blue-600">{totalVerified.toLocaleString()}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm text-slate-500">In Queue (Total)</div>
                    <div className="text-2xl font-bold text-orange-600">{totalQueue}</div>
                </div>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-4">
                {["all", "active", "inactive"].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-lg text-sm capitalize ${filter === f ? "bg-slate-900 text-white" : "bg-slate-100 hover:bg-slate-200"}`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Partners list */}
            <div className="space-y-3">
                {filteredPartners.map(partner => (
                    <div key={partner.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
                        <div className="flex items-center gap-4">
                            <div className={`w-3 h-3 rounded-full ${partner.status === "active" ? "bg-green-500" : "bg-gray-400"}`}></div>
                            <div>
                                <div className="font-semibold">{partner.orgName}</div>
                                <div className="text-sm text-slate-600">{partner.fullName} — {partner.designation}</div>
                                <div className="text-xs text-slate-400 mt-1">{partner.email} • {partner.city}</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="text-center">
                                <div className="text-lg font-semibold text-blue-600">{partner.documentsVerified}</div>
                                <div className="text-xs text-slate-500">Verified</div>
                            </div>
                            <div className="text-center">
                                <div className="text-lg font-semibold text-orange-600">{partner.currentQueue}</div>
                                <div className="text-xs text-slate-500">In Queue</div>
                            </div>
                            <div className="text-center min-w-[120px]">
                                <div className="text-xs text-slate-500">Last Active</div>
                                <div className="text-sm">{new Date(partner.lastActivity).toLocaleDateString()}</div>
                            </div>
                            <Link
                                to={`/partners/${partner.id}`}
                                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm"
                            >
                                View Details
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPartners.length === 0 && (
                <div className="text-center py-12 text-slate-500">No partners found</div>
            )}
        </div>
    );
}
