import React from "react";
import { Link } from "react-router-dom";

export default function EhastaksharLanding() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased">
      {/* Top navigation */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-extrabold text-slate-900">EHASTAKSHAR</div>
          <nav className="hidden md:flex items-center gap-6 text-slate-600">
            <a className="hover:text-slate-900" href="#about">About</a>
            <a className="hover:text-slate-900" href="#features">Features</a>
            <a className="hover:text-slate-900" href="#download">Download</a>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/register" className="text-sm px-3 py-1 rounded-full border border-orange-400 text-orange-600 hover:bg-orange-50">Registration</Link>
          <button className="text-sm px-4 py-2 rounded-full bg-orange-500 text-white shadow hover:bg-orange-600">Login</button>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <section>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Secure, verifiable signatures — <span className="text-orange-500">anywhere</span>.</h1>
          <p className="mt-4 text-slate-600 max-w-xl">Ehastakshar captures signatures, verifies authenticity, and stores tamper-proof proofs on IPFS so anyone can validate a document instantly using QR or URL.</p>

          <div className="mt-8 flex items-center gap-4">
            <a href="#download" className="inline-flex items-center gap-3 bg-orange-500 text-white px-5 py-3 rounded-lg shadow hover:bg-orange-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v12m0 0l4-4m-4 4l-4-4" />
              </svg>
              Download App
            </a>

            <a href="#about" className="text-sm px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50">About Ehastakshar</a>
          </div>
        </section>

        <section className="flex justify-center md:justify-end">
          {/* phone mockup — replace src with your real screenshot or illustrations */}
          <div className="w-72 md:w-96 rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-b from-white/80 to-white/60">
            <img alt="phone-mock" src="/phone_mockup.png" className="w-64 h-auto block" />
          </div>
        </section>
      </main>

      {/* About section */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold">Why Ehastakshar?</h2>
            <p className="mt-3 text-slate-600">We bring auditability to signatures. Capture a photo, attach metadata (timestamp, location, device), generate a verification QR, and store the proof permanently on IPFS via Pinata.</p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center bg-orange-100 text-orange-600 rounded-full w-8 h-8">✓</span>
                <div>
                  <div className="font-semibold">Tamper-proof storage</div>
                  <div className="text-slate-600 text-sm">Proof stored as IPFS content and accessible via gateway.</div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center bg-orange-100 text-orange-600 rounded-full w-8 h-8">✓</span>
                <div>
                  <div className="font-semibold">Mobile-first capture</div>
                  <div className="text-slate-600 text-sm">Capture, review and upload from the phone camera or gallery.</div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center bg-orange-100 text-orange-600 rounded-full w-8 h-8">✓</span>
                <div>
                  <div className="font-semibold">Public verification</div>
                  <div className="text-slate-600 text-sm">Anyone can scan the QR to prove a document's authenticity.</div>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex gap-4">
              <a className="text-sm px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50" href="#features">See features</a>
              <a className="text-sm px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800" href="#contact">Contact Sales</a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold">Live demo</h3>
            <p className="text-slate-600 text-sm mt-2">Try a demo verification URL and QR for a sample document.</p>

            <div className="mt-4">
              <div className="rounded-lg border border-slate-100 p-3">
                <div className="text-xs text-slate-500">Verification URL</div>
                <div className="text-sm truncate">https://gateway.pinata.cloud/ipfs/QmExampleHash</div>
              </div>

              <div className="mt-4 grid place-items-center">
                <img alt="qr" src="https://via.placeholder.com/140.png?text=QR" className="w-36 h-36" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold">Features</h3>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <LargeFeature title="Capture & Review" desc="High-resolution capture, quick review and edit before upload." />
          <LargeFeature title="Metadata Binding" desc="Attach time, geolocation, device, IP and generate hash." />
          <LargeFeature title="IPFS Storage" desc="Pin to Pinata and access via gateway or CID." />
          <LargeFeature title="QR Verification" desc="Generate public QR that links to verification page." />
          <LargeFeature title="Forgery Alerts" desc="Flag suspicious signatures for manual review." />
          <LargeFeature title="History & Analytics" desc="Dashboard with usage, top locations and pending verifications." />
        </div>
      </section>

      {/* Download CTA */}
      <section id="download" className="max-w-6xl mx-auto px-6 py-12 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Get Ehastakshar</h3>
          <p className="text-slate-600 mt-2">Download the mobile app and start issuing verifiable signatures today.</p>
        </div>
        <div className="flex items-center gap-4">
          <a className="px-5 py-3 rounded-lg bg-orange-500 text-white shadow hover:bg-orange-600">Download APK</a>
          <a className="px-5 py-3 rounded-lg border border-slate-200 hover:bg-slate-50">Get in touch</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-8 border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-slate-500">
          <div>© {new Date().getFullYear()} Ehastakshar — Built with ❤️</div>
          <div className="flex items-center gap-4">
            <a className="hover:text-slate-700">Privacy</a>
            <a className="hover:text-slate-700">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  )
}


// -----------------------------
// Small components
// -----------------------------

function FeatureBadge({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="bg-white/80 rounded-lg p-3 text-center shadow">
      <div className="text-sm font-semibold">{title}</div>
      <div className="text-xs text-slate-500">{subtitle}</div>
    </div>
  )
}

function FeatureCard({ title, subtitle, onClick }: { title: string; subtitle?: string; onClick?: () => void }) {
  return (
    <div onClick={onClick} className="flex-1 bg-black text-white rounded-xl p-4 min-h-[110px] cursor-pointer">
      <div className="font-semibold text-lg">{title}</div>
      <div className="text-sm text-white/80 mt-2">{subtitle}</div>
    </div>
  )
}

function LargeFeature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl p-6 bg-white shadow">
      <div className="text-lg font-semibold">{title}</div>
      <div className="text-sm text-slate-600 mt-2">{desc}</div>
    </div>
  )
}