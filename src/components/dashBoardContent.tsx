import React from "react";
import { COLORS } from "../config";
import type { DataStream } from "../types";
import { MetricCard } from "./metricCard";

export interface DashboardContentProps {
  primaryMetric: number;
  systemUptime: number;
  dataStreams: DataStream[];
  chartData: number[];
}

export const DashboardContent: React.FC<DashboardContentProps> = ({
  primaryMetric,
  systemUptime,
  dataStreams,
  chartData,
}) => (
  <div className="lg:col-span-3 space-y-8">
    <div
      className="p-6 sm:p-8 rounded-xl shadow-lg border-2 border-l-4 transition-all duration-300 hover:shadow-2xl"
      style={{
        backgroundColor: COLORS.darkPanel,
        borderColor: COLORS.neonCyan,
        boxShadow: `0 4px 25px ${COLORS.neonCyan}40, 0 0 50px ${COLORS.neonCyan}20`,
      }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h2
            className="text-lg sm:text-xl font-['Orbitron'] font-bold tracking-wider"
            style={{ color: COLORS.softGray }}
          >
            PRIMARY METRIC: ACTIVE USERS
          </h2>
          <p
            className="text-5xl sm:text-7xl font-['Orbitron'] font-bold mt-2"
            style={{
              color: COLORS.electricPink,
              textShadow: `0 0 20px ${COLORS.electricPink}80, 0 0 40px ${COLORS.hotMagenta}40`,
            }}
          >
            {primaryMetric.toLocaleString()}
          </p>
        </div>
        <div className="text-right mt-4 sm:mt-0">
          <span
            className="text-xl sm:text-2xl font-['Inter'] font-bold flex items-center justify-end"
            style={{ color: COLORS.successGreen }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 sm:h-6 sm:w-6 mr-1 fill-current"
              viewBox="0 0 20 20"
            >
              <path d="M7 10l5-5 5 5H7z" />
            </svg>
            +2.7%
          </span>
          <span
            className="text-sm font-['Share_Tech_Mono']"
            style={{ color: COLORS.softGray }}
          >
            TODAY
          </span>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <MetricCard title="SYSTEM UPTIME" accentColor="cyan">
        <p
          className="text-4xl font-['Orbitron'] font-bold mb-2"
          style={{
            color: COLORS.neonCyan,
            textShadow: `0 0 15px ${COLORS.neonCyan}80`,
          }}
        >
          {systemUptime}%
        </p>
        <p
          className="text-sm font-['Inter']"
          style={{ color: COLORS.softGray }}
        >
          Current Status:{" "}
          <span
            className="font-semibold"
            style={{
              color: COLORS.successGreen,
              textShadow: `0 0 10px ${COLORS.successGreen}60`,
            }}
          >
            Online
          </span>
        </p>
        <p
          className="text-sm font-['Share_Tech_Mono'] mt-2"
          style={{ color: COLORS.softGray }}
        >
          Cycle Time Left:{" "}
          <span className="font-semibold" style={{ color: COLORS.neonWhite }}>
            23:14:09
          </span>
        </p>
      </MetricCard>

      <MetricCard title="RECENT CONNECTIONS" accentColor="purple">
        <ul className="space-y-2 text-sm font-['Share_Tech_Mono']">
          {dataStreams.map((stream) => (
            <li
              key={stream.id}
              className="flex justify-between border-b pb-2 last:border-b-0"
              style={{ borderColor: COLORS.dimGray + "40" }}
            >
              <span className="w-1/3" style={{ color: COLORS.gridBlue }}>
                {stream.ip}
              </span>
              <span
                className="w-1/3 text-center"
                style={{ color: COLORS.softGray }}
              >
                {stream.time}
              </span>
              <span
                className="w-1/3 text-right font-semibold"
                style={{
                  color:
                    stream.status === "Active"
                      ? COLORS.successGreen
                      : COLORS.electricPink,
                  textShadow:
                    stream.status === "Active"
                      ? `0 0 10px ${COLORS.successGreen}60`
                      : `0 0 10px ${COLORS.electricPink}60`,
                }}
              >
                {stream.status}
              </span>
            </li>
          ))}
        </ul>
      </MetricCard>
    </div>

    <MetricCard
      title="NETWORK TRAFFIC (24H)"
      accentColor="pink"
      footerText="Hourly Data Points (Mock)"
    >
      <div
        className="flex items-end justify-between h-40 border-l-2 border-b-2 pl-2 pb-2 gap-1"
        style={{ borderColor: COLORS.gridBlue }}
      >
        {chartData.map((dataPoint, index) => (
          <div
            key={index}
            className="flex-1 transition-all duration-200 rounded-t cursor-pointer"
            style={{
              height: `${dataPoint}%`,
              background: `linear-gradient(180deg, ${COLORS.electricPink}, ${COLORS.laserPurple})`,
              boxShadow: `0 0 10px ${COLORS.laserPurple}80, 0 -5px 15px ${COLORS.electricPink}40`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `linear-gradient(180deg, ${COLORS.hotMagenta}, ${COLORS.electricPink})`;
              e.currentTarget.style.boxShadow = `0 0 15px ${COLORS.hotMagenta}, 0 -5px 20px ${COLORS.electricPink}80`;
              e.currentTarget.style.transform = "scaleY(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `linear-gradient(180deg, ${COLORS.electricPink}, ${COLORS.laserPurple})`;
              e.currentTarget.style.boxShadow = `0 0 10px ${COLORS.laserPurple}80, 0 -5px 15px ${COLORS.electricPink}40`;
              e.currentTarget.style.transform = "scaleY(1)";
            }}
          ></div>
        ))}
      </div>
    </MetricCard>
  </div>
);
