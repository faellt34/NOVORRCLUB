import "@/App.css";
import { BrowserRouter, HashRouter, Routes, Route, Navigate, Outlet, Link, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AppProvider, useApp } from "@/context/AppContext";
import { I18nProvider } from "@/context/I18nContext";
import Privacy from "@/pages/Privacy";
import Register from "@/pages/Register";
import PublicCoupon from "@/pages/PublicCoupon";
import PublicHome from "@/pages/PublicHome";
import AppLayout from "@/components/layout/AppLayout";
import Login from "@/pages/Login";
import InfluencerDashboard from "@/pages/InfluencerDashboard";
import PartnerDashboard from "@/pages/PartnerDashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminManage from "@/pages/AdminManage";
import Statement from "@/pages/Statement";
import Ebooks from "@/pages/Ebooks";
import Messages from "@/pages/Messages";
import Notifications from "@/pages/Notifications";
import PaymentResult from "@/pages/PaymentResult";
import AdminPayouts from "@/pages/AdminPayouts";
import AdminSettings from "@/pages/AdminSettings";
import Diretor from "@/pages/Diretor";
import { ForgotPassword, ResetPassword } from "@/pages/PasswordRecovery";

import { rrHomeForRole, rrLoginPath } from "@/lib/pwaNavigation";

const Splash = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#F8F9FC]" data-testid="auth-loading">
    <div className="w-10 h-10 rounded-full border-4 border-purple-200 border-t-purple-600 animate-spin" />
  </div>
);

const RoleRedirect = () => {
  const { user } = useApp();
  const location = useLocation();
  return <Navigate to={rrHomeForRole(user.role, location.search)} replace />;
};

const Protected = ({ roles }) => {
  const { user } = useApp();
  const location = useLocation();
  if (user === undefined) return <Splash />;
  if (!user) return <Navigate to={rrLoginPath(location)} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={rrHomeForRole(user.role)} replace />;
  return <Outlet />;
};

const PublicEntry = () => {
  const { user } = useApp();
  const location = useLocation();
  if (user === undefined) return <Splash />;
  const destination = user ? rrHomeForRole(user.role, location.search) : "/";
  return destination === "/" ? <PublicHome /> : <Navigate to={destination} replace />;
};

const PublicOnly = () => {
  const { user } = useApp();
  const location = useLocation();
  if (user === undefined) return <Splash />;
  if (user) return <Navigate to={rrHomeForRole(user.role, location.search)} replace />;
  return <Outlet />;
};

function App() {
  const preview = process.env.REACT_APP_PREVIEW_MODE === "true";
  const Router = preview ? HashRouter : BrowserRouter;
  return (
    <I18nProvider>
    <AppProvider>
      <Router>
        {preview && <div role="status" className="relative z-50 bg-amber-100 px-4 py-2 text-center text-xs font-semibold text-amber-950">Prévia visual · sem dados reais, login ou pagamentos. Não introduza credenciais. <Link className="underline" to="/demo/parceiro">Abrir balcão de demonstração</Link></div>}
        <Routes>
          <Route path="/" element={<PublicEntry />} />
          {preview && <Route path="/demo/parceiro" element={<main className="mx-auto max-w-5xl p-4"><PartnerDashboard demo /></main>} />}
          <Route path="/privacidade" element={<Privacy />} />
          <Route path="/c/:code" element={<PublicCoupon />} />
          <Route element={<PublicOnly />}>
            <Route path="/login" element={<Login />} />
            <Route path="/registar" element={<Register />} />
            <Route path="/esqueci-password" element={<ForgotPassword />} />
            <Route path="/redefinir-password" element={<ResetPassword />} />
          </Route>
          <Route element={<Protected />}>
            <Route element={<AppLayout />}>
              <Route path="/payment/success" element={<PaymentResult />} />
              <Route path="/payment/cancel" element={<PaymentResult cancelled />} />
              <Route path="/mensagens" element={<Messages />} />
              <Route path="/notificacoes" element={<Notifications />} />
              <Route path="/ebooks" element={<Ebooks />} />
              <Route element={<Protected roles={["influencer"]} />}>
                <Route path="/influencer" element={<InfluencerDashboard />} />
                <Route path="/influencer/extrato" element={<Statement />} />
              </Route>
              <Route element={<Protected roles={["partner"]} />}>
                <Route path="/parceiro" element={<PartnerDashboard />} />
              </Route>
              <Route element={<Protected roles={["admin"]} />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/gestao" element={<AdminManage />} />
                <Route path="/admin/pagamentos" element={<AdminPayouts />} />
                <Route path="/admin/definicoes" element={<AdminSettings />} />
                <Route path="/admin/diretor" element={<Diretor />} />
              </Route>
              <Route path="*" element={<RoleRedirect />} />
            </Route>
          </Route>
        </Routes>
      </Router>
      <Toaster position="top-right" richColors />
    </AppProvider>
    </I18nProvider>
  );
}

export default App;
