import { BrowserRouter, Routes, Route } from "react-router-dom";
import EhastaksharLanding from "./EhastaksharLanding";
import AdminRegister from "./AdminRegister";
import AdminVerificationList from "./AdminVerificationList";
import AdminVerificationDetail from "./AdminVerificationDetail";
import VerifiedPartners from "./VerifiedPartners";
import PartnerDetail from "./PartnerDetail";
import UserDocumentsList from "./UserDocumentsList";
import UserDocumentVerification from "./UserDocumentVerification";
import Login from "./Login";
import Dashboard from "./Dashboard";
import PartnerDashboard from "./PartnerDashboard";
import AdminDashboard from "./AdminDashboard";
import PublicVerification from "./PublicVerification";
import ForgeryDatabase from "./ForgeryDatabase";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EhastaksharLanding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/partner/dashboard" element={<PartnerDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/register" element={<AdminRegister />} />
        <Route path="/admin/verification" element={<AdminVerificationList />} />
        <Route path="/admin/verification/:id" element={<AdminVerificationDetail />} />
        <Route path="/partners" element={<VerifiedPartners />} />
        <Route path="/partners/:id" element={<PartnerDetail />} />
        <Route path="/verify" element={<UserDocumentsList />} />
        <Route path="/verify/:id" element={<UserDocumentVerification />} />
        <Route path="/forgery" element={<ForgeryDatabase />} />
        <Route path="/p/:hash" element={<PublicVerification />} />
      </Routes>
    </BrowserRouter>
  );
}