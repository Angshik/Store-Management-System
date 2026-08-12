import { HiOutlineMenu } from "react-icons/hi";
import { FiMaximize } from "react-icons/fi";

export default function TopHeader({
  onToggleSidebar,
  userName = "USER NAME",
  userInitials = "U",
}) {
  return (
    <header className="w-full shrink-0">
      {/* hairline accent from the screenshot */}
      <div className="h-[3px] w-full bg-[#6b1a1a]" />

      <div
        className="h-[64px] w-full flex items-center justify-between px-4"
        style={{
          background: "linear-gradient(90deg, #0d4f4f 0%, #1c7373 100%)",
        }}
      >
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className="text-white text-2xl p-1 rounded hover:bg-white/10 transition-colors"
        >
          <HiOutlineMenu />
        </button>

        <button
          type="button"
          aria-label="Toggle fullscreen"
          className="text-white text-lg p-1 rounded hover:bg-white/10 transition-colors"
        >
          <FiMaximize />
        </button>

        <div className="flex items-center gap-3">
          <span className="text-white font-semibold tracking-wide text-sm sm:text-base">
            {userName}
          </span>
          <div className="h-9 w-9 rounded-full bg-[#2f6fd6] text-white flex items-center justify-center font-semibold text-sm shrink-0">
            {userInitials}
          </div>
        </div>
      </div>
    </header>
  );
}
