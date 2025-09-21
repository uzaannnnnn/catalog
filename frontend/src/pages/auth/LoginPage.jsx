import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Toast } from "../../components/ToastProvider"; 

const users = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "sales", password: "sales123", role: "sales" },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      const token = btoa(
        JSON.stringify({ username: user.username, role: user.role })
      );
      sessionStorage.setItem("token", token);
      Toast.success("Login berhasil!");

      if (user.role === "admin") navigate("/admin/home");
      else navigate("/brands");
    } else {
      Toast.error("Kredensial Salah!");
    }
  };

  const isDisabled = username.trim() === "" || password.trim() === "";

  return (
    <div className="flex px-2 items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <form
        className="bg-white shadow-lg rounded-2xl py-8 px-4 w-96"
        onSubmit={handleLogin}
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Login
        </h2>
        <input
          type="text"
          placeholder="Username atau Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full shadow-md rounded-lg px-4 py-2 mb-4 outline-none"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full shadow-md rounded-lg px-4 py-2 mb-6 outline-none"
          required
        />
        <button
          type="submit"
          disabled={isDisabled}
          className={`w-full font-semibold py-2 rounded-lg outline-none transition ${
            isDisabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
          }`}
        >
          Login
        </button>
      </form>
    </div>
  );
}
