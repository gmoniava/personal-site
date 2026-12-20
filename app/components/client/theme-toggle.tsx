"use client";
import Switch from "react-switch";
import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";

const Toggle = (props: any) => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        className="text-neutral-800 transition-colors duration-300 dark:text-neutral-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </svg>
      {/* A 15px handle leaves a 2px gap inside the 19px track. */}
      <Switch
        aria-label="Dark mode"
        className="theme-switch"
        offColor="#888888"
        onColor="#008800"
        width={60}
        height={19}
        handleDiameter={15}
        uncheckedIcon={false}
        checkedIcon={false}
        onChange={(value) => {
          setTheme(value ? "dark" : "light");
        }}
        checked={theme === "dark" ? true : false}
      />
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        className="text-neutral-800 transition-colors duration-300 dark:text-neutral-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
      </svg>
    </div>
  );
};

export default Toggle;
