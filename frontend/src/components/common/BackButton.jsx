// components/BackButton.jsx
import { FaArrowLeft } from "react-icons/fa";

export default function BackButton({ onClick }) {
  return (
    <button
      className="flex items-center px-3 py-1 shadow-md hover:bg-gray-100 rounded-md cursor-pointer w-max"
      onClick={onClick}
    >
      <FaArrowLeft />
    </button>
  );
}
