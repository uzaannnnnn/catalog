import { useState, useEffect, useRef } from "react";
import Header from "../../components/layout/Header";
import AdminFootbar from "../../components/common/AdminFootbar";
import { FiEdit2, FiTrash2, FiX, FiSave, FiPlus } from "react-icons/fi";
import Pagination from "../../components/common/Pagination";
import { products as initialProducts } from "../../data/products"; // pake data products
import { brands } from "../../data/brands";
import { campaigns } from "../../data/campaigns";

const formatRupiah = (number) => {
  if (!number && number !== 0) return "";
  return "Rp " + Number(number).toLocaleString("id-ID");
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [searchQuery, setSearchQuery] = useState("");

  // --- Modal / Wizard states ---
  const [showModal, setShowModal] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [step, setStep] = useState(1);

  // --- New product states (wizard) ---
  const [newBrandId, setNewBrandId] = useState("");
  const [newName, setNewName] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newVariant, setNewVariant] = useState("");
  const [newUom, setNewUom] = useState("");
  const [newPriceIncPpn, setNewPriceIncPpn] = useState("");
  const [newUomConv, setNewUomConv] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [newCampaignId, setNewCampaignId] = useState("");
  const [newStockCode, setNewStockCode] = useState("");

  const [editBrandId, setEditBrandId] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editVariant, setEditVariant] = useState("");
  const [editUom, setEditUom] = useState("");
  const [editPriceIncPpn, setEditPriceIncPpn] = useState("");
  const [editUomConv, setEditUomConv] = useState("");
  const [editStockCode, setEditStockCode] = useState("");
  const [editCampaignId, setEditCampaignId] = useState("");

  const priceCtn = (Number(newPriceIncPpn) || 0) * (Number(newUomConv) || 0);

  const containerRef = useRef(null);

  // --- CRUD Handlers ---
  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.productId !== id));
  };

  const handleStartEdit = (product) => {
    setEditingId(product.productId);
    setEditName(product.name || "");
    setEditBrandId(product.brandId || "");
    setEditDescription(product.description || "");
    setEditVariant(product.variant || "");
    setEditUom(product.uom || "");
    setEditPriceIncPpn(product.priceIncPpn || "");
    setEditUomConv(product.uomConv || "");
    setEditStockCode(product.productId || "");
    setEditCampaignId(product.campaignId || ""); // <-- ini
    setEditImage(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditName("");
    setEditImage(null);
  };

  const handleSave = (id) => {
    setProducts(
      products.map((p) =>
        p.productId === id
          ? {
              ...p,
              name: editName,
              image: editImage ? URL.createObjectURL(editImage) : p.image,
            }
          : p
      )
    );
    setEditingId(null);
    setEditName("");
    setEditImage(null);
  };

  const handleAdd = () => {
    const newProduct = {
      id: Date.now().toString(),
      productId: newStockCode, // pakai stok/code user input
      brandId: newBrandId,
      name: newName,
      description: newDescription,
      variant: newVariant,
      uom: newUom,
      priceIncPpn: Number(newPriceIncPpn) || 0,
      uomConv: Number(newUomConv) || 0,
      priceCtn,
      image: newImage ? URL.createObjectURL(newImage) : "",
      campaignId: newCampaignId || null,
    };

    setProducts([...products, newProduct]);

    // reset form
    setStep(1);
    setNewBrandId("");
    setNewName("");
    setNewDescription("");
    setNewVariant("");
    setNewUom("");
    setNewPriceIncPpn("");
    setNewUomConv("");
    setNewImage(null);
    setNewCampaignId("");
    setNewStockCode("");
    closeModal();
  };

  const openModal = () => {
    setShowModal(true);
    setStep(1);
    requestAnimationFrame(() => setIsOpening(true));
  };

  const closeModal = () => {
    setIsClosing(true);
    setIsOpening(false);
    setTimeout(() => {
      setShowModal(false);
      setIsClosing(false);
    }, 300);
  };

  // --- Filter & Pagination ---
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // --- Drag & Drop handler ---
  const handleDropNew = (e) => {
    e.preventDefault();
    setNewImage(null);
    setNewImage(e.dataTransfer.files && e.dataTransfer.files[0]);
  };

  const handleDropEdit = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setEditImage(e.dataTransfer.files[0]);
    }
  };

  const isStep2Valid =
    newName.trim() &&
    newDescription.trim() &&
    newVariant.trim() &&
    newUom.trim() &&
    newPriceIncPpn &&
    newUomConv &&
    newStockCode.trim();

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50 pb-20">
      <Header
        placeholder="Search products..."
        onSearch={(value) => setSearchQuery(value)}
      />

      <div className="pt-[90px] md:pt-28 px-6 max-w-5xl mx-auto md:mb-7">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Manage Products</h1>

          {/* Tombol Add Product (desktop) */}
          <button
            onClick={openModal}
            className="hidden md:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow-md cursor-pointer"
          >
            <FiPlus /> Add Product
          </button>

          {/* Tombol Add Product (mobile, hanya ikon) */}
          <button
            onClick={openModal}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 hover:bg-green-600 text-white shadow-lg cursor-pointer"
          >
            <FiPlus size={20} />
          </button>
        </div>

        {/* Pagination */}
        <div className="mb-3 md:mb-5 flex justify-center md:justify-end">
          <Pagination
            totalItems={filteredProducts.length}
            currentPage={currentPage}
            onPageChange={(page) => setCurrentPage(page)}
            onItemsPerPageChange={(num) => setItemsPerPage(num)}
          />
        </div>

        {/* List products */}
        <div className="grid grid-cols-1 gap-6">
          {paginatedProducts.map((product) => (
            <div
              key={product.productId}
              className="bg-white shadow-md rounded-xl p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={
                      editingId === product.productId && editImage
                        ? URL.createObjectURL(editImage)
                        : product.image
                    }
                    alt={product.name}
                    className="w-16 h-16 object-contain"
                  />
                  <div>
                    <h3 className="text-sm md:text-lg font-semibold">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      ID: {product.productId}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {editingId === product.productId ? (
                    <button
                      onClick={handleCancel}
                      className="p-2 rounded-lg bg-red-500 hover:bg-red-600 cursor-pointer"
                    >
                      <FiX size={18} className="text-white" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartEdit(product)}
                      className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 cursor-pointer"
                    >
                      <FiEdit2 size={18} className="text-white" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(product.productId)}
                    className="p-2 rounded-lg bg-red-500 hover:bg-red-600 cursor-pointer"
                  >
                    <FiTrash2 size={18} className="text-white" />
                  </button>
                </div>
              </div>

              {/* ===== expandable edit form (RESTORED) ===== */}
              <div
                className={`transition-all duration-500 overflow-hidden ${
                  editingId === product.productId
                    ? "max-h-[1000px] mt-4 opacity-100"
                    : "max-h-0 mt-0 opacity-0"
                }`}
              >
                <div className="border-t pt-4 space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {/* Brand */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Brand
                      </label>
                      <select
                        value={editBrandId}
                        onChange={(e) => setEditBrandId(e.target.value)}
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none "
                      >
                        {brands.map((b) => (
                          <option
                            key={b.id}
                            value={b.id}
                            className="text-xs md:text-base"
                          >
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Stock Code / Product ID */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Stock Code
                      </label>
                      <input
                        type="text"
                        value={editStockCode}
                        onChange={(e) => setEditStockCode(e.target.value)}
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                      />
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Description
                    </label>
                    <input
                      type="text"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                    />
                  </div>

                  {/* Variant + UOM */}
                  <div className="grid grid-cols-2  gap-2">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Variant
                      </label>
                      <input
                        type="text"
                        value={editVariant}
                        onChange={(e) => setEditVariant(e.target.value)}
                        placeholder="Variant"
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        UoM
                      </label>
                      <input
                        type="text"
                        value={editUom}
                        onChange={(e) => setEditUom(e.target.value)}
                        placeholder="UOM"
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                      />
                    </div>
                  </div>

                  {/* Price + UOM Conv + Price per Carton*/}
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Price / pcs
                      </label>
                      <input
                        type="text"
                        value={
                          editPriceIncPpn
                            ? "Rp " +
                              Number(editPriceIncPpn).toLocaleString("id-ID")
                            : ""
                        }
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, "");
                          setEditPriceIncPpn(value ? Number(value) : "");
                        }}
                        placeholder="Price Inc PPN"
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Konversi UoM
                      </label>
                      <input
                        type="number"
                        value={editUomConv}
                        onChange={(e) => setEditUomConv(e.target.value)}
                        placeholder="UOM Conv"
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Price / Carton
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={
                          editPriceIncPpn && editUomConv
                            ? "Rp " +
                              Number(
                                editPriceIncPpn * editUomConv
                              ).toLocaleString("id-ID")
                            : ""
                        }
                        placeholder="Price per Carton"
                        className="w-full shadow-md rounded-lg px-3 py-2 bg-gray-100 outline-none"
                      />
                    </div>
                  </div>

                  {/* Image */}
                  <div className="grid md:grid-cols-2">
                    <div className="mb-3">
                      <label className="block text-sm font-medium mb-2">
                        Image
                      </label>
                      <div
                        className={`w-32 h-32 md:w-56 md:h-56 flex items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition ${
                          dragActive
                            ? "bg-blue-50 border-blue-400"
                            : "hover:bg-gray-50"
                        }`}
                        onClick={() =>
                          document
                            .getElementById(
                              `editImageInput-${product.productId}`
                            )
                            .click()
                        }
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragActive(true);
                        }}
                        onDragLeave={() => setDragActive(false)}
                        onDrop={handleDropEdit}
                      >
                        {editImage ? (
                          <img
                            src={URL.createObjectURL(editImage)}
                            alt="new preview"
                            className="w-full h-full object-contain rounded"
                          />
                        ) : (
                          <img
                            src={product.image}
                            alt="old preview"
                            className="w-full h-full object-contain rounded"
                          />
                        )}
                      </div>
                      <input
                        id={`editImageInput-${product.productId}`}
                        type="file"
                        accept="image/*"
                        onChange={(e) => setEditImage(e.target.files[0])}
                        className="hidden"
                      />
                    </div>

                    {/* Campaign */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Campaign (Promo)
                      </label>
                      <select
                        value={editCampaignId}
                        onChange={(e) => setEditCampaignId(e.target.value)}
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                      >
                        <option value="" className="text-xs md:text-base">
                          -- No Campaign --
                        </option>
                        {campaigns.map((c) => (
                          <option
                            key={c.id}
                            value={c.id}
                            className="text-xs md:text-base"
                          >
                            {c.name}
                          </option>
                        ))}
                      </select>
                      {/* Preview campaign detail */}
                      {editCampaignId && (
                        <div className="mt-2 p-2 shadow-md rounded-lg bg-gray-50 flex flex-col gap-1">
                          <p>
                            <b>Campaign:</b>{" "}
                            {
                              campaigns.find((c) => c.id === editCampaignId)
                                ?.name
                            }
                          </p>
                          <p>
                            <b>Detail:</b>{" "}
                            {
                              campaigns.find((c) => c.id === editCampaignId)
                                ?.desc
                            }
                          </p>
                          {campaigns.find((c) => c.id === editCampaignId)
                            ?.image && (
                            <img
                              src={
                                campaigns.find((c) => c.id === editCampaignId)
                                  ?.image
                              }
                              alt="promo"
                              className="h-24 object-contain rounded mt-2"
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleSave(product.productId)}
                    disabled={!editName.trim() || !editStockCode.trim()}
                    className={`h-10 px-6 flex items-center gap-2 rounded-lg text-white ${
                      !editName.trim() || !editStockCode.trim()
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-green-500 hover:bg-green-600 cursor-pointer"
                    }`}
                  >
                    <FiSave /> Save
                  </button>
                </div>
              </div>

              {/* ===== end expandable edit form ===== */}
            </div>
          ))}
        </div>
      </div>

      <AdminFootbar />

      {/* --- Modal Add Product (Wizard 3 Step) --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-1">
          <div
            className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 
        ${isOpening && !isClosing ? "opacity-100" : "opacity-0"}`}
            onClick={closeModal}
          />
          <div
            className={`relative bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-auto transform transition-all duration-300
        ${
          isOpening && !isClosing
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95"
        }`}
          >
            <h2 className="text-xl font-semibold mb-4">Add New Product</h2>

            {/* Progress indicator */}
            <div className="flex justify-between mb-6 gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`flex-1 text-center py-2 shadow-md rounded-lg text-sm font-medium ${
                    step === s
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  Step {s}
                </div>
              ))}
            </div>

            {/* Step 1 - Select Brand + Logo */}
            {step === 1 && (
              <div className="flex items-center gap-4">
                <select
                  value={newBrandId}
                  onChange={(e) => setNewBrandId(e.target.value)}
                  className="flex-1 shadow-md rounded-lg px-3 py-2 outline-none"
                >
                  <option value="" className="text-xs md:text-base">
                    -- Pilih Brand --
                  </option>
                  {brands.map((b) => (
                    <option
                      key={b.id}
                      value={b.id}
                      className="text-xs md:text-base"
                    >
                      {b.name}
                    </option>
                  ))}
                </select>
                {newBrandId &&
                  brands.find((b) => b.id === newBrandId)?.image && (
                    <img
                      src={brands.find((b) => b.id === newBrandId)?.image}
                      alt="logo"
                      className="h-12 w-12 object-contain shadow-md rounded"
                    />
                  )}
              </div>
            )}

            {/* Step 2 - Inputs + Modern Drag & Drop */}
            {step === 2 && (
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  value={newStockCode}
                  onChange={(e) => setNewStockCode(e.target.value)}
                  placeholder="Stock Code (Product ID)"
                  className="shadow-md col-span-2 outline-none rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Product name"
                  className="col-span-2 shadow-md outline-none rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Description"
                  className="col-span-2 shadow-md outline-none rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  value={newVariant}
                  onChange={(e) => setNewVariant(e.target.value)}
                  placeholder="Variant"
                  className="shadow-md outline-none rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  value={newUom}
                  onChange={(e) => setNewUom(e.target.value)}
                  placeholder="UOM"
                  className="shadow-md outline-none rounded-lg px-3 py-2"
                />

                {/* Price Inc PPN dengan format live Rupiah */}
                <div className="col-span-1 flex flex-col">
                  <input
                    type="text"
                    value={
                      newPriceIncPpn
                        ? "Rp " + Number(newPriceIncPpn).toLocaleString("id-ID")
                        : ""
                    }
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, ""); // hanya angka
                      setNewPriceIncPpn(value ? Number(value) : "");
                    }}
                    placeholder="Price Inc PPN"
                    className="shadow-md outline-none rounded-lg px-3 py-2"
                  />
                </div>

                {/* UOM Conv */}
                <input
                  type="number"
                  value={newUomConv}
                  onChange={(e) => setNewUomConv(e.target.value)}
                  placeholder="UOM Conv"
                  className="shadow-md outline-none rounded-lg px-3 py-2"
                />

                {/* Price per Carton */}
                <div className="col-span-1 flex flex-col">
                  <input
                    type="text"
                    readOnly
                    value={
                      priceCtn
                        ? "Rp " + Number(priceCtn).toLocaleString("id-ID")
                        : ""
                    }
                    placeholder="Price per Carton"
                    className="shadow-md outline-none rounded-lg px-3 py-2 bg-gray-100"
                  />
                </div>

                {/* Modern drag & drop */}
                <div
                  className={`col-span-2 h-32 flex items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition ${
                    newImage ? "border-blue-500 bg-blue-50" : "hover:bg-gray-50"
                  }`}
                  onClick={() =>
                    document.getElementById("newImageInput").click()
                  }
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    setNewImage(e.dataTransfer.files[0]);
                  }}
                >
                  {newImage ? (
                    <img
                      src={URL.createObjectURL(newImage)}
                      alt="preview"
                      className="h-full object-contain rounded"
                    />
                  ) : (
                    <div className="flex flex-col items-center">
                      <FiPlus className="text-gray-400 mb-1" size={20} />
                      <span className="text-gray-500 text-xs">
                        Tarik atau Klik Untuk Upload
                      </span>
                    </div>
                  )}
                  <input
                    id="newImageInput"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setNewImage(e.target.files[0])}
                    className="hidden"
                  />
                </div>
              </div>
            )}

            {/* Step 3 - Campaign + Image Detail */}
            {step === 3 && (
              <div className="flex flex-col gap-4">
                <select
                  value={newCampaignId}
                  onChange={(e) => setNewCampaignId(e.target.value)}
                  className="shadow-md outline-none rounded-lg px-3 py-2"
                >
                  <option value="" className="text-xs md:text-base">
                    -- Pilih Campaign (optional) --
                  </option>
                  {campaigns.map((c) => (
                    <option
                      key={c.id}
                      value={c.id}
                      className="text-xs md:text-base"
                    >
                      {c.name}
                    </option>
                  ))}
                </select>
                {newCampaignId && (
                  <div className="p-3 shadow-md rounded-lg bg-gray-50 flex flex-col gap-2">
                    <p>
                      <b>Campaign:</b>{" "}
                      {campaigns.find((c) => c.id === newCampaignId)?.name}
                    </p>
                    <p>
                      <b>Detail:</b>{" "}
                      {campaigns.find((c) => c.id === newCampaignId)?.desc}
                    </p>
                    {campaigns.find((c) => c.id === newCampaignId)?.image && (
                      <img
                        src={
                          campaigns.find((c) => c.id === newCampaignId)?.image
                        }
                        alt="promo"
                        className="h-32 object-contain rounded"
                      />
                    )}
                    {newImage && (
                      <div className="mt-2">
                        <p className="text-sm text-gray-500">Preview Image:</p>
                        <img
                          src={URL.createObjectURL(newImage)}
                          alt="detail"
                          className="h-32 object-contain rounded"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Footer buttons */}
            <div className="flex justify-between mt-6">
              {/* Cancel button hanya di Step 1 */}
              {step === 1 && (
                <button
                  onClick={closeModal}
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 shadow-md cursor-pointer"
                >
                  Cancel
                </button>
              )}
              {/* Back button */}
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 shadow-md cursor-pointer"
                >
                  Back
                </button>
              )}
              {/* Next / Submit button */}
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={step === 2 && !isStep2Valid}
                  className={`px-4 py-2 rounded-lg shadow-md text-white ${
                    step === 1 && !newBrandId
                      ? "bg-gray-400 cursor-not-allowed"
                      : step === 2 && !isStep2Valid
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-500 hover:bg-blue-600 cursor-pointer"
                  }`}
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleAdd}
                  disabled={!newName.trim()}
                  className={`px-4 py-2 rounded-lg shadow-md text-white ${
                    !newName.trim()
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-500 hover:bg-green-600 cursor-pointer"
                  }`}
                >
                  Submit
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
