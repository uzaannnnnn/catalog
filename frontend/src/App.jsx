import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/guest/LandingPage";

import LoginPage from "./pages/auth/LoginPage";

import BrandPage from "./pages/sales/BrandPage";
import ProductPage from "./pages/sales/ProductPage";
import DetailProductPage from "./pages/sales/DetailProductPage";

import AdminBrandsPage from "./pages/admin/AdminBrandsPage";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminPromosPage from "./pages/admin/AdminPromosPage";
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminBrandPage from "./pages/admin/AdminBrandPage";
import AdminProductPage from "./pages/admin/AdminProductPage";
import AdminDetailPage from "./pages/admin/AdminDetailPage";

import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import ToastProvider from "./components/ToastProvider";

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          {/* Guest routes */}
          <Route
            path="/"
            element={
              <GuestRoute>
                <LandingPage />
              </GuestRoute>
            }
          />
          <Route
            path="/login"
            element={
              <GuestRoute>
                <LoginPage />
              </GuestRoute>
            }
          />

          {/* Sales / normal protected */}
          <Route
            path="/brands"
            element={
              <ProtectedRoute>
                <BrandPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/products/:brandId"
            element={
              <ProtectedRoute>
                <ProductPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/detail/:productId"
            element={
              <ProtectedRoute>
                <DetailProductPage />
              </ProtectedRoute>
            }
          />

          {/* Admin protected */}
          <Route
            path="/admin/home"
            element={
              <ProtectedRoute role="admin">
                <AdminBrandPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/product/:brandId"
            element={
              <ProtectedRoute role="admin">
                <AdminProductPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/detail/:productId"
            element={
              <ProtectedRoute role="admin">
                <AdminDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/brands"
            element={
              <ProtectedRoute role="admin">
                <AdminBrandsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute role="admin">
                <AdminProductsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/campaigns"
            element={
              <ProtectedRoute role="admin">
                <AdminPromosPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute role="admin">
                <AdminUsersPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
