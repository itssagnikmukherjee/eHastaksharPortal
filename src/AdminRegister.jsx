import React, { useState } from "react";

/**
 * Admin registration form for Ehastakshar.
 * - Client validates fields
 * - Files are uploaded via FormData to /api/admin/register
 * - Replace API endpoints with your backend
 */

export default function AdminRegister() {
  const [orgName, setOrgName] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [designation, setDesignation] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // files
  const [idFile, setIdFile] = useState(null); // passport / govt id
  const [orgDocFile, setOrgDocFile] = useState(null); // registration doc
  const [signatureSample, setSignatureSample] = useState(null); // image of signature
  const [selfie, setSelfie] = useState(null); // face selfie for liveness

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  function prettyFileName(f){ return f ? f.name : "No file chosen"; }

  function validate() {
    if (!orgName.trim() || !fullName.trim()) return "Organization and full name required";
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return "Invalid email";
    if (!phone.match(/^[0-9+ ]{7,18}$/)) return "Invalid phone number";
    if (password.length < 8) return "Password must be 8+ characters";
    if (password !== confirmPassword) return "Passwords do not match";
    if (!idFile) return "Upload government ID";
    if (!orgDocFile) return "Upload organization registration document";
    if (!signatureSample) return "Upload a signature sample";
    if (!selfie) return "Upload a selfie (for face match)";
    return null;
  }

  async function onSubmit(e){
    e.preventDefault();
    setMessage(null);
    const err = validate();
    if (err) { setMessage({ type: "error", text: err }); return; }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("orgName", orgName);
      fd.append("fullName", fullName);
      fd.append("email", email);
      fd.append("phone", phone);
      fd.append("designation", designation);
      fd.append("city", city);
      fd.append("country", country);
      fd.append("password", password);

      fd.append("govtId", idFile);
      fd.append("orgDoc", orgDocFile);
      fd.append("signatureSample", signatureSample);
      fd.append("selfie", selfie);

      // example metadata: roles, verification level
      fd.append("role", "admin");
      fd.append("requestedVerification", "full");

      const res = await fetch("/api/admin/register", {
        method: "POST",
        body: fd,
      });

      if (!res.ok) {
        const json = await res.json().catch(()=>null);
        throw new Error(json?.message || "Registration failed");
      }
      const json = await res.json();
      setMessage({ type: "success", text: "Registered. Awaiting verification." });
      // optional: redirect to dashboard / login
    } catch (e) {
      setMessage({ type: "error", text: e.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-2">Partner Registration — Ehastakshar</h2>
      <p className="text-sm text-slate-600 mb-6">
        Create an admin account for your organization. Upload ID & org documents for verification.
      </p>

      {message && (
        <div className={
          "mb-4 p-3 rounded " + (message.type === "error" ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700")
        }>
          {message.text}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <div className="text-sm font-medium">Organization name</div>
            <input className="mt-1 w-full border rounded p-2" value={orgName} onChange={e=>setOrgName(e.target.value)} />
          </label>

          <label className="block">
            <div className="text-sm font-medium">Your full name</div>
            <input className="mt-1 w-full border rounded p-2" value={fullName} onChange={e=>setFullName(e.target.value)} />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label>
            <div className="text-sm font-medium">Email</div>
            <input className="mt-1 w-full border rounded p-2" value={email} onChange={e=>setEmail(e.target.value)} />
          </label>

          <label>
            <div className="text-sm font-medium">Phone</div>
            <input className="mt-1 w-full border rounded p-2" value={phone} onChange={e=>setPhone(e.target.value)} />
          </label>

          <label>
            <div className="text-sm font-medium">Designation</div>
            <input className="mt-1 w-full border rounded p-2" value={designation} onChange={e=>setDesignation(e.target.value)} />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label>
            <div className="text-sm font-medium">City</div>
            <input className="mt-1 w-full border rounded p-2" value={city} onChange={e=>setCity(e.target.value)} />
          </label>

          <label>
            <div className="text-sm font-medium">Country</div>
            <input className="mt-1 w-full border rounded p-2" value={country} onChange={e=>setCountry(e.target.value)} />
          </label>

          <label>
            <div className="text-sm font-medium">Password</div>
            <input type="password" className="mt-1 w-full border rounded p-2" value={password} onChange={e=>setPassword(e.target.value)} />
          </label>
        </div>

        <label>
          <div className="text-sm font-medium">Confirm password</div>
          <input type="password" className="mt-1 w-full border rounded p-2" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} />
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FileInput label="Government ID (passport / Aadhaar)" onChange={f=>setIdFile(f)} file={idFile}/>
          <FileInput label="Organization registration doc" onChange={f=>setOrgDocFile(f)} file={orgDocFile}/>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FileInput label="Signature sample (image)" onChange={f=>setSignatureSample(f)} file={signatureSample}/>
          <FileInput label="Selfie (face) for verification" onChange={f=>setSelfie(f)} file={selfie}/>
        </div>

        <div className="flex items-center gap-2">
          <input id="terms" type="checkbox" className="w-4 h-4" required />
          <label htmlFor="terms" className="text-sm">I confirm that the information provided is accurate and I agree to the Terms of Service.</label>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">After submission we will verify documents and send an OTP for phone/email verification.</div>
          <button disabled={loading} className="px-5 py-2 bg-orange-500 text-white rounded shadow">
            {loading ? "Submitting..." : "Create account"}
          </button>
        </div>
      </form>
    </div>
  );
}

/** small reusable file input */
function FileInput({ label, onChange, file }) {
  return (
    <label className="block">
      <div className="text-sm font-medium">{label}</div>
      <div className="mt-1 flex items-center gap-3">
        <input
          type="file"
          accept="image/*,application/pdf"
          onChange={e => onChange(e.target.files?.[0] ?? null)}
        />
        <div className="text-sm text-slate-600">{file ? file.name : "No file chosen"}</div>
      </div>
    </label>
  )
}