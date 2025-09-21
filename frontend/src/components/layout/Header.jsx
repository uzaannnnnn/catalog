import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { Toast } from "../ToastProvider";

export default function Header({ onSearch, placeholder = "Search..." }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    Toast.success("Logout berhasil!");
    navigate("/login");
  };

  return (
    <header className="fixed top-3 w-full z-50">
      <div className="max-w-6xl rounded-2xl shadow-sm bg-white w-[90%] mx-auto md:px-4 md:py-3 flex flex-wrap items-center justify-between gap-2">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer rounded-xl px-3 py-2"
          onClick={() => navigate("/brands")}
        >
          <img
            src="/images/csa.png"
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <span className="hidden sm:inline font-bold text-gray-800 text-lg truncate">
            Product Catalog
          </span>
        </div>

        {/* Search Input */}
        {onSearch && (
          <div className="flex-1 min-w-[150px] justify-center flex md:mr-32">
            <input
              type="text"
              placeholder={placeholder}
              onChange={(e) => onSearch(e.target.value)}
              className="w-[95%] md:w-1/2 px-3 py-2 rounded-lg shadow-sm text-xs md:text-base focus:outline-none"
            />
          </div>
        )}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="cursor-pointer bg-red-400 hover:bg-red-600 text-white px-3 mr-2 py-2 md:px-4 md:py-2 rounded-lg shadow-md font-medium transition flex items-center justify-center"
        >
          <FaSignOutAlt className=" w-[18px] h-[18px] md:w-5 md:h-5" />
        </button>
      </div>
    </header>
  );
}
