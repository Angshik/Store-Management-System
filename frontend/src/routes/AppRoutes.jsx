import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/Dashboard";

import CreationOfUser from "../pages/security/CreationOfUser";
import PortalAdmin from "../pages/security/PortalAdmin";
import ChangeLoginPassword from "../pages/security/ChangeLoginPassword";
import ResetLoginPassword from "../pages/security/ResetLoginPassword";
import CreationOfRoles from "../pages/security/CreationOfRoles";

import DepoMaster from "../pages/store/DepoMaster";
import IndentEntry from "../pages/store/IndentEntry";
import DepoWiseGRNRegister from "../pages/store/DepoWiseGRNRegister";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />

        <Route
          path="/security/transaction/creation-user" element={<CreationOfUser />} />
        <Route
          path="/security/transaction/portal-admin" element={<PortalAdmin />}/>
        <Route
          path="/security/transaction/change-login-password" element={<ChangeLoginPassword />}/>
        <Route
          path="/security/transaction/reset-login-password" element={<ResetLoginPassword />}/>
        <Route
          path="/security/transaction/creation-roles" element={<CreationOfRoles />}/>

        <Route path="/store/master/depo-master" element={<DepoMaster />} />
        <Route path="/store/transaction/indent-entry" element={<IndentEntry />} />
        <Route path="/store/report/depo-wise-grn-register" element={<DepoWiseGRNRegister />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
