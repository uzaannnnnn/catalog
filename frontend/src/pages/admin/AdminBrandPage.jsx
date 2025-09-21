import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { brands } from "../../data/brands";

import AdminLayout from "../../layouts/AdminLayout";
import Pagination from "../../components/common/Pagination";
import BrandGrid from "../../components/grid/BrandGrid";

export default function AdminBrandPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = window.innerWidth < 768 ? 6 : 8;

  const filteredBrands = brands.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBrands = filteredBrands.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleCardClick = (brandId) => {
    navigate(`/admin/product/${brandId}`);
  };

  return (
    <AdminLayout onSearch={setSearchQuery} placeholder="Cari brand">
      <div className="px-6 max-w-6xl mx-auto">
        {filteredBrands.length > itemsPerPage && (
          <div className="flex justify-center md:justify-end">
            <Pagination
              totalItems={filteredBrands.length}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              itemsPerPageDesktop={8}
              itemsPerPageMobile={6}
            />
          </div>
        )}

        <BrandGrid brands={currentBrands} onCardClick={handleCardClick} />
      </div>
    </AdminLayout>
  );
}
