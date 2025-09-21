import AdminFootbar from "../components/common/AdminFootbar";
import Header from "../components/layout/Header"; // tambahin header

export default function AdminLayout({ children, onSearch, placeholder }) {
  return (
    <div className="min-h-screen bg-gray-50 relative pb-24">
      {/* Header */}
      <Header onSearch={onSearch} placeholder={placeholder} />

      {/* Konten */}
      <div className="pt-[90px] md:pt-28">{children}</div>

      {/* Footbar */}
      <AdminFootbar />
    </div>
  );
}
