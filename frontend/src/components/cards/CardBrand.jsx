export default function CardBrand({ brand, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 flex flex-col items-center cursor-pointer transition-transform hover:scale-105"
    >
      <img
        src={brand.image}
        alt={brand.name}
        className="w-24 h-24 object-contain mb-4"
      />
      <h3 className="text-lg font-semibold text-gray-800">{brand.name}</h3>
    </div>
  );
}
