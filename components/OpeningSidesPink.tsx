"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Pointer } from "lucide-react";
import { WEDDING_DATA_PINK } from "@/data/weddingDataPink";

interface OpeningSidesPinkProps {
  isOpen: boolean;
  onOpen: () => void;
}

export default function OpeningSidesPink({
  isOpen,
  onOpen,
}: OpeningSidesPinkProps) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <div
          id="card-opening-sides-pink"
          onClick={onOpen}
          role="button"
          tabIndex={0}
          aria-label="Chạm để mở thiệp"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onOpen();
          }}
          className="fixed inset-0 z-50 flex justify-center bg-[#2a191c]/95 cursor-pointer select-none overflow-hidden"
        >
          <div className="relative w-full max-w-[480px] h-full overflow-hidden shadow-2xl">
            {/* Cánh phải: Save The Date */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "105%" }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-[#fdf6f7] via-[#f9ecee] to-[#f4e2e6] border-l border-[#ad616d]/20 shadow-inner flex items-center justify-start overflow-hidden"
            >
              {/* Viền khung đôi mềm mại */}
              <div className="absolute inset-y-6 right-4 left-2 border-y border-r border-[#ad616d]/30 rounded-r-2xl pointer-events-none" />
              <div className="absolute inset-y-8 right-6 left-2 border-y border-r border-[#ad616d]/15 rounded-r-xl pointer-events-none" />

              <div className="pl-12 pr-4 text-left">
                <div className="font-serif-wedding text-[11px] uppercase tracking-[0.26em] text-[#ad616d]/85">
                  Save The Date
                </div>
                <div className="font-serif-wedding text-lg tracking-[0.18em] text-[#8c4652] mt-1 font-semibold">
                  {WEDDING_DATA_PINK.intro.date}
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[#ad616d]/60">
                  <span className="h-px w-6 bg-[#ad616d]/35" />
                  <Heart className="w-3 h-3 fill-[#ad616d]/50" />
                  <span className="h-px w-6 bg-[#ad616d]/35" />
                </div>
              </div>
            </motion.div>

            {/* Cánh trái: Tên cô dâu & chú rể */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "-105%" }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-b from-[#fdf6f7] via-[#f9ecee] to-[#f4e2e6] border-r border-[#ad616d]/25 shadow-lg flex items-center justify-end overflow-hidden"
            >
              {/* Viền khung đôi mềm mại */}
              <div className="absolute inset-y-6 left-4 right-2 border-y border-l border-[#ad616d]/30 rounded-l-2xl pointer-events-none" />
              <div className="absolute inset-y-8 left-6 right-2 border-y border-l border-[#ad616d]/15 rounded-l-xl pointer-events-none" />

              <div className="pr-12 pl-4 text-right">
                <div className="font-script-1 text-3xl text-[#ad616d] leading-none">
                  {WEDDING_DATA_PINK.ceremony.name1}
                </div>
                <div className="font-script-2 text-xl text-[#ad616d]/70 my-0.5">
                  &amp;
                </div>
                <div className="font-script-1 text-3xl text-[#ad616d] leading-none">
                  {WEDDING_DATA_PINK.ceremony.name2}
                </div>
              </div>
            </motion.div>

            {/* Con dấu sáp hồng pastel ở chính giữa */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.72 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-28 h-28 rounded-full bg-[#ad616d]/20 animate-ping" />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpen();
                  }}
                  aria-label="Chạm để mở thiệp"
                  className="pointer-events-auto relative w-24 h-24 rounded-full bg-gradient-to-br from-[#c97f8b] via-[#ad616d] to-[#874450] shadow-[0_8px_26px_rgba(173,97,109,0.45)] border-[3px] border-[#f4d7dc]/75 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <div className="w-[74px] h-[74px] rounded-full border border-white/45 flex flex-col items-center justify-center text-[#fff7f8]">
                    <span className="font-script-1 text-2xl leading-none">
                      H&amp;Q
                    </span>
                    <span className="text-[8px] uppercase tracking-[0.22em] mt-1 opacity-90">
                      Wedding
                    </span>
                  </div>
                </button>

                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-10 flex flex-col items-center whitespace-nowrap">
                  <div className="text-[#8c4652] font-serif-wedding text-base tracking-[0.14em] uppercase font-semibold bg-[#fdf6f7]/95 px-4 py-1 rounded-full shadow-xs border border-[#ad616d]/20">
                    Chạm để mở thiệp
                  </div>
                  <div className="mt-2.5 text-[#ad616d] animate-bounce">
                    <Pointer className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
