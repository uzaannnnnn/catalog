import { useEffect, useState } from "react";

export default function Pagination({
  totalItems,
  currentPage,
  onPageChange,
  itemsPerPageDesktop = 8,
  itemsPerPageMobile = 6,
  onItemsPerPageChange,
}) {
  const [itemsPerPage, setItemsPerPage] = useState(itemsPerPageDesktop);
  const [totalPages, setTotalPages] = useState(
    Math.ceil(totalItems / itemsPerPageDesktop)
  );

  useEffect(() => {
    const handleResize = () => {
      const newItemsPerPage =
        window.innerWidth < 768 ? itemsPerPageMobile : itemsPerPageDesktop;
      setItemsPerPage(newItemsPerPage);
      if (onItemsPerPageChange) onItemsPerPageChange(newItemsPerPage);
      setTotalPages(Math.ceil(totalItems / newItemsPerPage));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [
    itemsPerPageDesktop,
    itemsPerPageMobile,
    totalItems,
    onItemsPerPageChange,
  ]);

  // Jika cuma 1 halaman atau kurang, jangan tampilkan pagination
  if (totalPages <= 1) return null;

  const getVisiblePages = (current, total) => {
    const pages = [];
    if (total <= 5) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      if (current <= 3) pages.push(1, 2, 3, 4, "...", total);
      else if (current >= total - 2)
        pages.push(1, "...", total - 3, total - 2, total - 1, total);
      else
        pages.push(1, "...", current - 1, current, current + 1, "...", total);
    }
    return pages;
  };

  return (
    <div className="flex justify-center md:justify-end gap-2 flex-wrap">
      {getVisiblePages(currentPage, totalPages).map((p, i) =>
        p === "..." ? (
          <span key={i} className="px-3 py-1">
            ...
          </span>
        ) : (
          <button
            key={i}
            className={`px-3 shadow-md rounded ${
              currentPage === p
                ? "bg-blue-500 text-white cursor-pointer"
                : "bg-white text-black cursor-pointer"
            }`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        )
      )}
    </div>
  );
}
