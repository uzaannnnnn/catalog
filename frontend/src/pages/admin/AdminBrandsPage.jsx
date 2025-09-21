import { useState, useEffect, useRef } from "react";
import Header from "../../components/layout/Header";
import AdminFootbar from "../../components/common/AdminFootbar";
import { brands as initialBrands } from "../../data/brands";
import { FiEdit2, FiTrash2, FiX, FiSave, FiPlus } from "react-icons/fi";
import Pagination from "../../components/common/Pagination";

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState(initialBrands);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [searchQuery, setSearchQuery] = useState("");

  // state tambah brand baru
  const [newName, setNewName] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [newDragActive, setNewDragActive] = useState(false);

  // modal
  const [showModal, setShowModal] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const containerRef = useRef(null);

  const handleDelete = (id) => {
    setBrands(brands.filter((b) => b.id !== id));
  };

  const handleStartEdit = (brand) => {
    setEditingId(brand.id);
    setEditName(brand.name);
    setEditImage(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditName("");
    setEditImage(null);
  };

  const handleSave = (id) => {
    setBrands(
      brands.map((b) =>
        b.id === id
          ? {
              ...b,
              name: editName,
              image: editImage ? URL.createObjectURL(editImage) : b.image,
            }
          : b
      )
    );
    setEditingId(null);
    setEditName("");
    setEditImage(null);
  };

  const handleAdd = () => {
    const newBrand = {
      id: Date.now().toString(),
      brandId: newName.toLowerCase().replace(/\s+/g, "_"),
      name: newName,
      image: URL.createObjectURL(newImage),
    };
    setBrands([...brands, newBrand]);
    setNewName("");
    setNewImage(null);
    closeModal();
  };

  const openModal = () => {
    setShowModal(true);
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

  // Filter brands sesuai search
  const filteredBrands = brands.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedBrands = filteredBrands.slice(startIndex, endIndex);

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
    setNewDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setNewImage(e.dataTransfer.files[0]);
    }
  };

  const handleDropEdit = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setEditImage(e.dataTransfer.files[0]);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50 pb-20">
      <Header
        placeholder="Search brands..."
        onSearch={(value) => setSearchQuery(value)}
      />

      <div className="pt-[90px] md:pt-28 px-6 max-w-4xl mx-auto md:mb-7">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Manage Brands</h1>

          {/* Tombol Add Brand (desktop) */}
          <button
            onClick={openModal}
            className="hidden md:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg cursor-pointer shadow-md"
          >
            <FiPlus /> Add Brand
          </button>

          {/* Tombol Add Brand (mobile, hanya ikon) */}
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
            totalItems={filteredBrands.length}
            currentPage={currentPage}
            onPageChange={(page) => setCurrentPage(page)}
            onItemsPerPageChange={(num) => setItemsPerPage(num)}
          />
        </div>

        {/* List brand */}
        <div className="grid grid-cols-1 gap-6">
          {paginatedBrands.map((brand) => (
            <div key={brand.id} className="bg-white shadow-md rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={
                      editingId === brand.id && editImage
                        ? URL.createObjectURL(editImage)
                        : brand.image
                    }
                    alt={brand.name}
                    className="w-16 h-16 object-contain"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{brand.name}</h3>
                    <p className="text-sm text-gray-500">ID: {brand.brandId}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {editingId === brand.id ? (
                    <button
                      onClick={handleCancel}
                      className="p-2 rounded-lg bg-red-500 hover:bg-red-600 cursor-pointer"
                    >
                      <FiX size={18} className="text-white" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartEdit(brand)}
                      className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 cursor-pointer"
                    >
                      <FiEdit2 size={18} className="text-white" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(brand.id)}
                    className="p-2 rounded-lg bg-red-500 hover:bg-red-600 cursor-pointer"
                  >
                    <FiTrash2 size={18} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Expandable edit form */}
              <div
                className={`transition-all duration-500 overflow-hidden ${
                  editingId === brand.id
                    ? "max-h-[600px] mt-4 opacity-100"
                    : "max-h-0 mt-0 opacity-0"
                }`}
              >
                <div className="border-t pt-4 space-y-4">
                  {/* Input nama */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Edit Brand Name
                    </label>
                    <input
                      type="text"
                      value={editingId === brand.id ? editName : ""}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && editName.trim()) {
                          handleSave(brand.id);
                        }
                      }}
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  {/* Upload + Save sejajar */}
                  <div className="flex items-end justify-between">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Edit Brand Image
                      </label>
                      <div
                        className={`w-24 h-24 flex items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition ${
                          dragActive
                            ? "bg-blue-50 border-blue-400"
                            : "hover:bg-gray-50"
                        }`}
                        onClick={() =>
                          document
                            .getElementById(`editImageInput-${brand.id}`)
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
                            src={brand.image}
                            alt="old preview"
                            className="w-full h-full object-contain rounded"
                          />
                        )}
                      </div>
                      <input
                        id={`editImageInput-${brand.id}`}
                        type="file"
                        accept="image/*"
                        onChange={(e) => setEditImage(e.target.files[0])}
                        className="hidden"
                      />
                    </div>

                    <button
                      onClick={() => handleSave(brand.id)}
                      disabled={!editName.trim()}
                      className={`h-10 px-6 flex items-center gap-2 rounded-lg text-white  ${
                        !editName.trim()
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-green-500 hover:bg-green-600 cursor-pointer"
                      }`}
                    >
                      <FiSave /> Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AdminFootbar />

      {/* Modal Add Brand */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-1">
          {/* Backdrop blur */}
          <div
            className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 
    ${isOpening && !isClosing ? "opacity-100" : "opacity-0"}`}
            onClick={closeModal}
          />

          {/* Modal content */}
          <div
            className={`relative bg-white rounded-xl shadow-lg p-6 w-full max-w-md mx-auto transform transition-all duration-300
    ${
      isOpening && !isClosing ? "opacity-100 scale-100" : "opacity-0 scale-95"
    }`}
          >
            <h2 className="text-xl font-semibold mb-4">Add New Brand</h2>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newName.trim() && newImage) {
                    handleAdd();
                  }
                }}
                placeholder="Brand name"
                className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <div>
                <label className="block text-sm font-medium mb-2">
                  Upload Image
                </label>
                <div
                  className={`w-32 h-32 flex items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition ${
                    newDragActive
                      ? "bg-blue-50 border-blue-400"
                      : "hover:bg-gray-50"
                  }`}
                  onClick={() =>
                    document.getElementById("newImageInput").click()
                  }
                  onDragOver={(e) => {
                    e.preventDefault();
                    setNewDragActive(true);
                  }}
                  onDragLeave={() => setNewDragActive(false)}
                  onDrop={handleDropNew}
                >
                  {newImage ? (
                    <img
                      src={URL.createObjectURL(newImage)}
                      alt="preview"
                      className="w-full h-full object-contain rounded"
                    />
                  ) : (
                    <div className=" flex flex-col items-center">
                      <FiPlus className="text-gray-400 mb-1" size={20} />
                      <span className="text-gray-500 text-xs">
                        Tarik atau Klik
                      </span>
                    </div>
                  )}
                </div>
                <input
                  id="newImageInput"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setNewImage(e.target.files[0])}
                  className="hidden"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAdd}
                  disabled={!newName.trim() || !newImage}
                  className={`px-4 py-2 rounded-lg text-white ${
                    !newName.trim() || !newImage
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-500 hover:bg-green-600 cursor-pointer"
                  }`}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
