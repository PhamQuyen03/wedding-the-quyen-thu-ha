"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Gift,
  Music,
  VolumeX,
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { WEDDING_DATA } from "@/data/weddingData";
import OpeningSides from "@/components/OpeningSides";
import TemplateSwitcher from "@/components/TemplateSwitcher";
import WeddingMonogram from "@/components/WeddingMonogram";
import { useSideFilter, matchesSideFilter } from "@/lib/useSideFilter";

const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

// Lịch tháng 2/2027 (Ngày 1 rơi vào Thứ Hai, tháng có 28 ngày)
const FEB_2027_DAYS: (number | null)[] = [
  1, 2, 3, 4, 5, 6, 7,
  8, 9, 10, 11, 12, 13, 14,
  15, 16, 17, 18, 19, 20, 21,
  22, 23, 24, 25, 26, 27, 28,
];

export default function WeddingCard() {
  const [isCardOpened, setIsCardOpened] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const [giftOpen, setGiftOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sideFilter = useSideFilter();
  const visibleEvents = WEDDING_DATA.events.filter((ev) =>
    matchesSideFilter(ev.id, sideFilter)
  );

  useEffect(() => {
    if (!isCardOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCardOpened]);

  useEffect(() => {
    const target = new Date(WEDDING_DATA.hero.targetIso).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenCard = async () => {
    setIsCardOpened(true);
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const toggleAudio = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <main className="min-h-screen w-full flex justify-center bg-[#180709]">
      {isCardOpened && <TemplateSwitcher />}
      <OpeningSides isOpen={isCardOpened} onOpen={handleOpenCard} />

      <div className="w-full max-w-[480px] bg-[#fbf8f4] shadow-2xl overflow-hidden relative">
        {/* 1. HERO BANNER */}
        <section
          className="relative min-h-[100svh] flex flex-col justify-between items-center text-center text-white px-6 py-14 bg-cover bg-center"
          style={{ backgroundImage: `url(${WEDDING_DATA.hero.bgImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/65" />

          <motion.h1
            initial={{ opacity: 0, scale: 0.85 }}
            animate={isCardOpened ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative z-10 font-script-1 text-[48px] sm:text-[54px] leading-tight drop-shadow-md mt-6"
          >
            {WEDDING_DATA.hero.eyebrow}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isCardOpened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="relative z-10 mb-4"
          >
            <div className="font-serif-wedding uppercase tracking-[0.14em] text-[25px] font-medium drop-shadow">
              <span>{WEDDING_DATA.groom.name}</span>{" "}
              <span className="font-script-1 text-[30px] mx-1">&amp;</span>{" "}
              <span>{WEDDING_DATA.bride.name}</span>
            </div>
            <div className="mt-2 tracking-[0.35em] text-sm font-light opacity-95">
              {WEDDING_DATA.hero.dateDisplay}
            </div>
          </motion.div>
        </section>

        {/* 2. COUNTDOWN & ENVELOPE */}
        <section className="py-14 px-6 text-center bg-[#fbf8f4]">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center mb-4"
          >
            <WeddingMonogram className="w-24 h-24" />
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-serif-wedding text-xl uppercase tracking-[0.18em] text-[#83040d] leading-relaxed"
          >
            We will become
            <br />
            Husband and wife in
          </motion.h2>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-6 flex items-center justify-center gap-2 text-[#83040d] font-serif-wedding"
          >
            {[
              { val: timeLeft.days, label: "Ngày" },
              { val: timeLeft.hours, label: "Giờ" },
              { val: timeLeft.minutes, label: "Phút" },
              { val: timeLeft.seconds, label: "Giây" },
            ].map((item, idx) => (
              <React.Fragment key={item.label}>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-lg bg-[#83040d] text-white flex items-center justify-center text-3xl font-semibold shadow-md">
                    {item.val}
                  </div>
                  <span className="text-[11px] uppercase tracking-wider mt-1.5 text-neutral-600">
                    {item.label}
                  </span>
                </div>
                {idx < 3 && (
                  <span className="text-2xl font-bold -mt-5 text-[#83040d]">:</span>
                )}
              </React.Fragment>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative mt-16 mx-auto w-[300px] h-[250px] flex items-end justify-center"
          >
            <div className="absolute bottom-0 w-full h-[175px] bg-[#5c080e] rounded-b-xl shadow-lg" />
            <div
              className="absolute bottom-14 left-5 w-[145px] h-[195px] rounded-md border-4 border-white shadow-xl bg-cover bg-center -rotate-6 transition-transform duration-500 hover:-translate-y-3"
              style={{ backgroundImage: `url(${WEDDING_DATA.envelopePhotos[0]})` }}
            />
            <div
              className="absolute bottom-12 right-5 w-[145px] h-[195px] rounded-md border-4 border-white shadow-xl bg-cover bg-center rotate-6 transition-transform duration-500 hover:-translate-y-3"
              style={{ backgroundImage: `url(${WEDDING_DATA.envelopePhotos[1]})` }}
            />
            <div
              className="relative z-10 w-full h-[145px] bg-[#83040d] rounded-b-xl shadow-inner flex items-end justify-center pb-4"
              style={{
                clipPath: "polygon(0 0, 50% 42%, 100% 0, 100% 100%, 0 100%)",
              }}
            >
              <span className="font-script-1 text-[#f7e6ca] text-2xl opacity-90">
                Q &amp; H
              </span>
            </div>
          </motion.div>
        </section>

        {/* 3. SAVE THE DATE */}
        <section
          className="relative h-[420px] flex items-center justify-center text-center bg-cover bg-center"
          style={{ backgroundImage: `url(${WEDDING_DATA.saveTheDateBg})` }}
        >
          <div className="absolute inset-0 bg-black/35" />
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative z-10 text-white font-serif-wedding text-5xl tracking-[0.15em] uppercase leading-tight drop-shadow-lg"
          >
            Save
            <br />
            <span className="font-script-1 lowercase text-6xl tracking-normal font-normal">
              the
            </span>{" "}
            Date
          </motion.h2>
        </section>

        {/* 4. THÔNG TIN GIA ĐÌNH & TIỆC CƯỚI */}
        <section className="py-14 px-5 text-center bg-[#fbf8f4]">
          <div className="grid grid-cols-[1fr_1px_1fr] items-start gap-3">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-1 text-[13px]"
            >
              <div className="font-bold uppercase text-black mb-1.5">Nhà Trai</div>
              <div className="text-[#83040d] font-medium">
                Ông: {WEDDING_DATA.groom.father}
              </div>
              <div className="text-[#83040d] font-medium">
                Bà: {WEDDING_DATA.groom.mother}
              </div>
            </motion.div>

            <div className="w-px h-20 bg-[#83040d]/30 mx-auto" />

            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-1 text-[13px]"
            >
              <div className="font-bold uppercase text-black mb-1.5">Nhà gái</div>
              <div className="text-[#83040d] font-medium">
                Ông: {WEDDING_DATA.bride.father}
              </div>
              <div className="text-[#83040d] font-medium">
                Bà: {WEDDING_DATA.bride.mother}
              </div>
            </motion.div>
          </div>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-8 text-[14px] text-neutral-800 leading-relaxed"
          >
            Trân trọng kính mời đến dự
            <br />
            tiệc mừng lễ hạnh phúc của chúng tôi
          </motion.p>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="my-7 text-[#83040d]"
          >
            <div className="font-script-1 text-[62px] leading-none">
              {WEDDING_DATA.groom.name}
            </div>
            <div className="font-script-2 text-4xl my-1 text-neutral-700">&amp;</div>
            <div className="font-script-1 text-[62px] leading-none">
              {WEDDING_DATA.bride.name}
            </div>
          </motion.div>

          <div className="space-y-8 mt-8">
            {visibleEvents.map((ev, index) => (
              <React.Fragment key={ev.id}>
                <motion.div
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="rounded-2xl border border-[#83040d]/20 bg-white shadow-sm overflow-hidden pb-6"
                >
                  <div className="bg-[#83040d] text-white py-2.5 px-4 uppercase tracking-wider text-sm font-semibold">
                    {ev.title}
                  </div>

                  <div className="px-6 pt-6 flex flex-col gap-5">
                    {[ev.reception, ev.ceremony].map((slot, slotIdx) => (
                      <React.Fragment key={slot.label}>
                        {slotIdx > 0 && (
                          <div className="mx-auto w-24 h-px bg-[#83040d]/20" />
                        )}
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#83040d]/80">
                            {slot.label}
                          </div>
                          <div className="text-sm font-semibold text-neutral-800">
                            {slot.timeWeekday}
                          </div>
                          <div className="text-[30px] font-serif-wedding font-bold text-[#83040d] tracking-wider leading-none py-1">
                            {slot.date}
                          </div>
                          <div className="text-xs italic text-neutral-600">
                            {slot.lunarDate}
                          </div>
                        </div>
                      </React.Fragment>
                    ))}

                    <div className="mx-auto w-24 h-px bg-[#83040d]/20" />

                    <div className="space-y-1">
                      <div className="text-xs uppercase tracking-widest text-neutral-500">
                        Địa điểm:
                      </div>
                      {ev.venuePrefix && (
                        <div className="text-base font-medium text-neutral-800">
                          {ev.venuePrefix}
                        </div>
                      )}
                      <div className="font-script-1 text-[42px] text-[#83040d] leading-tight">
                        {ev.venueScript}
                      </div>
                      {ev.venueSuffix && (
                        <div className="text-base font-medium text-neutral-800">
                          {ev.venueSuffix}
                        </div>
                      )}
                      <div className="text-sm text-neutral-700 pt-1 px-2">
                        {ev.address}
                      </div>
                    </div>

                    <div className="pt-4">
                      <a
                        href={ev.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#83040d] hover:bg-[#6b0d13] text-white text-sm font-medium px-6 py-2.5 rounded-full shadow-md transition animate-pulse"
                      >
                        <MapPin className="w-4 h-4" />
                        Chỉ đường
                      </a>
                    </div>
                  </div>
                </motion.div>

                {index < visibleEvents.length - 1 && (
                  <div className="w-24 h-px bg-[#83040d]/30 mx-auto" />
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* 5. THE STORY OF LOVE */}
        <section className="py-14 px-5 bg-[#f5ede3]">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center font-serif-wedding text-3xl uppercase tracking-[0.15em] text-[#83040d] mb-10"
          >
            The story{" "}
            <span className="font-script-1 lowercase text-4xl font-normal">
              of
            </span>{" "}
            love
          </motion.h2>

          <div className="space-y-10">
            <div className="grid grid-cols-2 items-center gap-4">
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-2 bg-white shadow-lg -rotate-2 rounded-sm"
              >
                <img
                  src={WEDDING_DATA.groom.photo1}
                  alt={WEDDING_DATA.groom.name}
                  className="w-full aspect-[3/4] object-cover"
                />
              </motion.div>
              <motion.div
                variants={fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-script-1 text-4xl text-neutral-900">
                  Chú rể
                </div>
                <div className="font-serif-wedding text-2xl font-semibold text-[#83040d] mt-1">
                  {WEDDING_DATA.groom.name}
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 items-center gap-4">
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-script-1 text-4xl text-neutral-900">
                  Cô dâu
                </div>
                <div className="font-serif-wedding text-2xl font-semibold text-[#83040d] mt-1">
                  {WEDDING_DATA.bride.name}
                </div>
              </motion.div>
              <motion.div
                variants={fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-2 bg-white shadow-lg rotate-2 rounded-sm"
              >
                <img
                  src={WEDDING_DATA.bride.photo1}
                  alt={WEDDING_DATA.bride.name}
                  className="w-full aspect-[3/4] object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 6. FILM STRIP & ALBUM GALLERY */}
        <section className="py-12 bg-[#fbf8f4]">
          <div className="bg-[#181818] py-2.5 overflow-hidden shadow-inner">
            <div className="h-2.5 w-full film-sprockets opacity-85 mb-2" />
            <div className="animate-film-scroll gap-3 px-2">
              {[...WEDDING_DATA.filmPhotos, ...WEDDING_DATA.filmPhotos].map(
                (src, i) => (
                  <div
                    key={i}
                    className="w-36 h-48 shrink-0 rounded-sm overflow-hidden border border-white/15"
                  >
                    <img
                      src={src}
                      alt={`Film ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )
              )}
            </div>
            <div className="h-2.5 w-full film-sprockets opacity-85 mt-2" />
          </div>

          <div className="px-5 py-12 space-y-6">
            <div className="grid grid-cols-2 items-center gap-4">
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-script-1 text-4xl text-[#83040d]">The</div>
                <div className="font-serif-wedding text-3xl uppercase tracking-[0.2em] font-semibold">
                  Album
                </div>
              </motion.div>
              <motion.div
                variants={fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-1.5 bg-white shadow-md rotate-2"
              >
                <img
                  src={WEDDING_DATA.groom.photo2}
                  alt="Album Groom"
                  className="w-full aspect-[3/4] object-cover"
                />
              </motion.div>
            </div>

            <div className="grid grid-cols-2 items-center gap-4">
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-1.5 bg-white shadow-md -rotate-2"
              >
                <img
                  src={WEDDING_DATA.bride.photo2}
                  alt="Album Bride"
                  className="w-full aspect-[3/4] object-cover"
                />
              </motion.div>
              <motion.div
                variants={fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center font-serif-wedding text-3xl uppercase tracking-[0.2em] font-semibold text-[#83040d] leading-snug"
              >
                Of
                <br />
                Love
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 px-3">
            {WEDDING_DATA.gallery.map((photo, idx) => (
              <motion.button
                key={photo.thumb}
                type="button"
                variants={idx % 2 === 0 ? fadeInLeft : fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                onClick={() => setLightboxIndex(idx)}
                className="group overflow-hidden rounded-md shadow-sm bg-neutral-200 aspect-[2/3] focus:outline-none cursor-pointer"
              >
                <img
                  src={photo.thumb}
                  alt={`Ảnh cưới ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </motion.button>
            ))}
          </div>
        </section>

        {/* 7. MINI CALENDAR (FEB 2027) */}
        <section className="py-14 px-6 bg-[#83040d] text-white text-center">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="tracking-[0.35em] text-sm opacity-80">2027</div>
            <div className="font-script-1 text-5xl mt-1 mb-6">February</div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/15">
              <div className="grid grid-cols-7 gap-1 text-xs font-semibold uppercase opacity-80 pb-3 border-b border-white/15">
                {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-y-3 pt-3 text-sm">
                {FEB_2027_DAYS.map((day, idx) => {
                  const isReceptionDay = day === 20;
                  const isWeddingDay = day === 21;
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-center h-9 relative"
                    >
                      {isWeddingDay ? (
                        <div className="relative flex items-center justify-center">
                          <Heart className="w-9 h-9 text-[#f7e6ca] fill-[#c60d27] animate-heartbeat" />
                          <span className="absolute text-xs font-bold text-white">
                            {day}
                          </span>
                        </div>
                      ) : isReceptionDay ? (
                        <div className="w-8 h-8 rounded-full border border-dashed border-[#f7e6ca] bg-white/15 flex items-center justify-center">
                          <span className="text-xs font-bold text-[#f7e6ca]">
                            {day}
                          </span>
                        </div>
                      ) : (
                        <span className={day ? "opacity-90" : "opacity-0"}>
                          {day ?? "."}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-center gap-4 text-[11px] text-[#f7e6ca]/90">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-dashed border-[#f7e6ca] bg-white/15 inline-block" />
                  20.02: Tiệc cưới (17:00)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="w-3 h-3 text-[#f7e6ca] fill-[#c60d27]" />
                  21.02: Lễ thành hôn
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 8. HỘP MỪNG CƯỚI */}
        <section className="py-14 px-6 text-center bg-[#f5ede3]">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-script-1 text-5xl text-[#83040d]">
              Hộp mừng cưới
            </h2>
            <p className="mt-2 text-sm text-neutral-700">
              Cảm ơn tình cảm của mọi người đã dành cho chúng mình!
            </p>
            <button
              type="button"
              onClick={() => setGiftOpen(true)}
              className="mt-6 inline-flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-[#83040d] text-white shadow-lg hover:bg-[#6b0d13] transition animate-bounce cursor-pointer"
            >
              <Gift className="w-10 h-10" />
              <span className="text-[11px] mt-1 font-medium">Mở hộp</span>
            </button>
          </motion.div>
        </section>

        {/* 10. THANK YOU FOOTER */}
        <footer className="py-16 px-6 bg-[#83040d] text-white text-center">
          <div className="font-script-1 text-6xl mb-4">Thank You!</div>
          <p className="text-sm leading-relaxed opacity-90 max-w-sm mx-auto">
            Cảm ơn bạn đã dành tình cảm cho chúng mình!
            <br />
            Sự hiện diện của bạn chính là món quà ý nghĩa nhất và chúng mình vô
            cùng trân quý khi được cùng bạn chia sẻ niềm hạnh phúc trong ngày
            trọng đại này.
          </p>
        </footer>
      </div>

      {/* FLOATING AUDIO & GIFT BUTTONS */}
      <audio ref={audioRef} src={WEDDING_DATA.audioUrl} loop />

      {isCardOpened && (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setGiftOpen(true)}
            title="Quà cưới cho CDCR"
            className="w-12 h-12 rounded-full bg-[#83040d] text-white shadow-lg flex items-center justify-center hover:scale-105 transition cursor-pointer"
          >
            <Gift className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={toggleAudio}
            title={isPlaying ? "Tắt nhạc" : "Bật nhạc"}
            className={`w-12 h-12 rounded-full bg-[#83040d] text-white shadow-lg flex items-center justify-center hover:scale-105 transition cursor-pointer ${
              isPlaying ? "animate-spin" : ""
            }`}
            style={{ animationDuration: "6s" }}
          >
            {isPlaying ? (
              <Music className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </button>
        </div>
      )}

      {/* MODAL QUÀ CƯỚI (QR) */}
      <AnimatePresence>
        {giftOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGiftOpen(false)}
            className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-md w-full p-6 text-center relative shadow-2xl max-h-[85vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setGiftOpen(false)}
                className="absolute top-3 right-3 text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="font-serif-wedding text-2xl font-bold text-[#83040d]">
                Quà cưới
              </h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WEDDING_DATA.giftQrs.map((item) => (
                  <div key={item.header}>
                    <p className="font-medium text-sm text-neutral-700">
                      {item.header}
                    </p>
                    <img
                      src={item.qrImage}
                      alt={`QR Mừng cưới ${item.header}`}
                      className="w-48 h-48 object-contain mx-auto mt-2 rounded-lg border p-2"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX XEM ẢNH FULL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + WEDDING_DATA.gallery.length) %
                    WEDDING_DATA.gallery.length
                );
              }}
              className="absolute left-3 text-white/80 hover:text-white p-2 cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <img
              src={WEDDING_DATA.gallery[lightboxIndex].full}
              alt="Full photo"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[90vw] object-contain rounded-md"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex + 1) % WEDDING_DATA.gallery.length
                );
              }}
              className="absolute right-3 text-white/80 hover:text-white p-2 cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
