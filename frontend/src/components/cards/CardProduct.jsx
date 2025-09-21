import { campaigns } from "../../data/campaigns";

export default function CardProduct({ product, onClick }) {
  // Cari data campaign sesuai campaignId
  const campaign = campaigns.find((c) => c.id === product.campaignId);

  // Hitung harga final per unit
  const finalPriceUnit =
    campaign && campaign.discountValueUnit != null
      ? Math.round(product.priceIncPpn * (1 - campaign.discountValueUnit))
      : product.priceIncPpn;

  // Hitung harga final per carton
  const finalPriceCtn =
    campaign && campaign.discountValueCtn != null
      ? Math.round(product.priceCtn * (1 - campaign.discountValueCtn))
      : product.priceCtn;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl p-4 cursor-pointer transition-transform hover:scale-105 flex flex-col relative"
    >
      {/* Badge / Button Promo */}
      {campaign && (
        <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
          Promo
        </div>
      )}

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-32 object-contain rounded-lg mb-3"
      />
      <h3 className="font-semibold text-gray-800 text-base line-clamp-2 mb-1">
        {product.name}
      </h3>
      <p className="text-xs text-gray-500">Kode: {product.productId}</p>
      <p className="text-xs text-gray-500">Varian: {product.variant}</p>

      {/* Harga per unit */}
      <div className="mt-2">
        {campaign && campaign.discountValueUnit != null ? (
          <div>
            <p className="text-xs text-gray-400 line-through">
              Rp {product.priceIncPpn.toLocaleString()}
            </p>
            <p className="text-blue-600 font-bold text-lg">
              Rp {finalPriceUnit.toLocaleString()}
            </p>
          </div>
        ) : (
          <p className="text-blue-600 font-bold text-lg">
            Rp {finalPriceUnit.toLocaleString()}
          </p>
        )}
      </div>

      {/* Harga per carton */}
      <div className="mt-1 text-sm">
        {campaign && campaign.discountValueCtn != null ? (
          <div>
            <p className="text-xs text-gray-400 line-through">
              Rp {product.priceCtn.toLocaleString()}
            </p>
            <p className="text-green-600 font-semibold">
              Rp {finalPriceCtn.toLocaleString()} / carton
            </p>
          </div>
        ) : (
          <p className="text-gray-700">
            Rp {finalPriceCtn.toLocaleString()} / carton
          </p>
        )}
      </div>

      {/* Optional: keterangan promo */}
      {campaign && (
        <span className="text-xs font-medium text-red-500 mt-1">
          🔥 {campaign.name}
        </span>
      )}
    </div>
  );
}
