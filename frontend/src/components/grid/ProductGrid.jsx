import CardProduct from "../cards/CardProduct";

export default function ProductGrid({
  paginatedProducts,
  totalBrandProductsCount,
  totalFilteredCount,
  onCardClick,
}) {
  // CASE 1: Belum ada produk sama sekali untuk brand ini
  if (totalBrandProductsCount === 0) {
    return (
      <div className="text-center text-gray-500 py-12">
        <div className="text-5xl mb-4">📦</div>
        <p className="text-lg font-semibold">Belum ada produk</p>
        <p className="text-sm text-gray-400">
          Tambahkan produk baru untuk brand ini
        </p>
      </div>
    );
  }

  // CASE 2: Ada produk, tapi tidak cocok dengan pencarian
  if (totalFilteredCount === 0) {
    return (
      <div className="text-center text-gray-500 py-12">
        <div className="text-5xl mb-4">🔍</div>
        <p className="text-lg font-semibold">Produk tidak ditemukan</p>
        <p className="text-sm text-gray-400">
          Coba cari dengan kata kunci lain
        </p>
      </div>
    );
  }

  // CASE 3: Ada produk → tampilkan grid
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {paginatedProducts.map((p) => (
        <CardProduct
          key={p.id}
          product={p}
          onClick={() => onCardClick(p.productId)}
        />
      ))}
    </div>
  );
}
