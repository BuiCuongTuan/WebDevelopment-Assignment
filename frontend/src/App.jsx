import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Admin Imports
import AdminLayout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ContactManagement from "./pages/ContactManagement";
import PageContentManagement from "./pages/PageContentManagement";
import UserManagement from "./pages/admin/UserManagement";
import ProductManagement from "./pages/admin/ProductManagement";
import NewsManagement from "./pages/admin/NewsManagement";
import CommentManagement from "./pages/admin/CommentManagement";

// Client Imports
import ClientLayout from "./components/client/ClientLayout";
import Home from "./pages/client/Home";
import Contact from "./pages/client/Contact";
import UserProfile from "./pages/client/UserProfile";

// Auth
import { AuthProvider } from "./context/AuthContext";
import AuthModal from "./components/auth/AuthModal";

function App() {
  return (
    <AuthProvider>
      <Router>
        <AuthModal />
        <Routes>
          {/* Client Routes */}
          <Route path="/" element={<ClientLayout />}>
            <Route index element={<Home />} />
            <Route path="contact" element={<Contact />} />
            <Route path="profile" element={<UserProfile />} />
            {/* Future routes like product detail, cart can go here */}
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="contacts" element={<ContactManagement />} />
            <Route path="content" element={<PageContentManagement />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="products" element={<ProductManagement />} />
            <Route path="news" element={<NewsManagement />} />
            <Route path="comments" element={<CommentManagement />} />
            <Route
              path="settings"
              element={
                <div className="p-8 text-slate-500">
                  Trang Cài đặt đang được xây dựng...
                </div>
              }
            />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
