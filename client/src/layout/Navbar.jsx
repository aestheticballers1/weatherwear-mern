
import { UserRound, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar({
  sidebarWidth,
  onMenuClick,
}) {
  const { user } = useAuth();

  return (
    <header
      style={{
        left: sidebarWidth,
      }}
      className="fixed right-0 top-0 z-30 flex h-[60px] items-center justify-between border-b border-[#E2E8F0] bg-white px-4 md:px-6 transition-[left] duration-200 max-md:!left-0"
    >
      {/* Left section */}
      <div className="flex items-center gap-3">

        {/* Mobile menu */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="text-[#26364D] hover:text-[#2563EB] md:hidden"
        >
          <Menu size={21} />
        </button>

        <p className="hidden text-xs font-medium tracking-wide text-[#64748B] sm:block">
          WEATHERWEAR WORKSPACE
        </p>

        <p className="text-xs font-medium text-[#64748B] sm:hidden">
          WORKSPACE
        </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2 md:gap-3">
        <div className="text-right">
          <p className="text-xs font-semibold text-[#172033] md:text-sm">
            {user?.name || "User"}
          </p>

          <p className="hidden text-xs text-[#64748B] sm:block">
            Personal Workspace
          </p>
        </div>

        <div className="flex h-8 w-8 items-center justify-center border border-[#E2E8F0] text-[#26364D]">
          <UserRound size={17} strokeWidth={1.7} />
        </div>
      </div>
    </header>
  );
}
