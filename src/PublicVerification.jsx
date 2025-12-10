import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

// Demo verified document data (would come from IPFS)
const DEMO_VERIFIED_DOCUMENTS = {
    "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco": {
        verified: true,
        documentId: "ud004",
        userName: "Sneha Reddy",
        documentType: "Full Verification",
        signedAt: "2024-12-09T07:28:00Z",
        verifiedAt: "2024-12-09T08:00:00Z",
        verifiedBy: "Ananya Mehta",
        organization: "SecureSign Corp",
        location: "Hyderabad, India",
        coordinates: "17.3850° N, 78.4867° E",
        deviceInfo: "Google Pixel 7, Android 14",
        validations: {
            signature: { passed: true, confidence: 96 },
            faceMatch: { passed: true, confidence: 98 },
            fingerprint: { passed: true, confidence: 96 },
            document: { passed: true, confidence: 94 },
        },
        ipfsHash: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
        transactionId: "TX-2024-120908-0004",
    },
    "QmDemo123456789": {
        verified: true,
        documentId: "ud007",
        userName: "Rajesh Patel",
        documentType: "Property Agreement",
        signedAt: "2024-12-08T14:30:00Z",
        verifiedAt: "2024-12-08T15:00:00Z",
        verifiedBy: "Karan Joshi",
        organization: "TrustMark Verifications",
        location: "Mumbai, India",
        coordinates: "19.0760° N, 72.8777° E",
        deviceInfo: "Samsung Galaxy S22, Android 13",
        validations: {
            signature: { passed: true, confidence: 92 },
            faceMatch: { passed: true, confidence: 89 },
            document: { passed: true, confidence: 91 },
        },
        ipfsHash: "QmDemo123456789",
        transactionId: "TX-2024-120815-0007",
    },
};

/**
 * PublicVerification
 * - Anyone can access this page by scanning QR or visiting URL
 * - Shows verification proof for a signed document
 */
export default function PublicVerification() {
    const { hash } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        // Simulate fetching from IPFS gateway
        setTimeout(() => {
            const doc = DEMO_VERIFIED_DOCUMENTS[hash];
            if (doc) {
                setData(doc);
            } else {
                setNotFound(true);
            }
            setLoading(false);
        }, 1000);
    }, [hash]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 text-slate-600">Verifying document on IPFS...</p>
                    <p className="text-xs text-slate-400 mt-2 font-mono">{hash}</p>
                </div>
            </div>
        );
    }

    if (notFound) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
                <div className="text-center max-w-md">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-4xl">❌</span>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-800 mb-2">Document Not Found</h1>
                    <p className="text-slate-600 mb-4">
                        This verification hash does not exist in our records. The document may not have been verified yet or the link is incorrect.
                    </p>
                    <p className="text-xs text-slate-400 font-mono mb-6 break-all">{hash}</p>
                    <Link to="/" className="text-orange-600 hover:underline">← Go to Ehastakshar Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-slate-100 p-6">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <Link to="/" className="text-2xl font-extrabold text-slate-900">EHASTAKSHAR</Link>
                    <p className="text-slate-600 mt-1">Document Verification</p>
                </div>

                {/* Verified Badge */}
                <div className="bg-green-600 text-white rounded-t-2xl p-6 text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-4xl text-green-600">✓</span>
                    </div>
                    <h1 className="text-2xl font-bold">Document Verified</h1>
                    <p className="text-green-100 mt-2">This signature is authentic and has been verified</p>
                </div>

                {/* Details Card */}
                <div className="bg-white rounded-b-2xl shadow-xl">
                    {/* Signer Info */}
                    <div className="p-6 border-b">
                        <h3 className="text-sm font-medium text-slate-500 mb-3">SIGNER INFORMATION</h3>
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center text-2xl">
                                👤
                            </div>
                            <div>
                                <div className="text-xl font-bold">{data.userName}</div>
                                <div className="text-slate-600">{data.documentType}</div>
                            </div>
                        </div>
                    </div>

                    {/* Verification Details */}
                    <div className="p-6 border-b">
                        <h3 className="text-sm font-medium text-slate-500 mb-3">VERIFICATION DETAILS</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <div className="text-slate-500">Signed At</div>
                                <div className="font-medium">{new Date(data.signedAt).toLocaleString()}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">Verified At</div>
                                <div className="font-medium">{new Date(data.verifiedAt).toLocaleString()}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">Location</div>
                                <div className="font-medium">{data.location}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">Device</div>
                                <div className="font-medium">{data.deviceInfo}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">Verified By</div>
                                <div className="font-medium">{data.verifiedBy}</div>
                            </div>
                            <div>
                                <div className="text-slate-500">Organization</div>
                                <div className="font-medium">{data.organization}</div>
                            </div>
                        </div>
                    </div>

                    {/* Validation Scores */}
                    <div className="p-6 border-b">
                        <h3 className="text-sm font-medium text-slate-500 mb-3">VALIDATION SCORES</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {Object.entries(data.validations).map(([key, value]) => (
                                <div key={key} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                                    <span className="text-green-600 font-bold">✓</span>
                                    <div>
                                        <div className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                                        <div className="text-sm text-green-600">{value.confidence}% confidence</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* IPFS Info */}
                    <div className="p-6 bg-slate-50 rounded-b-2xl">
                        <h3 className="text-sm font-medium text-slate-500 mb-3">BLOCKCHAIN PROOF</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex items-start gap-2">
                                <span className="text-slate-500 min-w-[80px]">IPFS Hash:</span>
                                <span className="font-mono text-xs break-all">{data.ipfsHash}</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <span className="text-slate-500 min-w-[80px]">Transaction:</span>
                                <span className="font-mono text-xs">{data.transactionId}</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <span className="text-slate-500 min-w-[80px]">Coordinates:</span>
                                <span className="font-mono text-xs">{data.coordinates}</span>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t flex items-center justify-between">
                            <a
                                href={`https://gateway.pinata.cloud/ipfs/${data.ipfsHash}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-sm text-blue-600 hover:underline"
                            >
                                View on IPFS Gateway →
                            </a>
                            <span className="text-xs text-slate-400">
                                Stored permanently on decentralized storage
                            </span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-8 text-sm text-slate-500">
                    <p>This verification is powered by <Link to="/" className="text-orange-600 hover:underline">Ehastakshar</Link></p>
                    <p className="mt-1">Secure, verifiable signatures — anywhere.</p>
                </div>
            </div>
        </div>
    );
}
