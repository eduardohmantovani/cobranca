import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Login from "../pages/Login";

import { Sidebar } from "../componentes/SideBar";
import Dashboard from "../componentes/Dashboard";
import UsuariosPage from "../pages/Usuarios/UsuariosPage";
import BeneficiariosPage from "../pages/Beneficiarios/BeneficiariosPage";
import ClientesPage from "../pages/Clientes/ClientesPage";
import ContratosPage from "../pages/Contratos/ContratosPage";
import ContratoDetalhe from "../pages/Contratos/ContratoDetalhe";
import ParcelasPage from "../pages/Parcelas/ParcelasPage";





const SideBar = () => {
  return (
    <>
      <Sidebar>
        <Outlet />
      </Sidebar>
    </>
  );
};

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}

        <Route element={<SideBar />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/UsuariosPage" element={<UsuariosPage />} />
          <Route path="/BeneficiariosPage" element={<BeneficiariosPage />} />
          <Route path="/ClientesPage" element={<ClientesPage />} />
          <Route path="/ContratosPage" element={<ContratosPage />} />
          <Route path="/contratos/:id" element={<ContratoDetalhe />} />
          <Route path="ParcelasPage" element={<ParcelasPage />} />
          {/* <Route path="/tenants" element={<Tenants />} />
        <Route path="/users" element={<Users />} /> */}

          <Route path="*" element={<h1>Página não encontrada</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
