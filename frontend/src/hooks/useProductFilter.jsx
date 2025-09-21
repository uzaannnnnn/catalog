import { useState, useMemo } from "react";
import { campaigns } from "../data/campaigns";

export function useProductFilter(initialProducts) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = window.innerWidth < 768 ? 6 : 8;

  // Filter produk sesuai search query (nama, productId, campaign name)
  // useMemo digunakan agar proses filter yang berat ini tidak dijalankan di setiap render,
  // hanya ketika initialProducts atau searchQuery berubah.
  const filteredProducts = useMemo(() => {
    return initialProducts.filter((p) => {
      const campaign = campaigns.find((c) => c.id === p.campaignId);
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.productId.toLowerCase().includes(q) ||
        (campaign && campaign.name.toLowerCase().includes(q))
      );
    });
  }, [initialProducts, searchQuery]);

  // Logika paginasi
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Kembalikan semua state dan data yang dibutuhkan oleh komponen
  return {
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    currentProducts, // produk untuk halaman saat ini
    filteredProductsCount: filteredProducts.length, // total produk setelah difilter
    itemsPerPage,
  };
}
