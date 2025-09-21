import { useParams, useNavigate } from "react-router-dom";

import { products } from "../../data/products";

import { useProductFilter } from "../../hooks/useProductFilter";

import Header from "../../components/layout/Header";

import Pagination from "../../components/common/Pagination";
import BackButton from "../../components/common/BackButton";
import ProductGrid from "../../components/grid/ProductGrid"; // Import komponen

export default function ProductPage() {
  const { brandId } = useParams();
  const navigate = useNavigate();

  // Filter produk awal berdasarkan brandId
  const brandProducts = products.filter((p) => p.brandId === brandId);

  // Gunakan custom hook untuk semua logika state, filter, dan paginasi
  const {
    setSearchQuery,
    currentPage,
    setCurrentPage,
    currentProducts,
    filteredProductsCount,
    itemsPerPage,
  } = useProductFilter(brandProducts);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onSearch={setSearchQuery}
        placeholder="Cari produk, promo, atau kode"
      />

      <div className="pt-[90px] md:pt-28 px-6 max-w-6xl mx-auto flex flex-row flex-wrap items-center justify-between gap-2 mb-6">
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
          onCardClick={(productId) => navigate(`/detail/${productId}`)}
        />
      </div>
    </div>
  );
}
