"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pointer } from "lucide-react";

interface OpeningSidesCenterProps {
  isOpen: boolean;
  onOpen: () => void;
}

function CenterEmblemSvg({ side }: { side: "left" | "right" }) {
  const sealBgId = `sealBg-${side}`;
  const goldGradId = `goldGrad-${side}`;

  return (
    <svg
      viewBox="0 0 240 240"
      className="w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={sealBgId} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#b93b37" />
          <stop offset="65%" stopColor="#8c2522" />
          <stop offset="100%" stopColor="#651614" />
        </radialGradient>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fae7b5" />
          <stop offset="50%" stopColor="#d9ad5b" />
          <stop offset="100%" stopColor="#f3d692" />
        </linearGradient>
      </defs>

      {/* Vòng tròn ngoài */}
      <circle cx="120" cy="120" r="112" fill={`url(#${sealBgId})`} stroke={`url(#${goldGradId})`} strokeWidth="3.5" />
      <circle cx="120" cy="120" r="102" fill="none" stroke={`url(#${goldGradId})`} strokeWidth="1.2" strokeDasharray="4 4" opacity="0.85" />
      <circle cx="120" cy="120" r="92" fill="none" stroke={`url(#${goldGradId})`} strokeWidth="2" opacity="0.9" />

      {/* 4 điểm trang trí Đông Tây Nam Bắc */}
      <circle cx="120" cy="18" r="3.5" fill={`url(#${goldGradId})`} />
      <circle cx="120" cy="222" r="3.5" fill={`url(#${goldGradId})`} />
      <circle cx="18" cy="120" r="3.5" fill={`url(#${goldGradId})`} />
      <circle cx="222" cy="120" r="3.5" fill={`url(#${goldGradId})`} />

      {/* Chữ Song Hỷ chính giữa */}
      <text
        x="120"
        y="134"
        textAnchor="middle"
        fill={`url(#${goldGradId})`}
        fontSize="78"
        fontFamily="serif"
        fontWeight="600"
      >
        囍
      </text>

      {/* Tên cô dâu chú rể căn đối xứng qua trục giữa để không bị cắt chữ */}
      <text
        x="108"
        y="174"
        textAnchor="end"
        fill="#fae7b5"
        fontSize="11.5"
        letterSpacing="2"
        fontFamily="serif"
      >
        QUYỀN
      </text>
      <text
        x="120"
        y="174"
        textAnchor="middle"
        fill="#f3d692"
        fontSize="11"
        fontFamily="serif"
      >
        ♥
      </text>
      <text
        x="132"
        y="174"
        textAnchor="start"
        fill="#fae7b5"
        fontSize="11.5"
        letterSpacing="2"
        fontFamily="serif"
      >
        HÀ
      </text>
    </svg>
  );
}

export default function OpeningSidesCenter({
  isOpen,
  onOpen,
}: OpeningSidesCenterProps) {
  const renderHalfArtwork = (side: "left" | "right") => {
    const positionClass =
      side === "left"
        ? "right-0 translate-x-1/2"
        : "left-0 -translate-x-1/2";

    return (
      <div
        className={`absolute top-1/2 -translate-y-1/2 w-[230px] h-[230px] pointer-events-none ${positionClass}`}
      >
        <CenterEmblemSvg side={side} />
      </div>
    );
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <div
          id="card-opening-sides"
          data-tap-to-open="true"
          data-open-mode="slide"
          onClick={onOpen}
          role="button"
          tabIndex={0}
          aria-label="Chạm để mở thiệp"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onOpen();
          }}
          className="fixed inset-0 z-50 flex justify-center bg-[#260b0a]/95 cursor-pointer select-none overflow-hidden"
        >
          {/* Khung chuẩn 480px đồng bộ với --slide-card-max-width:480px */}
          <div className="relative w-full max-w-[480px] h-full overflow-hidden shadow-2xl">
            {/* Cánh trái: chứa đúng 1/2 bên trái của huy hiệu giữa */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "-105%" }}
              transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              className="absolute top-0 left-0 w-1/2 h-full bg-[#9c302d] overflow-hidden border-r border-[#e8c682]/30 shadow-[4px_0_20px_rgba(0,0,0,0.25)]"
            >
              {/* Viền chỉ vàng truyền thống */}
              <div className="absolute inset-y-5 left-4 right-1 border-y border-l border-[#e8c682]/45 rounded-l-lg pointer-events-none" />
              <div className="absolute inset-y-7 left-6 right-1 border-y border-l border-[#e8c682]/20 rounded-l-md pointer-events-none" />
              {renderHalfArtwork("left")}
            </motion.div>

            {/* Cánh phải: chứa đúng 1/2 bên phải của huy hiệu giữa */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "105%" }}
              transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              className="absolute top-0 right-0 w-1/2 h-full bg-[#9c302d] overflow-hidden border-l border-[#e8c682]/30 shadow-[-4px_0_20px_rgba(0,0,0,0.25)]"
            >
              {/* Viền chỉ vàng truyền thống */}
              <div className="absolute inset-y-5 right-4 left-1 border-y border-r border-[#e8c682]/45 rounded-r-lg pointer-events-none" />
              <div className="absolute inset-y-7 right-6 left-1 border-y border-r border-[#e8c682]/20 rounded-r-md pointer-events-none" />
              {renderHalfArtwork("right")}
            </motion.div>

            {/* Gợi ý "Chạm để mở thiệp" + icon ngón tay nhún */}
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-x-0 bottom-[16%] flex flex-col items-center justify-center pointer-events-none z-20"
            >
              <div className="text-[#f7e2b5] font-serif-wedding text-base tracking-[0.16em] uppercase font-semibold bg-[#741d1a]/90 px-5 py-1.5 rounded-full border border-[#e8c682]/45 shadow-lg">
                Chạm để mở thiệp
              </div>
              <div className="mt-3 text-[#f7e2b5] animate-bounce drop-shadow">
                <Pointer className="w-7 h-7" />
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
