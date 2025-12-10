import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

// Demo document details with full metadata as per the flowchart
const DEMO_DOCUMENT_DETAILS = {
    ud001: {
        id: "ud001",
        userName: "Vikash Gupta",
        email: "vikash.gupta@gmail.com",
        phone: "+91 98123 45678",
        uploadedAt: "2024-12-09T10:30:00Z",
        status: "pending_ml",
        documentType: "Signature Verification",

        // Device & Network metadata
        metadata: {
            location: "28.6139° N, 77.2090° E",
            locationCity: "Delhi, India",
            timestamp: "2024-12-09T10:28:45Z",
            ip: "103.45.67.89",
            mac: "A4:5E:60:C8:0B:12",
            deviceInfo: "Samsung Galaxy S21",
            osVersion: "Android 14",
            appVersion: "1.2.3",
        },

        // Uploaded files
        files: {
            signature: "/demo/signature_ud001.png",
            frontCamImage: "/demo/selfie_ud001.jpg",
            documentPhoto: "/demo/document_ud001.jpg",
            fingerprint: "/demo/fingerprint_ud001.dat",
        },

        // Validation stages
        validations: {
            macValidation: { status: "passed", checkedAt: "2024-12-09T10:29:00Z" },
            biometricValidation: {
                status: "passed",
                faceMatch: 0.95,
                fingerprintMatch: 0.92,
                checkedAt: "2024-12-09T10:29:30Z"
            },
            mlValidation: {
                status: "in_progress",
                signatureConfidence: null,
                documentAuthenticity: null,
                checkedAt: null
            },
            manualVerification: { status: "pending", verifiedBy: null, verifiedAt: null, notes: null },
        },

        // IPFS storage (after verification)
        storage: {
            hash: null,
            ipfsUrl: null,
            qrCode: null,
        },
    },
    ud002: {
        id: "ud002",
        userName: "Priya Nair",
        email: "priya.nair@outlook.com",
        phone: "+91 87654 32100",
        uploadedAt: "2024-12-09T09:15:00Z",
        status: "pending_manual",
        documentType: "Document + Signature",

        metadata: {
            location: "19.0760° N, 72.8777° E",
            locationCity: "Mumbai, India",
            timestamp: "2024-12-09T09:12:30Z",
            ip: "182.73.45.120",
            mac: "B8:27:EB:4C:9D:F1",
            deviceInfo: "OnePlus 9 Pro",
            osVersion: "Android 13",
            appVersion: "1.2.3",
        },

        files: {
            signature: "/demo/signature_ud002.png",
            frontCamImage: "/demo/selfie_ud002.jpg",
            documentPhoto: "/demo/document_ud002.jpg",
        },

        validations: {
            macValidation: { status: "passed", checkedAt: "2024-12-09T09:13:00Z" },
            biometricValidation: {
                status: "passed",
                faceMatch: 0.91,
                checkedAt: "2024-12-09T09:13:30Z"
            },
            mlValidation: {
                status: "passed",
                signatureConfidence: 0.88,
                documentAuthenticity: 0.85,
                checkedAt: "2024-12-09T09:14:00Z"
            },
            manualVerification: { status: "pending", verifiedBy: null, verifiedAt: null, notes: null },
        },

        storage: { hash: null, ipfsUrl: null, qrCode: null },
    },
    ud003: {
        id: "ud003",
        userName: "Rahul Sharma",
        email: "rahul.sharma@yahoo.com",
        phone: "+91 76543 21098",
        uploadedAt: "2024-12-09T08:45:00Z",
        status: "flagged_forgery",
        documentType: "Signature Verification",

        metadata: {
            location: "12.9716° N, 77.5946° E",
            locationCity: "Bangalore, India",
            timestamp: "2024-12-09T08:42:15Z",
            ip: "49.206.12.88",
            mac: "00:1B:44:11:3A:B7",
            deviceInfo: "Xiaomi Redmi Note 12",
            osVersion: "Android 12",
            appVersion: "1.2.2",
        },

        files: {
            signature: "/demo/signature_ud003.png",
            frontCamImage: "/demo/selfie_ud003.jpg",
            documentPhoto: "/demo/document_ud003.jpg",
        },

        validations: {
            macValidation: { status: "passed", checkedAt: "2024-12-09T08:43:00Z" },
            biometricValidation: {
                status: "failed",
                faceMatch: 0.42,
                checkedAt: "2024-12-09T08:43:30Z",
                failureReason: "Face does not match registered profile"
            },
            mlValidation: {
                status: "failed",
                signatureConfidence: 0.34,
                documentAuthenticity: 0.28,
                checkedAt: "2024-12-09T08:44:00Z",
                failureReason: "Signature pattern significantly different from registered signature"
            },
            manualVerification: { status: "flagged", verifiedBy: null, verifiedAt: null, notes: "Auto-flagged as potential forgery" },
        },

        forgeryDetails: {
            flaggedAt: "2024-12-09T08:44:30Z",
            reasons: [
                "Face match score below threshold (42% < 70%)",
                "Signature confidence below threshold (34% < 60%)",
                "Document authenticity check failed (28%)",
            ],
            riskLevel: "high",
        },

        storage: { hash: null, ipfsUrl: null, qrCode: null },
    },
    ud004: {
        id: "ud004",
        userName: "Sneha Reddy",
        email: "sneha.reddy@gmail.com",
        phone: "+91 65432 10987",
        uploadedAt: "2024-12-09T07:30:00Z",
        status: "verified",
        documentType: "Full Verification",

        metadata: {
            location: "17.3850° N, 78.4867° E",
            locationCity: "Hyderabad, India",
            timestamp: "2024-12-09T07:28:00Z",
            ip: "157.49.22.145",
            mac: "DC:A6:32:7F:8E:2B",
            deviceInfo: "Google Pixel 7",
            osVersion: "Android 14",
            appVersion: "1.2.3",
        },

        files: {
            signature: "/demo/signature_ud004.png",
            frontCamImage: "/demo/selfie_ud004.jpg",
            documentPhoto: "/demo/document_ud004.jpg",
            fingerprint: "/demo/fingerprint_ud004.dat",
        },

        validations: {
            macValidation: { status: "passed", checkedAt: "2024-12-09T07:29:00Z" },
            biometricValidation: {
                status: "passed",
                faceMatch: 0.98,
                fingerprintMatch: 0.96,
                checkedAt: "2024-12-09T07:29:30Z"
            },
            mlValidation: {
                status: "passed",
                signatureConfidence: 0.96,
                documentAuthenticity: 0.94,
                checkedAt: "2024-12-09T07:45:00Z"
            },
            manualVerification: {
                status: "approved",
                verifiedBy: "Ananya Mehta",
                verifiedAt: "2024-12-09T08:00:00Z",
                notes: "All documents verified successfully. Signature matches registered pattern."
            },
        },

        storage: {
            hash: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
            ipfsUrl: "https://gateway.pinata.cloud/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
            qrCode: "/demo/qr_ud004.png",
            storedAt: "2024-12-09T08:01:00Z",
        },
    },
    ud005: {
        id: "ud005",
        userName: "Amit Kumar",
        email: "amit.kumar@hotmail.com",
        phone: "+91 54321 09876",
        uploadedAt: "2024-12-09T06:00:00Z",
        status: "pending_ml",
        documentType: "Document Verification",

        metadata: {
            location: "22.5726° N, 88.3639° E",
            locationCity: "Kolkata, India",
            timestamp: "2024-12-09T05:58:30Z",
            ip: "114.31.78.201",
            mac: "F4:96:34:E7:2A:9C",
            deviceInfo: "Vivo V27",
            osVersion: "Android 13",
            appVersion: "1.2.3",
        },

        files: {
            signature: "/demo/signature_ud005.png",
            frontCamImage: "/demo/selfie_ud005.jpg",
            documentPhoto: "/demo/document_ud005.jpg",
        },

        validations: {
            macValidation: { status: "passed", checkedAt: "2024-12-09T05:59:00Z" },
            biometricValidation: { status: "pending", faceMatch: null, checkedAt: null },
            mlValidation: { status: "pending", signatureConfidence: null, documentAuthenticity: null, checkedAt: null },
            manualVerification: { status: "pending", verifiedBy: null, verifiedAt: null, notes: null },
        },

        storage: { hash: null, ipfsUrl: null, qrCode: null },
    },
    ud006: {
        id: "ud006",
        userName: "Kavitha Menon",
        email: "kavitha.m@gmail.com",
        phone: "+91 43210 98765",
        uploadedAt: "2024-12-08T18:30:00Z",
        status: "pending_manual",
        documentType: "Signature + Fingerprint",

        metadata: {
            location: "9.9312° N, 76.2673° E",
            locationCity: "Kochi, India",
            timestamp: "2024-12-08T18:28:00Z",
            ip: "59.97.44.163",
            mac: "3C:5A:B4:12:FF:E9",
            deviceInfo: "Samsung Galaxy A54",
            osVersion: "Android 14",
            appVersion: "1.2.3",
        },

        files: {
            signature: "/demo/signature_ud006.png",
            frontCamImage: "/demo/selfie_ud006.jpg",
            documentPhoto: "/demo/document_ud006.jpg",
            fingerprint: "/demo/fingerprint_ud006.dat",
        },

        validations: {
            macValidation: { status: "passed", checkedAt: "2024-12-08T18:29:00Z" },
            biometricValidation: {
                status: "review_needed",
                faceMatch: 0.76,
                fingerprintMatch: 0.82,
                checkedAt: "2024-12-08T18:29:30Z",
                note: "Face match slightly below threshold, needs manual review"
            },
            mlValidation: {
                status: "passed",
                signatureConfidence: 0.85,
                documentAuthenticity: 0.88,
                checkedAt: "2024-12-08T18:30:00Z"
            },
            manualVerification: { status: "pending", verifiedBy: null, verifiedAt: null, notes: null },
        },

        storage: { hash: null, ipfsUrl: null, qrCode: null },
    },
};

const getStatusInfo = (status) => {
    switch (status) {
        case "passed": return { color: "text-green-600 bg-green-50", icon: "✓" };
        case "failed": return { color: "text-red-600 bg-red-50", icon: "✗" };
        case "review_needed": return { color: "text-orange-600 bg-orange-50", icon: "!" };
        case "pending": return { color: "text-slate-400 bg-slate-50", icon: "○" };
        case "in_progress": return { color: "text-blue-600 bg-blue-50", icon: "⟳" };
        default: return { color: "text-slate-600 bg-slate-50", icon: "•" };
    }
};

/**
 * UserDocumentVerification
 * - Full verification view for a user's uploaded document
 * - Shows all metadata, validation stages, and actions
 */
export default function UserDocumentVerification() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [doc, setDoc] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [verificationNote, setVerificationNote] = useState("");

    useEffect(() => {
        setTimeout(() => {
            setDoc(DEMO_DOCUMENT_DETAILS[id] || null);
            setLoading(false);
        }, 500);
    }, [id]);

    if (loading) return <div className="p-6">Loading document...</div>;
    if (!doc) return <div className="p-6">Document not found</div>;

    const handleApprove = () => {
        setActionLoading(true);
        setTimeout(() => {
            setActionLoading(false);
            alert("✅ Document approved! Hash generated and stored on IPFS. (Demo)");
            navigate("/verify");
        }, 1500);
    };

    const handleReject = () => {
        if (!window.confirm("Are you sure you want to reject this document?")) return;
        setActionLoading(true);
        setTimeout(() => {
            setActionLoading(false);
            alert("❌ Document rejected. User will be notified. (Demo)");
            navigate("/verify");
        }, 1000);
    };

    const handleFlagForgery = () => {
        if (!window.confirm("Flag this as potential forgery? This will be added to the Forgery Database.")) return;
        setActionLoading(true);
        setTimeout(() => {
            setActionLoading(false);
            alert("⚠️ Flagged as forgery. Added to Forgery DB. (Demo)");
            navigate("/verify");
        }, 1000);
    };

    const handleRequestMore = () => {
        setActionLoading(true);
        setTimeout(() => {
            setActionLoading(false);
            alert("📧 Request sent to user for additional documents. (Demo)");
        }, 1000);
    };

    const isVerified = doc.status === "verified";
    const isForgery = doc.status === "flagged_forgery";

    return (
        <div className="max-w-6xl mx-auto p-6">
            {/* Header */}
            <div className="mb-6">
                <Link to="/verify" className="text-sm text-blue-600 hover:underline mb-2 inline-block">← Back to Documents</Link>
                <div className="flex items-start justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">{doc.userName}</h2>
                        <p className="text-slate-600">{doc.email} • {doc.phone}</p>
                        <p className="text-sm text-slate-500 mt-1">{doc.documentType} • Uploaded {new Date(doc.uploadedAt).toLocaleString()}</p>
                    </div>
                    <div className={`px-4 py-2 rounded-lg font-medium ${isVerified ? "bg-green-100 text-green-700" :
                            isForgery ? "bg-red-100 text-red-700" :
                                "bg-orange-100 text-orange-700"
                        }`}>
                        {isVerified ? "✓ Verified" : isForgery ? "⚠️ Forgery Alert" : "Pending Review"}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left column - Metadata & Validations */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Device & Network Metadata */}
                    <div className="bg-white rounded-lg shadow p-5">
                        <h3 className="font-semibold text-lg mb-4">📱 Device & Network Metadata</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <div className="text-slate-500">Location</div>
                                <div className="font-medium">{doc.metadata.locationCity}</div>
                                <div className="text-xs text-slate-400">{doc.metadata.location}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">Timestamp</div>
                                <div className="font-medium">{new Date(doc.metadata.timestamp).toLocaleString()}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">IP Address</div>
                                <div className="font-medium font-mono">{doc.metadata.ip}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">MAC Address</div>
                                <div className="font-medium font-mono">{doc.metadata.mac}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">Device</div>
                                <div className="font-medium">{doc.metadata.deviceInfo}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">OS / App Version</div>
                                <div className="font-medium">{doc.metadata.osVersion} / v{doc.metadata.appVersion}</div>
                            </div>
                        </div>
                    </div>

                    {/* Validation Pipeline */}
                    <div className="bg-white rounded-lg shadow p-5">
                        <h3 className="font-semibold text-lg mb-4">🔍 Validation Pipeline</h3>

                        {/* MAC Validation */}
                        <div className="border-b pb-4 mb-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${getStatusInfo(doc.validations.macValidation.status).color}`}>
                                        {getStatusInfo(doc.validations.macValidation.status).icon}
                                    </span>
                                    <div>
                                        <div className="font-medium">MAC Validation</div>
                                        <div className="text-xs text-slate-500">Device identity verification</div>
                                    </div>
                                </div>
                                <div className="text-sm text-slate-500">
                                    {doc.validations.macValidation.checkedAt && new Date(doc.validations.macValidation.checkedAt).toLocaleTimeString()}
                                </div>
                            </div>
                        </div>

                        {/* Biometric Validation */}
                        <div className="border-b pb-4 mb-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${getStatusInfo(doc.validations.biometricValidation.status).color}`}>
                                        {getStatusInfo(doc.validations.biometricValidation.status).icon}
                                    </span>
                                    <div>
                                        <div className="font-medium">Biometric Validation</div>
                                        <div className="text-xs text-slate-500">Face & fingerprint match</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    {doc.validations.biometricValidation.faceMatch && (
                                        <div className="text-sm">
                                            Face: <span className={doc.validations.biometricValidation.faceMatch >= 0.7 ? "text-green-600" : "text-red-600"}>
                                                {(doc.validations.biometricValidation.faceMatch * 100).toFixed(0)}%
                                            </span>
                                        </div>
                                    )}
                                    {doc.validations.biometricValidation.fingerprintMatch && (
                                        <div className="text-sm">
                                            Fingerprint: <span className="text-green-600">{(doc.validations.biometricValidation.fingerprintMatch * 100).toFixed(0)}%</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            {doc.validations.biometricValidation.failureReason && (
                                <div className="mt-2 text-sm text-red-600 bg-red-50 p-2 rounded ml-11">
                                    {doc.validations.biometricValidation.failureReason}
                                </div>
                            )}
                            {doc.validations.biometricValidation.note && (
                                <div className="mt-2 text-sm text-orange-600 bg-orange-50 p-2 rounded ml-11">
                                    {doc.validations.biometricValidation.note}
                                </div>
                            )}
                        </div>

                        {/* ML Validation */}
                        <div className="border-b pb-4 mb-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${getStatusInfo(doc.validations.mlValidation.status).color}`}>
                                        {getStatusInfo(doc.validations.mlValidation.status).icon}
                                    </span>
                                    <div>
                                        <div className="font-medium">ML Validation</div>
                                        <div className="text-xs text-slate-500">Signature & document authenticity</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    {doc.validations.mlValidation.signatureConfidence !== null && (
                                        <div className="text-sm">
                                            Signature: <span className={doc.validations.mlValidation.signatureConfidence >= 0.6 ? "text-green-600" : "text-red-600"}>
                                                {(doc.validations.mlValidation.signatureConfidence * 100).toFixed(0)}%
                                            </span>
                                        </div>
                                    )}
                                    {doc.validations.mlValidation.documentAuthenticity !== null && (
                                        <div className="text-sm">
                                            Document: <span className={doc.validations.mlValidation.documentAuthenticity >= 0.6 ? "text-green-600" : "text-red-600"}>
                                                {(doc.validations.mlValidation.documentAuthenticity * 100).toFixed(0)}%
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            {doc.validations.mlValidation.failureReason && (
                                <div className="mt-2 text-sm text-red-600 bg-red-50 p-2 rounded ml-11">
                                    {doc.validations.mlValidation.failureReason}
                                </div>
                            )}
                        </div>

                        {/* Manual Verification */}
                        <div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${doc.validations.manualVerification.status === "approved" ? "text-green-600 bg-green-50" :
                                            doc.validations.manualVerification.status === "flagged" ? "text-red-600 bg-red-50" :
                                                "text-slate-400 bg-slate-50"
                                        }`}>
                                        {doc.validations.manualVerification.status === "approved" ? "✓" :
                                            doc.validations.manualVerification.status === "flagged" ? "!" : "○"}
                                    </span>
                                    <div>
                                        <div className="font-medium">Manual Verification</div>
                                        <div className="text-xs text-slate-500">Partner review & approval</div>
                                    </div>
                                </div>
                                {doc.validations.manualVerification.verifiedBy && (
                                    <div className="text-sm text-slate-500">
                                        by {doc.validations.manualVerification.verifiedBy}
                                    </div>
                                )}
                            </div>
                            {doc.validations.manualVerification.notes && (
                                <div className="mt-2 text-sm text-slate-600 bg-slate-50 p-2 rounded ml-11">
                                    {doc.validations.manualVerification.notes}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Forgery Details (if flagged) */}
                    {doc.forgeryDetails && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-5">
                            <h3 className="font-semibold text-lg text-red-700 mb-4">⚠️ Forgery Detection Details</h3>
                            <div className="text-sm text-red-600 mb-3">
                                Risk Level: <span className="font-bold uppercase">{doc.forgeryDetails.riskLevel}</span>
                            </div>
                            <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                                {doc.forgeryDetails.reasons.map((reason, i) => (
                                    <li key={i}>{reason}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* IPFS Storage (if verified) */}
                    {doc.storage.hash && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-5">
                            <h3 className="font-semibold text-lg text-green-700 mb-4">✓ Stored on IPFS</h3>
                            <div className="space-y-2 text-sm">
                                <div>
                                    <span className="text-slate-500">IPFS Hash:</span>
                                    <span className="ml-2 font-mono text-green-700">{doc.storage.hash}</span>
                                </div>
                                <div>
                                    <span className="text-slate-500">Verification URL:</span>
                                    <a href={doc.storage.ipfsUrl} target="_blank" rel="noreferrer" className="ml-2 text-blue-600 hover:underline break-all">
                                        {doc.storage.ipfsUrl}
                                    </a>
                                </div>
                                <div>
                                    <span className="text-slate-500">Stored At:</span>
                                    <span className="ml-2">{new Date(doc.storage.storedAt).toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right column - Files & Actions */}
                <div className="space-y-6">
                    {/* Uploaded Files */}
                    <div className="bg-white rounded-lg shadow p-5">
                        <h3 className="font-semibold text-lg mb-4">📁 Uploaded Files</h3>
                        <div className="space-y-3">
                            {Object.entries(doc.files).map(([key, url]) => (
                                <div key={key} className="flex items-center justify-between p-3 bg-slate-50 rounded">
                                    <div>
                                        <div className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                                        <div className="text-xs text-slate-500">{url}</div>
                                    </div>
                                    <button className="text-sm text-blue-600 hover:underline">View</button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Verification Actions */}
                    {!isVerified && (
                        <div className="bg-white rounded-lg shadow p-5">
                            <h3 className="font-semibold text-lg mb-4">🔒 Verification Actions</h3>

                            <textarea
                                value={verificationNote}
                                onChange={(e) => setVerificationNote(e.target.value)}
                                placeholder="Add verification notes..."
                                className="w-full border rounded p-3 mb-4 text-sm"
                                rows={3}
                            />

                            <div className="space-y-2">
                                <button
                                    onClick={handleApprove}
                                    disabled={actionLoading}
                                    className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
                                >
                                    ✓ Approve & Store to IPFS
                                </button>
                                <button
                                    onClick={handleRequestMore}
                                    disabled={actionLoading}
                                    className="w-full py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:opacity-50"
                                >
                                    📧 Request More Documents
                                </button>
                                <button
                                    onClick={handleReject}
                                    disabled={actionLoading}
                                    className="w-full py-2 bg-slate-600 text-white rounded hover:bg-slate-700 disabled:opacity-50"
                                >
                                    ✗ Reject
                                </button>
                                {!isForgery && (
                                    <button
                                        onClick={handleFlagForgery}
                                        disabled={actionLoading}
                                        className="w-full py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                                    >
                                        ⚠️ Flag as Forgery
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {/* QR Code (if verified) */}
                    {doc.storage.qrCode && (
                        <div className="bg-white rounded-lg shadow p-5 text-center">
                            <h3 className="font-semibold text-lg mb-4">📱 Verification QR Code</h3>
                            <div className="bg-slate-100 p-4 rounded inline-block">
                                <div className="w-32 h-32 bg-slate-200 flex items-center justify-center text-slate-400">
                                    [QR Code]
                                </div>
                            </div>
                            <p className="text-xs text-slate-500 mt-2">Scan to verify document authenticity</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
