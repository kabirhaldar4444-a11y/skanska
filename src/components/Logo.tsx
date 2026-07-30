/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  light?: boolean;
}

export default function Logo({ className = "h-8 w-8", iconOnly = false, light = false }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Precision Vector Logo Mark: High-definition reproduction of Skanska's geometric emblem */}
      <svg
        id="skanska-logo-mark"
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} shrink-0 transition-transform duration-300 group-hover:scale-105`}
      >
        {/* Main Zigzag Core Structure in Solid Slate-900 / White when light */}
        <path
          d="M 60,20 L 160,20 L 160,40 L 180,40 L 100,120 L 180,120 L 180,140 L 100,220 L 90,210 L 160,140 L 60,140 L 60,120 L 80,120 L 160,40 L 60,40 Z"
          fill={light ? "#ffffff" : "#111827"}
        />

        {/* The Signature Orange-Red Accent Square */}
        <rect
          x="160"
          y="20"
          width="20"
          height="20"
          fill="#e04f2a"
        />
      </svg>

      {/* Premium Typographic Lockup matching the corporate branding */}
      {!iconOnly && (
        <div className="flex flex-col select-none">
          {/* Main Brand Title */}
          <span className={`text-base font-black tracking-[0.16em] font-sans block leading-none ${light ? 'text-white' : 'text-slate-900'}`}>
            SKANSKA
          </span>
          {/* Subtle Custom Divider Line */}
          <div className={`h-[1px] w-full my-0.5 ${light ? 'bg-slate-600' : 'bg-slate-300'}`} />
          {/* Subtitle Accent */}
          <span className="text-[7px] tracking-[0.35em] text-[#e04f2a] font-sans block font-extrabold leading-none pl-[1px]">
            CONSTRUCTION
          </span>
        </div>
      )}
    </div>
  );
}

