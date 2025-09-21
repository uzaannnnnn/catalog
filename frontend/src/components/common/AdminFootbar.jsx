import { FaHome, FaBox, FaTags, FaUsers, FaStore } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

export default function AdminFootbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { icon: <FaStore />, path: "/admin/brands", label: " Brands" },
    { icon: <FaBox />, path: "/admin/products", label: " Products" },
    { icon: <FaHome />, path: "/admin/home", label: "Home" },
    { icon: <FaTags />, path: "/admin/campaigns", label: " Promo" },
    { icon: <FaUsers />, path: "/admin/users", label: " Users" },
  ];

  return (
    <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 z-50 bg-white rounded-2xl shadow-lg px-4 py-2 flex justify-between gap-1 w-[90%] md:w-full md:max-w-lg">
      {tabs.map((tab) => {
        const isActive = (() => {
          if (tab.path === "/admin/home") {
            return ["/admin/home", "/admin/product/", "/admin/detail/"].some(
              (p) => location.pathname.startsWith(p)
            );
          } else if (tab.path === "/admin/products") {
            return (
              location.pathname === "/admin/products" ||
              location.pathname.startsWith("/admin/products/")
            );
          } else {
            return (
              location.pathname === tab.path ||
              location.pathname.startsWith(tab.path + "/")
            );
          }
        })();

        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className={`flex flex-col items-center justify-center w-14 h-10 md:w-20 md:h-12 font-semibold text-xl md:text-sm cursor-pointer shadow-md rounded-2xl hover:bg-green-700 hover:text-white ${
              isActive ? "text-green-600" : "text-gray-400"
            }`}
          >
            {tab.icon}
            <span className="hidden md:block">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
