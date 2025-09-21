import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Toast = {
  success: (msg) =>
    toast.success(msg, {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: true,
      draggable: true,
      closeButton: false,
      style: {
        background: "#16a34a",
        color: "white",
      },
    }),
  error: (msg) =>
    toast.error(msg, {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: true,
      draggable: true,
      closeButton: false,
      style: {
        background: "#dc2626",
        color: "white",
      },
    }),
};

export { Toast };

export default function ToastProvider({ children }) {
  return (
    <>
      {children}
      <ToastContainer toastClassName="custom-toast" />
    </>
  );
}
