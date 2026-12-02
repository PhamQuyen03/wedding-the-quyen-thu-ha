"use client";

import React from "react";

interface WeddingMonogramProps {
  className?: string;
}

export default function WeddingMonogram({
  className = "w-24 h-24",
}: WeddingMonogramProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      role="img"
      aria-label="Logo chữ lồng Q & H - Thế Quyền & Thu Hà"
      className={className}
    >
      <defs>
        <linearGradient id="monogramGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e5c88f" />
          <stop offset="50%" stopColor="#c5994d" />
          <stop offset="100%" stopColor="#dfbe7e" />
        </linearGradient>
        <linearGradient
          id="monogramBurgundy"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#9e121c" />
          <stop offset="100%" stopColor="#6b050c" />
        </linearGradient>
      </defs>

      {/* Vòng tròn khung huy hiệu */}
      <circle
        cx="80"
        cy="80"
        r="72"
        stroke="url(#monogramGold)"
        strokeWidth="1.6"
      />
      <circle
        cx="80"
        cy="80"
        r="65"
        stroke="#83040d"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="2.5 3.5"
      />
      <circle
        cx="80"
        cy="80"
        r="59"
        stroke="#83040d"
        strokeOpacity="0.22"
        strokeWidth="0.9"
      />

      {/* 4 điểm trang trí hình thoi */}
      <polygon points="80,4 83.5,8 80,12 76.5,8" fill="url(#monogramGold)" />
      <polygon
        points="80,148 83.5,152 80,156 76.5,152"
        fill="url(#monogramGold)"
      />
      <polygon points="4,80 8,76.5 12,80 8,83.5" fill="url(#monogramGold)" />
      <polygon
        points="148,80 152,76.5 156,80 152,83.5"
        fill="url(#monogramGold)"
      />

      {/* Hoa văn nhánh lá trên & dưới */}
      <path
        d="M64 25 C71 21, 76 23, 80 28 C84 23, 89 21, 96 25"
        stroke="url(#monogramGold)"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="80" cy="23" r="1.8" fill="#83040d" />

      <path
        d="M64 135 C71 139, 76 137, 80 132 C84 137, 89 139, 96 135"
        stroke="url(#monogramGold)"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="80" cy="137" r="1.8" fill="#83040d" />

      {/* Chữ lồng Q & H */}
      <text
        x="56"
        y="94"
        textAnchor="middle"
        fill="url(#monogramBurgundy)"
        className="font-serif-wedding"
        fontSize="56"
        fontWeight="600"
      >
        Q
      </text>

      <text
        x="81"
        y="102"
        textAnchor="middle"
        fill="url(#monogramGold)"
        className="font-script-1"
        fontSize="30"
      >
        &amp;
      </text>

      <text
        x="106"
        y="98"
        textAnchor="middle"
        fill="url(#monogramBurgundy)"
        className="font-serif-wedding"
        fontSize="56"
        fontWeight="600"
      >
        H
      </text>

      {/* Đường gạch tinh tế phía dưới */}
      <line
        x1="56"
        y1="117"
        x2="104"
        y2="117"
        stroke="url(#monogramGold)"
        strokeWidth="0.9"
        strokeOpacity="0.8"
      />
    </svg>
  );
}
