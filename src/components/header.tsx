import React from "react";
import { COLORS } from "../config";

export interface HeaderProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLogout }) => (
  <header
    className="p-4 flex justify-between items-center shadow-lg border-b-2"
    style={{
      backgroundColor: COLORS.darkPanel,
      borderColor: isLoggedIn
        ? COLORS.neonCyan + "60"
        : COLORS.laserPurple + "30",
    }}
  >
    <h1
      className="text-2xl sm:text-3xl font-['Press_Start_2P'] tracking-wide"
      style={{
        color: COLORS.neonWhite,
        textShadow: `0 0 10px ${COLORS.neonCyan}80, 0 0 20px ${COLORS.electricPink}40`,
      }}
    >
      VAPOR-TRACKER 2077
    </h1>
    {isLoggedIn && (
      <button
        onClick={onLogout}
        className="text-sm font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105"
        style={{
          background: `linear-gradient(135deg, ${COLORS.electricPink}, ${COLORS.hotMagenta})`,
          color: COLORS.neonWhite,
          boxShadow: `0 0 15px ${COLORS.electricPink}80, 0 0 30px ${COLORS.hotMagenta}40`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 0 20px ${COLORS.electricPink}, 0 0 40px ${COLORS.hotMagenta}60`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = `0 0 15px ${COLORS.electricPink}80, 0 0 30px ${COLORS.hotMagenta}40`;
        }}
      >
        LOGOUT
      </button>
    )}
  </header>
);
