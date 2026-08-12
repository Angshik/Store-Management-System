import { FiPlus, FiFilter } from "react-icons/fi";

export default function PageActionBar({ title, onAdd, onAdvancedSearch }) {
  return (
    <div
      className="relative mx-4 rounded-md h-11 flex items-center px-3 gap-2"
      style={{ background: "linear-gradient(90deg, #0d4f4f 0%, #1c7373 100%)" }}
    >
      <button
        type="button"
        onClick={onAdd}
        className="flex items-center gap-1 bg-gray-500/90 hover:bg-gray-500 text-white text-sm font-medium px-3 py-1.5 rounded"
      >
        <FiPlus /> Add
      </button>

      <button
        type="button"
        onClick={onAdvancedSearch}
        className="flex items-center gap-1 bg-[#d63870] hover:bg-[#c22f63] text-white text-sm font-medium px-3 py-1.5 rounded"
      >
        <FiFilter /> Advanced Search
      </button>

      <span className="absolute left-1/2 -translate-x-1/2 text-white font-semibold text-sm sm:text-base">
        {title}
      </span>
    </div>
  );
}
