import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Demo mock data for pending verifications
const DEMO_ITEMS = [
    {
        id: "v001",
        orgName: "TechCorp Solutions Pvt Ltd",
        fullName: "Rajesh Kumar",
        email: "rajesh.kumar@techcorp.in",
        phone: "+91 98765 43210",
        submittedAt: "2024-12-08T10:30:00Z",
        verificationLevel: "full",
    },
    {
        id: "v002",
        orgName: "FinServe Bank",
        fullName: "Priya Sharma",
        email: "priya.sharma@finserve.com",
        phone: "+91 87654 32109",
        submittedAt: "2024-12-07T14:15:00Z",
        verificationLevel: "standard",
    },
    {
        id: "v003",
        orgName: "GreenEnergy Ltd",
        fullName: "Amit Patel",
        email: "amit.patel@greenenergy.co.in",
        phone: "+91 76543 21098",
        submittedAt: "2024-12-06T09:45:00Z",
        verificationLevel: "basic",
    },
    {
        id: "v004",
        orgName: "HealthFirst Clinics",
        fullName: "Dr. Sneha Reddy",
        email: "sneha.reddy@healthfirst.in",
        phone: "+91 65432 10987",
        submittedAt: "2024-12-05T16:20:00Z",
        verificationLevel: "full",
    },
    {
        id: "v005",
        orgName: "EduLearn Academy",
        fullName: "Vikram Singh",
        email: "vikram.singh@edulearn.org",
        phone: "+91 54321 09876",
        submittedAt: "2024-12-04T11:00:00Z",
        verificationLevel: "standard",
    },
];

/**
 * AdminVerificationList
 * - Shows pending verification requests (paged simple list)
 * - Click an item to open detail view
 */
export default function AdminVerificationList() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API loading with demo data
        setTimeout(() => {
            setItems(DEMO_ITEMS);
            setLoading(false);
        }, 500);
    }, []);

    if (loading) return <div className="p-6">Loading...</div>;
    if (items.length === 0) return <div className="p-6">No pending verifications</div>;

    return (
        <div className="max-w-5xl mx-auto p-6">
            <h2 className="text-xl font-semibold mb-4">Pending Admin Verifications</h2>

            <div className="space-y-3">
                {items.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded shadow">
                        <div>
                            <div className="font-semibold">{item.orgName} — {item.fullName}</div>
                            <div className="text-sm text-slate-500">{item.email} • {item.phone}</div>
                            <div className="text-xs text-slate-400 mt-1">Submitted: {new Date(item.submittedAt).toLocaleString()}</div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="text-sm text-orange-600">{item.verificationLevel || "requested"}</div>
                            <Link to={`/admin/verification/${item.id}`} className="px-3 py-1 rounded bg-slate-100 hover:bg-slate-200 text-sm">Review</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}