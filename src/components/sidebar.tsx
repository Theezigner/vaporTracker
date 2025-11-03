import React from "react";
import { COLORS } from "../config";
import type { NavItem } from "../types";

export interface SidebarProps {
  navigationItems: NavItem[];
  onSelectNav: (label: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  navigationItems,
  onSelectNav,
}) => (
  <nav
    className="p-6 rounded-xl shadow-lg border"
    style={{
      backgroundColor: COLORS.darkPanel,
      borderColor: COLORS.laserPurple + "30", // 30 = ~20% opacity
    }}
  >
    <h3
      className="text-xl md:text-2xl font-['Orbitron'] font-bold mb-6 tracking-wide"
      style={{ color: COLORS.neonWhite }}
    >
      DASHBOARD VIEWS
    </h3>
    <ul className="space-y-4">
      {navigationItems.map((item) => (
        <li key={item.label}>
          <button
            onClick={() => onSelectNav(item.label)}
            className={`w-full text-left block p-3 rounded-full font-['Inter'] text-base transition-all duration-300 flex items-center ${
              item.active
                ? "shadow-lg hover:shadow-xl transform hover:scale-105"
                : "hover:scale-102"
            }`}
            style={
              item.active
                ? {
                    background: `linear-gradient(135deg, ${COLORS.electricPink}, ${COLORS.hotMagenta})`,
                    color: COLORS.neonWhite,
                    boxShadow: `0 0 20px ${COLORS.electricPink}80, 0 0 40px ${COLORS.hotMagenta}40`,
                  }
                : {
                    color: COLORS.softGray,
                    backgroundColor: "transparent",
                  }
            }
            onMouseEnter={(e) => {
              if (!item.active) {
                e.currentTarget.style.backgroundColor = COLORS.midnightPurple;
                e.currentTarget.style.color = COLORS.neonWhite;
              }
            }}
            onMouseLeave={(e) => {
              if (!item.active) {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = COLORS.softGray;
              }
            }}
          >
            <span
              className="mr-3 text-xl"
              style={{
                color: item.active ? COLORS.neonWhite : COLORS.gridBlue,
              }}
            >
              {item.icon}
            </span>
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  </nav>
);
