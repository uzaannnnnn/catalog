import { useState, useEffect, useRef } from "react";
import Header from "../../components/layout/Header";
import AdminFootbar from "../../components/common/AdminFootbar";
import Pagination from "../../components/common/Pagination";
import { FiEdit2, FiTrash2, FiX, FiSave, FiPlus } from "react-icons/fi";

const initialUsers = [
  {
    id: 1,
    username: "admin",
    email: "admin@example.com",
    role: "admin",
    loginCount: 25,
  },
  {
    id: 2,
    username: "john_doe",
    email: "john@example.com",
    role: "user",
    loginCount: 10,
  },
  {
    id: 3,
    username: "jane_smith",
    email: "jane@example.com",
    role: "user",
    loginCount: 15,
  },
  {
    id: 4,
    username: "alice",
    email: "alice@example.com",
    role: "user",
    loginCount: 5,
  },
  {
    id: 5,
    username: "bob",
    email: "bob@example.com",
    role: "user",
    loginCount: 8,
  },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [editingId, setEditingId] = useState(null);
  const [editUsername, setEditUsername] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editRole, setEditRole] = useState("user");

  const [searchQuery, setSearchQuery] = useState("");

  // --- Modal states ---
  const [showModal, setShowModal] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const [newUsername, setNewUsername] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState("user");

  // --- Pagination ---
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const containerRef = useRef(null);

  // --- Handlers ---
  const filteredUsers = users
    .filter((u) => u.username.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (a.role === "admin") return -1; // admin selalu di atas
      if (b.role === "admin") return 1;
      return b.loginCount - a.loginCount; // urut berdasarkan loginCount
    });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handleStartEdit = (user) => {
    if (user.role === "admin") return; // admin tidak bisa diedit
    setEditingId(user.id);
    setEditUsername(user.username);
    setEditEmail(user.email);
    setEditRole(user.role);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditUsername("");
    setEditEmail("");
    setEditRole("user");
  };

  const handleSaveEdit = (id) => {
    setUsers(
      users.map((u) =>
        u.id === id
          ? { ...u, username: editUsername, email: editEmail, role: editRole }
          : u
      )
    );
    handleCancelEdit();
  };

  const handleDelete = (id) => {
    const user = users.find((u) => u.id === id);
    if (!user || user.role === "admin") return; // tidak bisa hapus admin
    setUsers(users.filter((u) => u.id !== id));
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
      setNewUsername("");
      setNewEmail("");
      setNewRole("user");
    }, 300);
  };

  const handleAddUser = () => {
    if (!newUsername.trim() || !newEmail.trim()) return;
    const newUser = {
      id: Date.now(),
      username: newUsername.trim(),
      email: newEmail.trim(),
      role: newRole,
      loginCount: 0,
    };
    setUsers([...users, newUser]);
    closeModal();
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50 pb-20">
      <Header
        placeholder="Search users..."
        onSearch={(value) => setSearchQuery(value)}
      />

      <div className="pt-[90px] md:pt-28 px-6 max-w-5xl mx-auto md:mb-7">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Manage Users</h1>

          {/* Tombol Add User - Desktop */}
          <button
            onClick={openModal}
            className="hidden md:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg cursor-pointer"
          >
            <FiPlus /> Add User
          </button>

          {/* Tombol Add User - Mobile (icon saja) */}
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
            totalItems={filteredUsers.length}
            currentPage={currentPage}
            onPageChange={(page) => setCurrentPage(page)}
            onItemsPerPageChange={(num) => setItemsPerPage(num)}
          />
        </div>

        {/* Users List */}
        <div className="grid grid-cols-1 gap-4">
          {paginatedUsers.map((user) => {
            const maxLoginCount = Math.max(
              ...users
                .filter((u) => u.role !== "admin")
                .map((u) => u.loginCount)
            );
            const isMostActive =
              user.loginCount === maxLoginCount && user.role !== "admin";

            return (
              <div
                key={user.id}
                className="bg-white shadow-md rounded-xl p-4 transition-all duration-300 relative"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      {user.username}
                      {isMostActive && (
                        <span className="bg-yellow-400 text-white text-xs font-semibold px-2 py-1 rounded-full">
                          Sering Login
                        </span>
                      )}
                    </h3>

                    <p className="text-sm text-gray-500">
                      Email: {user.email} <br /> Role: {user.role} <br /> Login
                      Count: {user.loginCount}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    {editingId === user.id ? (
                      <button
                        onClick={handleCancelEdit}
                        className="p-2 rounded-lg bg-red-500 hover:bg-red-600 cursor-pointer"
                      >
                        <FiX size={18} className="text-white" />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleStartEdit(user)}
                        className={`p-2 rounded-lg ${
                          user.role === "admin"
                            ? "bg-gray-300 cursor-not-allowed"
                            : "bg-blue-500 hover:bg-blue-600 cursor-pointer"
                        }`}
                      >
                        <FiEdit2 size={18} className="text-white" />
                      </button>
                    )}

                    {user.role !== "admin" && (
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="p-2 rounded-lg bg-red-500 hover:bg-red-600 cursor-pointer"
                      >
                        <FiTrash2 size={18} className="text-white" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Expandable Edit Form */}
                {editingId === user.id && (
                  <div className="mt-4 transition-all duration-500 overflow-hidden">
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editUsername}
                        onChange={(e) => setEditUsername(e.target.value)}
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                      />
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                      />
                      <select
                        value={editRole}
                        onChange={(e) => setEditRole(e.target.value)}
                        className="w-full shadow-md rounded-lg px-3 py-2 outline-none"
                      >
                        <option value="user" className="text-xs md:text-base">
                          User
                        </option>
                        <option value="admin" className="text-xs md:text-base">
                          Admin
                        </option>
                      </select>

                      <button
                        onClick={() => handleSaveEdit(user.id)}
                        className="w-full bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2"
                      >
                        <FiSave /> Save
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <AdminFootbar />

      {/* Modal Add User */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-1">
          <div
            className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
              isOpening && !isClosing ? "opacity-100" : "opacity-0"
            }`}
            onClick={closeModal}
          />

          <div
            className={`relative bg-white rounded-xl shadow-lg p-6 w-full max-w-md mx-auto transform transition-all duration-300 ${
              isOpening && !isClosing
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95"
            }`}
          >
            <h2 className="text-xl font-semibold mb-4">Add New User</h2>
            <div className="space-y-4">
              <input
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="Username"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Email"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={closeModal}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 shadow-md"
              >
                Cancel
              </button>
              <button
                onClick={handleAddUser}
                disabled={!newUsername.trim() || !newEmail.trim()}
                className={`px-4 py-2 rounded-lg shadow-md text-white ${
                  !newUsername.trim() || !newEmail.trim()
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
