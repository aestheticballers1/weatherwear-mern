
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CloudSun,
  Shirt,
  History,
  Bookmark,
  UserRound,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  X,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const navigationItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Forecast", path: "/forecast", icon: CloudSun },
  { name: "Recommendations", path: "/recommendations", icon: Shirt },
  { name: "Weather History", path: "/history", icon: History },
  { name: "Saved Outfits", path: "/saved-outfits", icon: Bookmark },
  { name: "Profile", path: "/profile", icon: UserRound },
];

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  const { logout } = useAuth();

  const closeMobile = () => setMobileOpen(false);

  const handleLogout = () => {
    closeMobile();
    logout();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen flex-col
          border-r border-[#26364D] bg-[#172033] text-white
          transition-[width,transform] duration-200
          w-[184px]
          ${collapsed ? "md:w-[52px]" : "md:w-[184px]"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Brand */}
        <div className="flex h-[60px] items-center justify-center border-b border-[#26364D]">
          <span className="text-lg font-bold tracking-tight">
            <span className="md:hidden">
              Weather<span className="text-blue-400">Wear</span>.
            </span>

            <span className="hidden md:inline">
              {collapsed ? (
                <span className="text-blue-400">W.</span>
              ) : (
                <>
                  Weather<span className="text-blue-400">Wear</span>.
                </>
              )}
            </span>
          </span>

          <button
            type="button"
            onClick={closeMobile}
            aria-label="Close navigation"
            className="absolute right-3 text-slate-400 hover:text-white md:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-1.5 py-5">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMobile}
                title={collapsed ? item.name : undefined}
                className={({ isActive }) =>
                  `
                    flex h-10 items-center gap-3 border-l-2 px-2.5
                    text-sm transition-colors
                    ${
                      isActive
                        ? "border-blue-400 bg-[#26364D] text-white"
                        : "border-transparent text-slate-400 hover:bg-[#26364D] hover:text-white"
                    }
                    ${collapsed ? "md:justify-center" : ""}
                  `
                }
              >
                <Icon size={18} strokeWidth={1.8} />

                <span
  className={`whitespace-nowrap text-xs font-medium ${
    collapsed ? "hidden md:hidden" : ""
  }`}
>
  {item.name}
</span>
              </NavLink>
            );
          })}
        </nav>
{/* Bottom controls */}
<div className="border-t border-[#26364D] p-2">

  {/* Desktop collapse */}
  <button
    type="button"
    onClick={() => setCollapsed(!collapsed)}
    title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
    className={`hidden h-10 w-full items-center gap-3 text-slate-400 hover:bg-[#26364D] hover:text-white md:flex ${
      collapsed ? "justify-center" : "justify-start px-2"
    }`}
  >
    {collapsed ? (
      <PanelLeftOpen size={18} />
    ) : (
      <>
        <PanelLeftClose size={18} />
        <span className="text-xs font-medium">
          Collapse sidebar
        </span>
      </>
    )}
  </button>

  {/* Logout */}
  <button
    type="button"
    onClick={handleLogout}
    title="Logout"
    aria-label="Logout"
    className={`mt-1 hidden h-10 w-full items-center gap-3 text-slate-400 hover:bg-[#26364D] hover:text-red-400 md:flex ${
      collapsed ? "justify-center" : "justify-start px-2"
    }`}
  >
    <LogOut size={18} strokeWidth={1.8} />

    <span className={`text-xs font-medium ${collapsed ? "md:hidden" : ""}`}>
      Logout
    </span>
  </button>

</div>

      </aside>
    </>
  );
}
