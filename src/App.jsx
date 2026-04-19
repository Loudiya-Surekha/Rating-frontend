import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Stores from "./pages/Stores.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";
import AdminStores from "./pages/AdminStores.jsx";
import UserDetail from "./pages/UserDetail.jsx";
import OwnerDashboard from "./pages/OwnerDashboar.jsx";
// import OwnerDashboard from "./pages/OwnerDashboard.jsx";
import ChangePassword from "./pages/ChangePassword.jsx";
import Navbar from "./components/Navbar.jsx";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    // Redirect based on role
    if (role === "ADMIN") return <Navigate to="/admin/dashboard" replace />;
    if (role === "OWNER") return <Navigate to="/owner/dashboard" replace />;
    return <Navigate to="/stores" replace />;
  }

  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Normal User Routes */}
        <Route path="/stores" element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <Stores />
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminUsers />
          </ProtectedRoute>
        } />
        <Route path="/admin/users/:id" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <UserDetail />
          </ProtectedRoute>
        } />
        <Route path="/admin/stores" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminStores />
          </ProtectedRoute>
        } />

        {/* Store Owner Routes */}
        <Route path="/owner/dashboard" element={
          <ProtectedRoute allowedRoles={["OWNER"]}>
            <OwnerDashboard />
          </ProtectedRoute>
        } />

        {/* Shared Routes */}
        <Route path="/change-password" element={
          <ProtectedRoute allowedRoles={["ADMIN", "USER", "OWNER"]}>
            <ChangePassword />
          </ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;