
import { useState, lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const WeatherBackground = lazy(
  () => import("../components/common/WeatherBackground.jsx")
);

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarWidth = collapsed ? 52 : 184;

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#F8FAFC]">

      {/* Three.js Background */}
      <Suspense fallback={null}>
        <WeatherBackground />
      </Suspense>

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
        className="relative z-10 min-h-screen transition-[margin] duration-200 max-md:!ml-0"
      >
        <div className="p-5 md:p-8">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
