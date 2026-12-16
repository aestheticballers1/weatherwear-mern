
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarWidth = collapsed ? 52 : 184;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Navbar */}
      <Navbar
        sidebarWidth={`${sidebarWidth}px`}
        onMenuClick={() => setMobileOpen(true)}
      />

      {/* Main workspace */}
      <main
        style={{
          marginLeft: `${sidebarWidth}px`,
          paddingTop: "60px",
        }}
        className="min-h-screen transition-[margin] duration-200 max-md:!ml-0"
      >
        <div className="p-5 md:p-8">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
