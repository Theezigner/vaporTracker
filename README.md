# 🌌 VAPOR-TRACKER: System Dashboard (Synth-Tracker)

## Project Overview

**VAPOR-TRACKER** is a personal coding exercise designed to explore high-fidelity **retro-futuristic, synthwave aesthetics** using modern web technologies.  
This project emphasizes **component design**, **typography**, and **color palette management** — focusing on **cyan**, **purple**, and **fuchsia** within a high-contrast UI.

> ⚠️ **Disclaimer:** Aesthetic Practice (Dummy Project)

This is a **dummy project** created for design and front-end development practice.  
While the interface is fully rendered and responsive, the application **does not connect to a real backend**.  
Interactive elements (such as navigation to “Data Streams,” “System Config,” or the “Refresh Data” button) are **mocked or static**.

The main goal of this project was **visual design and front-end architecture**, not backend functionality.

---

## 💻 Tech Stack

This project was built using a modern **JavaScript + TypeScript** ecosystem:

- **Framework:** React.js with TypeScript (TSX)
- **Bundler/Tooling:** Vite
- **Styling:** Tailwind CSS (utility-first design)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** and **Bun** installed.

### Installation

Install dependencies using **Bun**:

```bash
bun install

```
### Running the Project

Start the development server:

```bash
bun run dev
```

The app will typically be available at:
👉 http://localhost:5173

### Build Commands

To create a production-ready build in the ./dist folder:

```bash
bun run build
```

## 📂 Project File Structure
```bash
.
├── node_modules/           # Bun installed packages
├── public/                 # Static assets (e.g., index.html, favicon)
├── src/
│   ├── assets/             # Global assets (images, fonts, etc.)
│   ├── components/         # Reusable React components
│   │   ├── dashBoardContent.tsx
│   │   ├── header.tsx
│   │   ├── loginScreen.tsx
│   │   ├── metricCard.tsx
│   │   └── sidebar.tsx
│   ├── App.css             # Main styling, including custom fonts and global utilities
│   ├── App.tsx             # Root React component (main UI logic)
│   ├── config.ts           # Configuration settings (if needed)
│   ├── main.tsx            # Entry point for Vite/React app
│   └── types.ts            # TypeScript definitions and interfaces
├── .gitignore
├── bun.lock                # Bun lock file
├── index.html              # Main HTML entry file
├── package.json            # Project dependencies and scripts
├── README.md               # This file
├── tailwind.config.ts      # Tailwind CSS configuration
└── vite.config.ts          # Vite build configuration
```

## 🎨 Aesthetic Focus

This project embodies the synthwave visual language — evoking the look of neon grids, glowing UI, and digital retro futurism.
The design emphasizes:

Cyan / Purple / Fuchsia color harmony

High-contrast elements

Glowing accents

Minimalist data visualization components

Typography inspired by 80s sci-fi and vaporwave culture

## 🧠 Purpose

This project exists purely for design and front-end experimentation.
No real data connections or persistent systems are implemented.
The goal was to explore visual consistency, responsive layout, and UI component architecture using React + Tailwind CSS.

