"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pointer } from "lucide-react";

interface OpeningSidesProps {
  isOpen: boolean;
  onOpen: () => void;
}

export default function OpeningSides({ isOpen, onOpen }: OpeningSidesProps) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <div
          id="card-opening-sides"
          onClick={onOpen}
          role="button"
          tabIndex={0}
          aria-label="Chạm để mở thiệp"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onOpen();
          }}
          className="fixed inset-0 z-50 flex justify-center bg-[#180709]/95 cursor-pointer select-none overflow-hidden"
        >
          <div className="relative w-full max-w-[480px] h-full overflow-hidden shadow-2xl">
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "105%" }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              className="absolute top-0 right-0 w-1/2 h-full bg-[#fff8ed] border-l border-[#83040d]/15 shadow-inner flex items-center justify-start"
            >
              <div className="absolute inset-y-6 right-4 left-2 border-y border-r border-[#83040d]/25 pointer-events-none" />
              <div className="pl-12 pr-4 text-left opacity-80">
                <div className="font-serif-wedding text-[11px] uppercase tracking-[0.28em] text-[#83040d]/80">
                  Save The Date
                </div>
                <div className="font-serif-wedding text-lg tracking-[0.2em] text-[#83040d] mt-1 font-semibold">
                  21.02.2027
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "-105%" }}
              transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              className="absolute top-0 left-0 w-1/2 h-full bg-[#fff8ed] border-r border-[#83040d]/20 shadow-lg flex items-center justify-end"
            >
              <div className="absolute inset-y-6 left-4 right-2 border-y border-l border-[#83040d]/25 pointer-events-none" />
              <div className="pr-12 pl-4 text-right">
                <div className="font-script-1 text-3xl text-[#83040d] leading-none">
                  Thế Quyền
                </div>
                <div className="font-script-2 text-xl text-[#83040d]/70 my-0.5">
                  &amp;
                </div>
                <div className="font-script-1 text-3xl text-[#83040d] leading-none">
                  Thu Hà
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-28 h-28 rounded-full bg-[#83040d]/20 animate-ping" />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpen();
                  }}
                  aria-label="Chạm để mở thiệp"
                  className="pointer-events-auto relative w-24 h-24 rounded-full bg-gradient-to-br from-[#a3121d] via-[#83040d] to-[#560308] shadow-[0_8px_24px_rgba(131,4,13,0.45)] border-[3px] border-[#d4af37]/60 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <div className="w-[74px] h-[74px] rounded-full border border-[#f7e6ca]/45 flex flex-col items-center justify-center text-[#f7e6ca]">
                    <span className="font-script-1 text-2xl leading-none">
                      Q&amp;H
                    </span>
                    <span className="text-[8px] uppercase tracking-[0.22em] mt-0.5 opacity-85">
                      Wedding
                    </span>
                  </div>
                </button>

                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-10 flex flex-col items-center whitespace-nowrap">
                  <div className="text-[#83040d] font-serif-wedding text-base tracking-[0.14em] uppercase font-semibold bg-[#fff8ed]/90 px-4 py-1 rounded-full shadow-xs border border-[#83040d]/15">
                    Chạm để mở thiệp
                  </div>
                  <div className="mt-2.5 text-[#83040d] animate-bounce">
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
