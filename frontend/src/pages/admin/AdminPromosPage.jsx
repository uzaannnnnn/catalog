import { useState, useEffect, useRef } from "react";
import Header from "../../components/layout/Header";
import AdminFootbar from "../../components/common/AdminFootbar";
import { FiEdit2, FiTrash2, FiPlus, FiSave, FiX } from "react-icons/fi";
import Pagination from "../../components/common/Pagination";
import { campaigns as initialPromos } from "../../data/campaigns";

export default function AdminPromosPage() {
  const [promos, setPromos] = useState(initialPromos);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newImage, setNewImage] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");

  const containerRef = useRef(null);

  // --- CRUD Handlers ---
  const handleDelete = (id) => {
    setPromos(promos.filter((p) => p.id !== id));
  };

  const handleStartEdit = (promo) => {
    setEditingId(promo.id);
    setEditName(promo.name);
    setEditDesc(promo.desc);
    setEditImage(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditDesc("");
    setEditImage(null);
  };

  const handleSaveEdit = (id) => {
    setPromos(
      promos.map((p) =>
        p.id === id
          ? {
              ...p,
              name: editName,
              desc: editDesc,
              image: editImage ? URL.createObjectURL(editImage) : p.image,
            }
          : p
      )
    );
    handleCancelEdit();
  };

  const handleAdd = () => {
    const newPromo = {
      id: Date.now().toString(),
      name: newName,
      desc: newDesc,
      image: newImage ? URL.createObjectURL(newImage) : "",
    };
    setPromos([...promos, newPromo]);
    closeModal();
    setNewName("");
    setNewDesc("");
    setNewImage(null);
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

  // --- Filter & Pagination ---
  const filteredPromos = promos.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPromos = filteredPromos.slice(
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

  // --- Drag & Drop handlers ---
  const handleDropNew = (e) => {
    e.preventDefault();
    setNewImage(e.dataTransfer.files && e.dataTransfer.files[0]);
    setDragActive(false);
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
      <Header placeholder="Search promos..." onSearch={setSearchQuery} />

      <div className="pt-[90px] md:pt-28 px-6 max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Manage Promos</h1>

          <button
            onClick={openModal}
            className="hidden md:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg cursor-pointer"
          >
            <FiPlus /> Add Promo
          </button>
          <button
            onClick={openModal}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 hover:bg-green-600 text-white"
          >
            <FiPlus size={20} />
          </button>
        </div>

        {/* List Promos */}
        <div className="grid grid-cols-1 gap-6">
          {paginatedPromos.map((promo) => (
            <div
              key={promo.id}
              className="bg-white shadow-md rounded-xl p-4 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {promo.image && (
                    <img
                      src={promo.image}
                      alt={promo.name}
                      className="w-16 h-16 object-contain rounded"
                    />
                  )}
                  <div>
                    <h3 className="text-lg font-semibold">{promo.name}</h3>
                    <p className="text-sm text-gray-500">{promo.desc}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {editingId === promo.id ? (
                    <button
                      onClick={handleCancelEdit}
                      className="p-2 rounded-lg bg-red-500 hover:bg-red-600 cursor-pointer"
                    >
                      <FiX size={18} className="text-white" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartEdit(promo)}
                      className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 cursor-pointer"
                    >
                      <FiEdit2 size={18} className="text-white" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(promo.id)}
                    className="p-2 rounded-lg bg-red-500 hover:bg-red-600 cursor-pointer"
                  >
                    <FiTrash2 size={18} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Expandable Edit Form */}
              <div
                className={`transition-all duration-500 overflow-hidden ${
                  editingId === promo.id
                    ? "max-h-[400px] mt-4 opacity-100"
                    : "max-h-0 mt-0 opacity-0"
                }`}
              >
                {editingId === promo.id && (
                  <div className="border-t pt-4 space-y-4">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Promo Name"
                      className="w-full border rounded-lg px-3 py-2 outline-none"
                    />
                    <input
                      type="text"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      placeholder="Promo Description"
                      className="w-full border rounded-lg px-3 py-2 outline-none"
                    />

                    {/* Drag & Drop Image */}
                    <div
                      className={`w-full h-32 flex items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition ${
                        dragActive
                          ? "bg-blue-50 border-blue-400"
                          : "hover:bg-gray-50"
                      }`}
                      onClick={() =>
                        document
                          .getElementById(`editImageInput-${promo.id}`)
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
                          alt="preview"
                          className="h-full object-contain rounded"
                        />
                      ) : (
                        <img
                          src={promo.image}
                          alt="old preview"
                          className="h-full object-contain rounded"
                        />
                      )}
                      <input
                        id={`editImageInput-${promo.id}`}
                        type="file"
                        accept="image/*"
                        onChange={(e) => setEditImage(e.target.files[0])}
                        className="hidden"
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        onClick={handleCancelEdit}
                        className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleSaveEdit(promo.id)}
                        className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-6 flex justify-center">
          <Pagination
            totalItems={filteredPromos.length}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={setItemsPerPage}
          />
        </div>
      </div>

      <AdminFootbar />

      {/* Modal Add Promo */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-2">
          <div
            className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
              isOpening && !isClosing ? "opacity-100" : "opacity-0"
            }`}
            onClick={closeModal}
          />
          <div
            className={`relative bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-auto transform transition-all duration-300 ${
              isOpening && !isClosing
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95"
            }`}
          >
            <h2 className="text-xl font-semibold mb-4">Add New Promo</h2>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Promo Name"
              className="w-full border rounded-lg px-3 py-2 mb-3 outline-none"
            />
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Promo Description"
              className="w-full border rounded-lg px-3 py-2 mb-3 outline-none"
            />

            {/* Drag & Drop Image */}
            <div
              className={`w-full h-32 flex items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition ${
                dragActive ? "bg-blue-50 border-blue-400" : "hover:bg-gray-50"
              }`}
              onClick={() => document.getElementById("newImageInput").click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDropNew}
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
                    Drag or Click to Upload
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

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={closeModal}
                className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                disabled={!newName.trim()}
                className={`px-4 py-2 rounded-lg text-white ${
                  !newName.trim()
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
