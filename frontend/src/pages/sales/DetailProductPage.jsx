import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { products } from "../../data/products";
import { campaigns } from "../../data/campaigns";
import Header from "../../components/layout/Header";
import BackButton from "../../components/common/BackButton";

export default function DetailProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.productId === productId);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!product) return <p className="p-6">Produk tidak ditemukan.</p>;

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
    <div className="min-h-screen bg-gray-50 pb-10">
      <Header />

      {/* Tombol Back */}
      <div className="pt-[90px] md:pt-28 px-6 max-w-6xl mx-auto">
        <BackButton onClick={() => navigate(-1)} />
      </div>

      {/* Container side-by-side */}
      <div className="mt-6 px-6 max-w-6xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Gambar di kiri */}
        <div className="md:w-1/2 bg-gray-100 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Detail di kanan */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {product.name}
            </h2>
            <p className="text-gray-600 mb-4">{product.description}</p>

            <div className="grid grid-cols-2 gap-4 text-gray-700">
              <div>
                <span className="font-semibold">Varian:</span> {product.variant}
              </div>
              <div>
                <span className="font-semibold">UOM:</span> {product.uom}
              </div>
              <div>
                <span className="font-semibold">Konversi UOM:</span>{" "}
                {product.uomConv}
              </div>

              {/* Harga per unit */}
              <div>
                <span className="font-semibold">Harga (inc PPN):</span>{" "}
                {campaign && campaign.discountValueUnit != null ? (
                  <span>
                    <span className="line-through text-gray-400 mr-2">
                      Rp {product.priceIncPpn.toLocaleString()}
                    </span>
                    <span className="text-blue-600 font-bold">
                      Rp {finalPriceUnit.toLocaleString()}
                    </span>
                  </span>
                ) : (
                  <span className="text-blue-600 font-bold">
                    Rp {finalPriceUnit.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Harga per carton */}
              <div>
                <span className="font-semibold">Harga Carton:</span>{" "}
                {campaign && campaign.discountValueCtn != null ? (
                  <span>
                    <span className="line-through text-gray-400 mr-2">
                      Rp {product.priceCtn.toLocaleString()}
                    </span>
                    <span className="text-blue-600 font-bold">
                      Rp {finalPriceCtn.toLocaleString()}
                    </span>
                  </span>
                ) : (
                  <span className="text-blue-600 font-bold">
                    Rp {finalPriceCtn.toLocaleString()}
                  </span>
                )}
              </div>

              <div>
                <span className="font-semibold">Harga Carton:</span> Rp{" "}
                {product.priceCtn.toLocaleString()}
              </div>
            </div>

            {/* Tombol lihat promo */}
            {campaign && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="cursor-pointer mt-4 inline-flex items-center px-4 py-2 bg-red-500 text-white font-semibold rounded-md shadow hover:bg-red-600 transition"
              >
                🔥 Lihat Promo
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modal Promo */}
      {isModalOpen && campaign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-xl shadow-lg w-11/12 md:w-2/3 lg:w-1/2 p-6 relative animate-fadeIn">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute cursor-pointer top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <h3 className="text-xl md:text-2xl font-bold text-red-600 mb-4">
              {campaign.name}
            </h3>
            <img
              src={campaign.image}
              alt={campaign.name}
              className="mx-auto h-48 bg-black md:h-64 object-contain rounded-lg mb-4"
            />
            <p className="text-gray-700">{campaign.desc}</p>
            {campaign.discountValue != null && (
              <p className="text-green-600 font-semibold mt-2">
                Diskon: {campaign.discountValue * 100}%
              </p>
            )}
          </div>
        </div>
      )}

      {/* Animasi fadeIn */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
}
