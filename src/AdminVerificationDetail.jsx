import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Demo mock data for verification details
const DEMO_DETAILS = {
    v001: {
        id: "v001",
        orgName: "TechCorp Solutions Pvt Ltd",
        fullName: "Rajesh Kumar",
        email: "rajesh.kumar@techcorp.in",
        phone: "+91 98765 43210",
        designation: "Chief Technology Officer",
        city: "Bangalore",
        country: "India",
        submittedAt: "2024-12-08T10:30:00Z",
        status: "pending",
        verificationDemoUrl: "https://gateway.pinata.cloud/ipfs/QmDemo123",
        files: [
            { key: "govtId", label: "Government ID (Aadhaar)", url: "https://example.com/docs/aadhaar_v001.pdf" },
            { key: "orgDoc", label: "Organization Registration", url: "https://example.com/docs/reg_v001.pdf" },
            { key: "signatureSample", label: "Signature Sample", url: "https://example.com/docs/sig_v001.png" },
            { key: "selfie", label: "Selfie for Verification", url: "https://example.com/docs/selfie_v001.jpg" },
        ],
        automated: {
            ocrNameMatch: true,
            faceMatchScore: 0.94,
            hasSignature: true,
        },
    },
    v002: {
        id: "v002",
        orgName: "FinServe Bank",
        fullName: "Priya Sharma",
        email: "priya.sharma@finserve.com",
        phone: "+91 87654 32109",
        designation: "Branch Manager",
        city: "Mumbai",
        country: "India",
        submittedAt: "2024-12-07T14:15:00Z",
        status: "pending",
        verificationDemoUrl: "https://gateway.pinata.cloud/ipfs/QmDemo456",
        files: [
            { key: "govtId", label: "Government ID (Passport)", url: "https://example.com/docs/passport_v002.pdf" },
            { key: "orgDoc", label: "Bank License", url: "https://example.com/docs/license_v002.pdf" },
            { key: "signatureSample", label: "Signature Sample", url: "https://example.com/docs/sig_v002.png" },
            { key: "selfie", label: "Selfie for Verification", url: "https://example.com/docs/selfie_v002.jpg" },
        ],
        automated: {
            ocrNameMatch: true,
            faceMatchScore: 0.87,
            hasSignature: true,
        },
    },
    v003: {
        id: "v003",
        orgName: "GreenEnergy Ltd",
        fullName: "Amit Patel",
        email: "amit.patel@greenenergy.co.in",
        phone: "+91 76543 21098",
        designation: "Operations Director",
        city: "Ahmedabad",
        country: "India",
        submittedAt: "2024-12-06T09:45:00Z",
        status: "pending",
        verificationDemoUrl: "https://gateway.pinata.cloud/ipfs/QmDemo789",
        files: [
            { key: "govtId", label: "Government ID (PAN Card)", url: "https://example.com/docs/pan_v003.pdf" },
            { key: "orgDoc", label: "Company Certificate", url: "https://example.com/docs/cert_v003.pdf" },
            { key: "signatureSample", label: "Signature Sample", url: "https://example.com/docs/sig_v003.png" },
            { key: "selfie", label: "Selfie for Verification", url: "https://example.com/docs/selfie_v003.jpg" },
        ],
        automated: {
            ocrNameMatch: false,
            faceMatchScore: 0.72,
            hasSignature: true,
        },
    },
    v004: {
        id: "v004",
        orgName: "HealthFirst Clinics",
        fullName: "Dr. Sneha Reddy",
        email: "sneha.reddy@healthfirst.in",
        phone: "+91 65432 10987",
        designation: "Medical Director",
        city: "Hyderabad",
        country: "India",
        submittedAt: "2024-12-05T16:20:00Z",
        status: "pending",
        verificationDemoUrl: "https://gateway.pinata.cloud/ipfs/QmDemoABC",
        files: [
            { key: "govtId", label: "Government ID (Aadhaar)", url: "https://example.com/docs/aadhaar_v004.pdf" },
            { key: "orgDoc", label: "Medical License", url: "https://example.com/docs/med_v004.pdf" },
            { key: "signatureSample", label: "Signature Sample", url: "https://example.com/docs/sig_v004.png" },
            { key: "selfie", label: "Selfie for Verification", url: "https://example.com/docs/selfie_v004.jpg" },
        ],
        automated: {
            ocrNameMatch: true,
            faceMatchScore: 0.96,
            hasSignature: true,
        },
    },
    v005: {
        id: "v005",
        orgName: "EduLearn Academy",
        fullName: "Vikram Singh",
        email: "vikram.singh@edulearn.org",
        phone: "+91 54321 09876",
        designation: "Principal",
        city: "Delhi",
        country: "India",
        submittedAt: "2024-12-04T11:00:00Z",
        status: "pending",
        verificationDemoUrl: "https://gateway.pinata.cloud/ipfs/QmDemoXYZ",
        files: [
            { key: "govtId", label: "Government ID (Voter ID)", url: "https://example.com/docs/voter_v005.pdf" },
            { key: "orgDoc", label: "School Registration", url: "https://example.com/docs/school_v005.pdf" },
            { key: "signatureSample", label: "Signature Sample", url: "https://example.com/docs/sig_v005.png" },
            { key: "selfie", label: "Selfie for Verification", url: "https://example.com/docs/selfie_v005.jpg" },
        ],
        automated: {
            ocrNameMatch: true,
            faceMatchScore: 0.81,
            hasSignature: false,
        },
    },
};

/**
 * AdminVerificationDetail
 * - Shows all uploaded files and automated checks
 * - Actions: Approve / Reject / Request more info
 */
export default function AdminVerificationDetail() {
    const { id } = useParams();
    const nav = useNavigate();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [note, setNote] = useState("");

    useEffect(() => {
        // Simulate API loading with demo data
        setTimeout(() => {
            setItem(DEMO_DETAILS[id] || null);
            setLoading(false);
        }, 500);
    }, [id]);

    if (loading) return <div className="p-6">Loading...</div>;
    if (!item) return <div className="p-6">Request not found</div>;

    const approve = async () => {
        setActionLoading(true);
        // Demo: simulate API call
        setTimeout(() => {
            setActionLoading(false);
            alert("✅ Approved successfully! (Demo)");
            nav("/admin/verification");
        }, 1000);
    };

    const reject = async () => {
        if (!confirm("Reject this request?")) return;
        setActionLoading(true);
        // Demo: simulate API call
        setTimeout(() => {
            setActionLoading(false);
            alert("❌ Rejected! (Demo)");
            nav("/admin/verification");
        }, 1000);
    };

    const requestMore = async () => {
        setActionLoading(true);
        // Demo: simulate API call
        setTimeout(() => {
            setActionLoading(false);
            alert("📧 Request for more info sent! (Demo)");
            nav("/admin/verification");
        }, 1000);
    };

    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="flex items-start gap-6">
                <div className="flex-1">
                    <h2 className="text-xl font-semibold">{item.orgName} — {item.fullName}</h2>
                    <div className="text-sm text-slate-500">{item.email} • {item.phone}</div>
                    <div className="text-xs text-slate-400 mt-1">Submitted: {new Date(item.submittedAt).toLocaleString()}</div>

                    <section className="mt-6">
                        <h3 className="font-medium">Uploaded Files</h3>
                        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                            {item.files?.map(f => (
                                <div key={f.key} className="p-3 border rounded">
                                    <div className="text-sm font-medium">{f.label}</div>
                                    <a href={f.url} target="_blank" rel="noreferrer" className="text-sm text-blue-600 underline break-all">{f.url}</a>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mt-6">
                        <h3 className="font-medium">Automated Checks</h3>
                        <div className="mt-3 space-y-2">
                            <div>OCR name match: <strong className={item.automated?.ocrNameMatch ? "text-green-600" : "text-red-600"}>{item.automated?.ocrNameMatch ? "✓ OK" : "✗ Mismatch"}</strong></div>
                            <div>Face match score: <strong className={item.automated?.faceMatchScore >= 0.8 ? "text-green-600" : "text-orange-600"}>{(item.automated?.faceMatchScore || 0).toFixed(2)}</strong></div>
                            <div>Signature sample present: <strong className={item.automated?.hasSignature ? "text-green-600" : "text-red-600"}>{item.automated?.hasSignature ? "✓ Yes" : "✗ No"}</strong></div>
                        </div>
                    </section>

                    <section className="mt-6">
                        <h3 className="font-medium">Reviewer actions</h3>
                        <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Add note for audit / user..." className="w-full border rounded p-2 mb-3" rows={4} />

                        <div className="flex gap-3">
                            <button disabled={actionLoading} onClick={approve} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50">Approve</button>
                            <button disabled={actionLoading} onClick={requestMore} className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:opacity-50">Request more info</button>
                            <button disabled={actionLoading} onClick={reject} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50">Reject</button>
                            <button onClick={() => window.open(item.verificationDemoUrl, "_blank")} className="px-4 py-2 border rounded hover:bg-slate-50">Open verification demo</button>
                        </div>
                    </section>
                </div>

                <aside className="w-80">
                    <div className="p-4 bg-white rounded shadow">
                        <div className="text-sm font-medium">Status</div>
                        <div className="mt-2 text-lg capitalize text-orange-600">{item.status}</div>

                        <div className="mt-4">
                            <div className="text-sm text-slate-500">Face Match Confidence</div>
                            <div className="mt-2">
                                <div className="h-3 bg-slate-100 rounded overflow-hidden">
                                    <div style={{ width: `${Math.min(100, Math.round((item.automated?.faceMatchScore || 0) * 100))}%` }} className="h-3 bg-emerald-500 rounded"></div>
                                </div>
                                <div className="text-xs text-slate-500 mt-1">{Math.round((item.automated?.faceMatchScore || 0) * 100)}%</div>
                            </div>
                        </div>

                        <div className="mt-4">
                            <div className="text-sm text-slate-500">Verification demo URL</div>
                            <a href={item.verificationDemoUrl} target="_blank" rel="noreferrer" className="text-blue-600 underline break-all text-sm">{item.verificationDemoUrl}</a>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
