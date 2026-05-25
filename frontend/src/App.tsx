import { Navigate, Route, Routes } from "react-router-dom";
import { PublicLayout } from "./components/layout/PublicLayout";
import { AdminLayout } from "./components/layout/AdminLayout";
import { ProtectedRoute } from "./components/admin/ProtectedRoute";
import { HomePage } from "./pages/client/HomePage";
import { InventoryPage } from "./pages/client/InventoryPage";
import { VehicleDetailPage } from "./pages/client/VehicleDetailPage";
import { LoginPage } from "./pages/admin/LoginPage";
import { DashboardPage } from "./pages/admin/DashboardPage";
import { AdminInventoryPage } from "./pages/admin/AdminInventoryPage";
import { SalesPage } from "./pages/admin/SalesPage";
import { LeadsPage } from "./pages/admin/LeadsPage";
import { SellersPage } from "./pages/admin/SellersPage";

export function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/estoque" element={<InventoryPage />} />
        <Route path="/veiculos/:id" element={<VehicleDetailPage />} />
      </Route>

      <Route path="/admin/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="estoque" element={<AdminInventoryPage />} />
          <Route path="vendas" element={<SalesPage />} />
          <Route path="leads" element={<LeadsPage />} />
          <Route path="vendedores" element={<SellersPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
