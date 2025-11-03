import React, { useState, useCallback, useEffect } from "react";
import { COLORS } from "./config";
import type { NavItem, DataStream } from "./types";
import { Header } from "./components/header";
import { LoginScreen } from "./components/loginScreen";
import { Sidebar } from "./components/sidebar";
import { DashboardContent } from "./components/dashBoardContent";
import "./App.css";

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [navItems, setNavItems] = useState<NavItem[]>([
    { label: "Dashboard", icon: "◻", active: true },
    { label: "Data Streams", icon: "☰", active: false },
    { label: "System Config", icon: "⚙", active: false },
    { label: "User Protocol", icon: "👤", active: false },
  ]);

  const primaryMetric = 8460;
  const systemUptime = 100;
  const dataStreams: DataStream[] = [
    { id: 1, ip: "192.168.1.1", time: "08:45:01", status: "Active" },
    { id: 2, ip: "10.0.0.4", time: "08:44:59", status: "Dormant" },
    { id: 3, ip: "172.16.0.12", time: "08:44:55", status: "Active" },
    { id: 4, ip: "192.168.1.5", time: "08:44:50", status: "Active" },
  ];
  const chartData = [30, 45, 60, 35, 75, 50, 80, 25, 90, 65, 40, 70];

  const login = useCallback(() => {
    setIsLoggedIn(true);
    console.log("User logged in to VAPOR-TRACKER");
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setNavItems((prev) =>
      prev.map((item) => ({ ...item, active: item.label === "Dashboard" }))
    );
  }, []);

  const selectNav = useCallback((selectedLabel: string) => {
    setNavItems((prevItems) =>
      prevItems.map((item) => ({
        ...item,
        active: item.label === selectedLabel,
      }))
    );
  }, []);

  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800&family=Press+Start+2P&family=Share+Tech+Mono&family=Inter:wght@400;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    if (window.innerWidth < 640) {
      console.log(
        "Running on mobile layout. Dashboard view is vertical stack."
      );
    }
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-x-hidden font-[Inter,sans-serif]"
      style={{ backgroundColor: COLORS.deepSpace, color: COLORS.neonWhite }}
    >
      {/* Neon Gradient Overlay */}
      <div
        className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none mix-blend-screen z-0"
        style={{
          background:
            "radial-gradient(circle at 10% 20%, rgba(255, 102, 179, 0.3) 0%, rgba(0, 255, 255, 0.3) 50%, rgba(179, 153, 255, 0.3) 100%)",
        }}
      />

      {/* Starfield effect (optional - subtle dots) */}
      <div
        className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(2px 2px at 20% 30%, white, transparent), radial-gradient(2px 2px at 60% 70%, white, transparent), radial-gradient(1px 1px at 50% 50%, white, transparent), radial-gradient(1px 1px at 80% 10%, white, transparent), radial-gradient(2px 2px at 90% 60%, white, transparent), radial-gradient(1px 1px at 33% 80%, white, transparent)",
          backgroundSize: "200% 200%",
          backgroundPosition:
            "0% 0%, 40% 60%, 130% 270%, 70% 100%, 200% 150%, 160% 240%",
        }}
      />

      {/* Content with z-index */}
      <div className="relative z-10">
        <Header isLoggedIn={isLoggedIn} onLogout={logout} />

        <main className="p-4 md:p-10 flex-grow w-full max-w-7xl mx-auto">
          {!isLoggedIn ? (
            <LoginScreen onLoginSuccess={login} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <Sidebar navigationItems={navItems} onSelectNav={selectNav} />

              <DashboardContent
                primaryMetric={primaryMetric}
                systemUptime={systemUptime}
                dataStreams={dataStreams}
                chartData={chartData}
              />
            </div>
          )}
        </main>

        <footer
          className="p-4 text-center text-xs font-[Share_Tech_Mono] font-normal mt-8 border-t"
          style={{
            backgroundColor: COLORS.midnightPurple,
            color: COLORS.softGray,
            borderColor: COLORS.laserPurple + "40", // 40 = 25% opacity
          }}
        >
          Protocol Version 3.1.2 - All Rights Reserved by VAPOR-TRACKER - 1986
        </footer>
      </div>
    </div>
  );
};

export default App;
