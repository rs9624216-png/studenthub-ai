import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../modules/auth/pages/login";
import AdminDashboard from "../modules/auth/pages/AdminDashboard";
import UserDashboard from "../modules/auth/pages/UserDashboard";

import BusinessHome from "../pages/BusinessHome";
import Marketing from "../pages/Marketing";
import Sales from "../pages/Sales";
import InvoiceGenerator from "../pages/ProposalGenerator";
import CustomerReply from "../pages/CustomerReply";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<BusinessHome />} />
          <Route path="marketing" element={<Marketing />} />
          <Route path="invoice" element={<InvoiceGenerator />} />
          <Route path="sales" element={<Sales />} />
          <Route path="customer-reply" element={<CustomerReply />} />
        </Route>

        {/* User Route */}
        <Route path="/user" element={<UserDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;