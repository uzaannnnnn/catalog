import { useParams, useNavigate } from "react-router-dom";

import { products } from "../../data/products";

import { useProductFilter } from "../../hooks/useProductFilter"; // Import hook

import AdminLayout from "../../layouts/AdminLayout";
import BackButton from "../../components/common/BackButton";
import Pagination from "../../components/common/Pagination";
import ProductGrid from "../../components/grid/ProductGrid"; // Import komponen

export default function AdminProductPage() {
  const { brandId } = useParams();
  const navigate = useNavigate();

  const brandProducts = products.filter((p) => p.brandId === brandId);

  // Gunakan custom hook yang sama persis
  const {
    setSearchQuery,
    currentPage,
    setCurrentPage,
    currentProducts,
    filteredProductsCount,
    itemsPerPage,
  } = useProductFilter(brandProducts);

  return (
    <AdminLayout
      onSearch={setSearchQuery}
      placeholder="Cari produk, promo, atau kode"
    >
      <div className="px-6 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 mb-6">
        <BackButton onClick={() => navigate(-1)} />
        {filteredProductsCount > itemsPerPage && (
          <Pagination
            totalItems={filteredProductsCount}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            itemsPerPageDesktop={8}
            itemsPerPageMobile={6}
          />
        )}
      </div>

      <div className="pb-12 px-2 mx-auto max-w-6xl">
        <ProductGrid
          paginatedProducts={currentProducts}
          totalBrandProductsCount={brandProducts.length}
          totalFilteredCount={filteredProductsCount}
          onCardClick={(productId) => navigate(`/admin/detail/${productId}`)}
        />
      </div>
    </AdminLayout>
  );
}
