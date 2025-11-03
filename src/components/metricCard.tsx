import React, { useMemo } from "react";
import { COLORS } from "../config";

export interface MetricCardProps {
  title: string;
  footerText?: string;
  accentColor?: "cyan" | "purple" | "pink";
  children: React.ReactNode;
}

/**
 * Reusable component for displaying a single data metric card/widget.
 */
export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  footerText,
  accentColor = "pink",
  children,
}) => {
  // Computed styles for dynamic border and glow based on accentColor
  const accentStyles = useMemo(() => {
    switch (accentColor) {
      case "cyan":
        return {
          borderColor: COLORS.neonCyan,
          boxShadow: `0 4px 20px ${COLORS.neonCyan}40, 0 0 40px ${COLORS.neonCyan}20`,
        };
      case "purple":
        return {
          borderColor: COLORS.laserPurple,
          boxShadow: `0 4px 20px ${COLORS.laserPurple}40, 0 0 40px ${COLORS.laserPurple}20`,
        };
      case "pink":
      default:
        return {
          borderColor: COLORS.electricPink,
          boxShadow: `0 4px 20px ${COLORS.electricPink}40, 0 0 40px ${COLORS.electricPink}20`,
        };
    }
  }, [accentColor]);

  return (
    <div
      className="p-6 rounded-xl shadow-lg border-b-4 border-l transition-all duration-300 hover:shadow-2xl"
      style={{
        backgroundColor: COLORS.darkPanel,
        ...accentStyles,
      }}
    >
      <h3
        className="text-xl md:text-2xl font-['Orbitron'] font-bold mb-4 tracking-wide"
        style={{ color: COLORS.neonWhite }}
      >
        {title}
      </h3>

      {/* Content Projection */}
      <div style={{ color: COLORS.neonWhite }}>{children}</div>

      {footerText && (
        <p
          className="text-sm font-['Share_Tech_Mono'] mt-4 border-t pt-2"
          style={{
            color: COLORS.softGray,
            borderColor: COLORS.dimGray + "40", // 40 = ~25% opacity
          }}
        >
          {footerText}
        </p>
      )}
    </div>
  );
};
