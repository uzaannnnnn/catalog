import CardBrand from "../cards/CardBrand";
import EmptyState from "../common/EmptyState";

export default function BrandGrid({ brands, onCardClick }) {
  if (brands.length === 0) {
    return (
      <EmptyState
        icon="🔍"
        title="Brand tidak ditemukan"
        subtitle="Coba cari dengan kata kunci lain"
      />
    );
  }

  return (
    <div className="px-2 max-w-6xl mx-auto mt-2 pb-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {brands.map((b) => (
        <CardBrand
          key={b.id}
          brand={b}
          onClick={() => onCardClick(b.brandId)}
        />
      ))}
    </div>
  );
}
