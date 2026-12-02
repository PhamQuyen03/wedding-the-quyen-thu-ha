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
  Fingerprint,
} from "lucide-react";
import { WEDDING_DATA_TRADITIONAL } from "@/data/weddingDataTraditional";
import { CommentItem } from "@/data/weddingData";
import OpeningSidesCenter from "@/components/OpeningSidesCenter";
import TemplateSwitcher from "@/components/TemplateSwitcher";

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

// Lịch tháng 4/2026 (Ngày 1 rơi vào Thứ 4)
const APR_2026_DAYS: (number | null)[] = [
  null, null, 1, 2, 3, 4, 5,
  6, 7, 8, 9, 10, 11, 12,
  13, 14, 15, 16, 17, 18, 19,
  20, 21, 22, 23, 24, 25, 26,
  27, 28, 29, 30, null, null, null,
];

export default function WeddingCardTraditional() {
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
  const [sliderIdx, setSliderIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [comments, setComments] = useState<CommentItem[]>(
    WEDDING_DATA_TRADITIONAL.initialComments
  );
  const [fullname, setFullname] = useState("");
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState<string | null>(null);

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
    const saved = localStorage.getItem("wedding_comments_qh_mau3");
    if (saved) {
      try {
        setComments(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    const target = new Date(WEDDING_DATA_TRADITIONAL.hero.targetIso).getTime();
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

  // Auto-advance gallery carousel
  useEffect(() => {
    const id = setInterval(() => {
      setSliderIdx((prev) => (prev + 1) % WEDDING_DATA_TRADITIONAL.gallery.length);
    }, 4000);
    return () => clearInterval(id);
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

  const showToast = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullname.trim() || !message.trim()) {
      showToast("Vui lòng nhập đầy đủ tên và lời chúc nhé!");
      return;
    }
    const now = new Date();
    const newComment: CommentItem = {
      id: String(Date.now()),
      fullname: fullname.trim(),
      timestamp: `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`,
      content: message.trim(),
    };
    const updated = [newComment, ...comments];
    setComments(updated);
    localStorage.setItem("wedding_comments_qh_mau3", JSON.stringify(updated));
    setFullname("");
    setMessage("");
    showToast("Lời chúc của bạn đã được gửi thành công!");
  };

  return (
    <main className="min-h-screen w-full flex justify-center bg-[#240b0a]">
      {isCardOpened && (
        <>
          <TemplateSwitcher />
          <button
            type="button"
            onClick={() => setIsCardOpened(false)}
            className="fixed top-3 right-3 z-40 rounded-full bg-black/60 hover:bg-black/75 backdrop-blur-md px-3 py-1.5 text-[11px] sm:text-xs text-white shadow-lg border border-white/15 transition cursor-pointer"
          >
            Xem lại bìa
          </button>
        </>
      )}
      <OpeningSidesCenter isOpen={isCardOpened} onOpen={handleOpenCard} />

      <div className="w-full max-w-[480px] bg-[#fdf7f0] shadow-2xl overflow-hidden relative">
        {/* ================= 1. HERO BANNER (TRADITIONAL RED + CLOUDS) ================= */}
        <section className="relative bg-[#9c302d] text-[#f9ebd2] pt-12 pb-14 px-6 text-center overflow-hidden">
          {/* Viền khung truyền thống */}
          <div className="absolute inset-3 border border-[#e8c682]/35 rounded-xl pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={isCardOpened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="relative z-10"
          >
            <div className="text-xs uppercase tracking-[0.35em] text-[#e8c682]">
              {WEDDING_DATA_TRADITIONAL.hero.label}
            </div>
            <h1 className="mt-2 font-script-1 text-5xl sm:text-[52px] text-white drop-shadow">
              {WEDDING_DATA_TRADITIONAL.hero.coupleTitle}
            </h1>
          </motion.div>

          {/* Khung ảnh cưới chính */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isCardOpened ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="relative z-10 mt-6 mx-auto w-[82%] p-2 bg-[#fdf7f0] rounded-t-full rounded-b-lg shadow-2xl border-2 border-[#e8c682]/70"
          >
            <img
              src={WEDDING_DATA_TRADITIONAL.hero.photo}
              alt={WEDDING_DATA_TRADITIONAL.hero.coupleTitle}
              className="w-full aspect-[3/4] object-cover rounded-t-full rounded-b-md"
            />
          </motion.div>

          {/* Ngày giờ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isCardOpened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.55 }}
            className="relative z-10 mt-7"
          >
            <div className="inline-flex items-center justify-center gap-5 border-y border-[#e8c682]/45 py-2.5 px-6">
              <div className="text-right text-sm leading-tight">
                <div className="font-bold text-base">
                  {WEDDING_DATA_TRADITIONAL.hero.time}
                </div>
                <div className="text-xs uppercase tracking-wider opacity-90">
                  {WEDDING_DATA_TRADITIONAL.hero.weekday}
                </div>
              </div>
              <div className="w-px h-9 bg-[#e8c682]/60" />
              <div className="font-serif-wedding text-3xl font-bold tracking-[0.14em] text-white">
                {WEDDING_DATA_TRADITIONAL.hero.date}
              </div>
            </div>
            <div className="mt-3 text-sm italic text-[#f5dfb8]">
              {WEDDING_DATA_TRADITIONAL.hero.lunarDate}
            </div>
          </motion.div>

          {/* Đám mây trang trí đáy banner */}
          <div className="absolute -bottom-6 -left-6 w-36 h-16 rounded-full bg-[#fdf7f0]/15 blur-xs pointer-events-none" />
          <div className="absolute -bottom-6 -right-6 w-36 h-16 rounded-full bg-[#fdf7f0]/15 blur-xs pointer-events-none" />
        </section>

        {/* ================= 2. CARD PEOPLE (GIA ĐÌNH & CÔ DÂU CHÚ RỂ) ================= */}
        <section className="py-14 px-5 text-center bg-[#fdf7f0]">
          <motion.h3
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-serif-wedding italic text-lg text-[#9c302d] leading-relaxed px-2"
          >
            {WEDDING_DATA_TRADITIONAL.couple.quoteLine1}
            <br />
            {WEDDING_DATA_TRADITIONAL.couple.quoteLine2}
          </motion.h3>

          {/* Nhà trai - Nhà gái */}
          <div className="mt-8 grid grid-cols-2 gap-4 text-[13px]">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-xl bg-white p-3.5 border border-[#9c302d]/15 shadow-xs space-y-1"
            >
              <div className="font-bold uppercase tracking-wider text-[#9c302d] mb-1">
                Nhà trai
              </div>
              <div className="text-neutral-800">
                <span className="text-neutral-500">Ông: </span>
                {WEDDING_DATA_TRADITIONAL.couple.groom.father}
              </div>
              <div className="text-neutral-800">
                <span className="text-neutral-500">Bà: </span>
                {WEDDING_DATA_TRADITIONAL.couple.groom.mother}
              </div>
            </motion.div>

            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-xl bg-white p-3.5 border border-[#9c302d]/15 shadow-xs space-y-1"
            >
              <div className="font-bold uppercase tracking-wider text-[#9c302d] mb-1">
                Nhà gái
              </div>
              <div className="text-neutral-800">
                <span className="text-neutral-500">Ông: </span>
                {WEDDING_DATA_TRADITIONAL.couple.bride.father}
              </div>
              <div className="text-neutral-800">
                <span className="text-neutral-500">Bà: </span>
                {WEDDING_DATA_TRADITIONAL.couple.bride.mother}
              </div>
            </motion.div>
          </div>

          {/* Biểu tượng vân tay ghép đôi */}
          <div className="my-7 flex items-center justify-center gap-2 text-[#9c302d]">
            <div className="h-px w-16 bg-[#9c302d]/25" />
            <div className="relative flex items-center justify-center">
              <Fingerprint className="w-8 h-8 -rotate-12 opacity-80" />
              <Fingerprint className="w-8 h-8 rotate-12 -ml-3 opacity-80" />
            </div>
            <div className="h-px w-16 bg-[#9c302d]/25" />
          </div>

          {/* Chú rể & Cô dâu */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-2"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                Chú rể
              </div>
              <div className="font-script-1 text-3xl text-[#9c302d]">
                {WEDDING_DATA_TRADITIONAL.couple.groom.name}
              </div>
              <div className="p-1.5 bg-white rounded-xl shadow-md border border-[#9c302d]/15">
                <img
                  src={WEDDING_DATA_TRADITIONAL.couple.groom.photo}
                  alt={WEDDING_DATA_TRADITIONAL.couple.groom.name}
                  className="w-full aspect-[3/4] object-cover rounded-lg"
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-2"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                Cô dâu
              </div>
              <div className="font-script-1 text-3xl text-[#9c302d]">
                {WEDDING_DATA_TRADITIONAL.couple.bride.name}
              </div>
              <div className="p-1.5 bg-white rounded-xl shadow-md border border-[#9c302d]/15">
                <img
                  src={WEDDING_DATA_TRADITIONAL.couple.bride.photo}
                  alt={WEDDING_DATA_TRADITIONAL.couple.bride.name}
                  className="w-full aspect-[3/4] object-cover rounded-lg"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= 3. THIỆP MỜI, LỊCH & COUNTDOWN ================= */}
        <section className="py-14 px-5 text-center bg-[#f6ece0]">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-script-1 text-5xl text-[#9c302d]">
              {WEDDING_DATA_TRADITIONAL.ceremony.heading}
            </h2>
            <p className="mt-1 text-sm text-neutral-700">
              {WEDDING_DATA_TRADITIONAL.ceremony.subtitle}
            </p>
          </motion.div>

          {/* 3 ảnh trung tâm */}
          <div className="mt-7 grid grid-cols-3 items-center gap-2">
            {WEDDING_DATA_TRADITIONAL.ceremony.slidePhotos.map((src, i) => (
              <motion.div
                key={src}
                variants={i === 0 ? fadeInLeft : i === 2 ? fadeInRight : fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`p-1 bg-white shadow-md rounded-lg overflow-hidden ${
                  i === 1 ? "scale-105 z-10 border-2 border-[#9c302d]/30" : "opacity-95"
                }`}
              >
                <img
                  src={src}
                  alt={`Slide ${i + 1}`}
                  className="w-full aspect-[3/4] object-cover rounded-md"
                />
              </motion.div>
            ))}
          </div>

          {/* Event Box Lễ thành hôn */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-9 rounded-2xl bg-white p-6 border border-[#9c302d]/20 shadow-sm"
          >
            <div className="font-serif-wedding text-2xl font-bold uppercase tracking-[0.15em] text-[#9c302d]">
              {WEDDING_DATA_TRADITIONAL.ceremony.title}
            </div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
              {WEDDING_DATA_TRADITIONAL.ceremony.timeWeekday}
            </div>

            <div className="mt-4 flex items-center justify-center gap-4 text-[#9c302d] font-serif-wedding">
              <div className="text-sm font-semibold tracking-wider">
                {WEDDING_DATA_TRADITIONAL.ceremony.month}
              </div>
              <div className="w-px h-10 bg-[#9c302d]/35" />
              <div className="text-5xl font-bold leading-none">
                {WEDDING_DATA_TRADITIONAL.ceremony.day}
              </div>
              <div className="w-px h-10 bg-[#9c302d]/35" />
              <div className="text-sm font-semibold tracking-wider">
                {WEDDING_DATA_TRADITIONAL.ceremony.year}
              </div>
            </div>

            <div className="mt-3 text-sm italic text-neutral-600">
              ({WEDDING_DATA_TRADITIONAL.ceremony.lunarDate})
            </div>
          </motion.div>

          {/* Mini Calendar Tháng 4/2026 */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-8 rounded-2xl bg-[#9c302d] text-white p-5 shadow-md"
          >
            <div className="flex items-center justify-between px-2 mb-4">
              <span className="font-serif-wedding text-xl font-semibold tracking-wider">
                Tháng 4
              </span>
              <Heart className="w-6 h-6 text-[#e8c682] fill-[#e8c682] animate-heartbeat" />
              <span className="font-serif-wedding text-xl font-semibold tracking-wider">
                2026
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1 text-xs font-semibold uppercase opacity-80 pb-2.5 border-b border-white/20">
              {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-2.5 pt-3 text-sm">
              {APR_2026_DAYS.map((day, idx) => {
                const isWeddingDay = day === 25;
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-center h-8 relative"
                  >
                    {isWeddingDay ? (
                      <div className="relative flex items-center justify-center">
                        <Heart className="w-9 h-9 text-[#e8c682] fill-[#e8c682] animate-heartbeat" />
                        <span className="absolute text-xs font-bold text-[#9c302d]">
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
          </motion.div>

          {/* Countdown */}
          <div className="mt-9">
            <div className="font-serif-wedding text-lg uppercase tracking-[0.18em] text-[#9c302d] font-semibold mb-4">
              Hôn lễ sẽ diễn ra sau
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {[
                { val: timeLeft.days, label: "Ngày" },
                { val: timeLeft.hours, label: "Giờ" },
                { val: timeLeft.minutes, label: "Phút" },
                { val: timeLeft.seconds, label: "Giây" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-white py-3 border border-[#9c302d]/20 shadow-xs"
                >
                  <div className="font-serif-wedding text-3xl font-bold text-[#9c302d] leading-none">
                    {item.val}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-neutral-500 mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 4. ĐỊA ĐIỂM TỔ CHỨC + GOOGLE MAPS IFRAME ================= */}
        <section className="py-14 px-5 text-center bg-[#fdf7f0]">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="w-12 h-12 rounded-full bg-[#9c302d]/10 text-[#9c302d] flex items-center justify-center mx-auto mb-3 animate-pulse">
              <MapPin className="w-6 h-6" />
            </div>
            <h2 className="font-serif-wedding text-2xl font-bold uppercase tracking-[0.14em] text-[#9c302d]">
              {WEDDING_DATA_TRADITIONAL.location.title}
            </h2>
            <div className="mt-3 text-lg font-bold text-neutral-900">
              {WEDDING_DATA_TRADITIONAL.location.venue}
            </div>
            <div className="mt-1 text-sm text-neutral-700">
              {WEDDING_DATA_TRADITIONAL.location.address}
            </div>

            {/* Nhúng Google Maps iframe */}
            <div className="mt-5 rounded-2xl overflow-hidden shadow-md border border-[#9c302d]/20 bg-neutral-100">
              <iframe
                src={WEDDING_DATA_TRADITIONAL.location.embedUrl}
                width="100%"
                height="260"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bản đồ địa điểm tổ chức"
              />
            </div>

            <div className="mt-5">
              <a
                href={WEDDING_DATA_TRADITIONAL.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#9c302d] hover:bg-[#7f2320] text-white text-sm font-medium px-7 py-2.5 rounded-full shadow-md transition animate-pulse"
              >
                <MapPin className="w-4 h-4" />
                Xem chỉ đường
              </a>
            </div>
          </motion.div>
        </section>

        {/* ================= 5. ALBUM HÌNH CƯỚI (SLIDER / CAROUSEL) ================= */}
        <section className="py-14 px-5 bg-[#f6ece0] text-center">
          <h2 className="font-script-1 text-5xl text-[#9c302d]">
            Album hình cưới
          </h2>
          <div className="w-16 h-0.5 bg-[#9c302d]/40 mx-auto mt-2 mb-7" />

          {/* Main Slide */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl bg-white p-2 border border-[#9c302d]/15">
            <div
              onClick={() => setLightboxIndex(sliderIdx)}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-xl cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={sliderIdx}
                  src={WEDDING_DATA_TRADITIONAL.gallery[sliderIdx]}
                  alt={`Album ${sliderIdx + 1}`}
                  initial={{ opacity: 0.3, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.45 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() =>
                setSliderIdx(
                  (sliderIdx - 1 + WEDDING_DATA_TRADITIONAL.gallery.length) %
                    WEDDING_DATA_TRADITIONAL.gallery.length
                )
              }
              aria-label="Ảnh trước"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center hover:bg-black/65 transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setSliderIdx(
                  (sliderIdx + 1) % WEDDING_DATA_TRADITIONAL.gallery.length
                )
              }
              aria-label="Ảnh tiếp"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center hover:bg-black/65 transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-2">
            {WEDDING_DATA_TRADITIONAL.gallery.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setSliderIdx(i)}
                className={`w-14 h-18 shrink-0 rounded-md overflow-hidden border-2 transition cursor-pointer ${
                  i === sliderIdx
                    ? "border-[#9c302d] scale-105"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt={`Thumb ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </section>

        {/* ================= 6. HỘP MỪNG CƯỚI ================= */}
        <section className="py-14 px-6 text-center bg-[#fdf7f0]">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-script-1 text-5xl text-[#9c302d]">
              Hộp mừng cưới
            </h2>
            <p className="mt-2 text-sm text-neutral-700">
              Cảm ơn tình cảm của mọi người đã dành cho chúng mình!
            </p>
            <button
              type="button"
              onClick={() => setGiftOpen(true)}
              className="mt-6 inline-flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-[#9c302d] text-white shadow-lg hover:bg-[#7f2320] transition animate-bounce cursor-pointer"
            >
              <Gift className="w-10 h-10" />
              <span className="text-[11px] mt-1 font-medium">Mở hộp</span>
            </button>
          </motion.div>
        </section>

        {/* ================= 7. SỔ LƯU BÚT ================= */}
        <section className="py-14 px-6 bg-[#f6ece0]">
          <div className="text-center mb-6">
            <h2 className="font-script-1 text-5xl text-[#9c302d]">
              Sổ lưu bút
            </h2>
            <p className="mt-2 text-sm text-neutral-700">
              Cảm ơn bạn rất nhiều vì đã gửi những lời chúc mừng tốt đẹp nhất đến
              đám cưới của chúng tôi!
            </p>
          </div>

          <form onSubmit={handleSubmitComment} className="space-y-3">
            <input
              type="text"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="Nhập tên của bạn*"
              maxLength={200}
              className="w-full rounded-lg border border-[#9c302d]/25 bg-white px-4 py-2.5 text-sm focus:border-[#9c302d] focus:outline-none"
            />
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Nhập lời chúc của bạn*"
              maxLength={1000}
              className="w-full rounded-lg border border-[#9c302d]/25 bg-white px-4 py-2.5 text-sm focus:border-[#9c302d] focus:outline-none resize-none"
            />
            <div className="text-center pt-1">
              <button
                type="submit"
                className="bg-[#9c302d] hover:bg-[#7f2320] text-white text-sm font-medium px-8 py-2.5 rounded-full shadow transition cursor-pointer"
              >
                Gửi lời chúc
              </button>
            </div>
          </form>

          <div className="mt-8 space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {comments.map((c) => (
              <div
                key={c.id}
                className="rounded-xl bg-white p-4 border border-[#9c302d]/15 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-[#9c302d]">
                    {c.fullname}
                  </span>
                  <span className="text-[11px] text-neutral-400">
                    {c.timestamp}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-neutral-700 leading-relaxed">
                  {c.content}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 8. THANK YOU FOOTER (WITH PHOTO BG) ================= */}
        <footer
          className="relative h-[420px] flex flex-col items-center justify-end pb-14 px-6 text-center text-white bg-cover bg-center"
          style={{
            backgroundImage: `url(${WEDDING_DATA_TRADITIONAL.thankyou.bgImage})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="relative z-10">
            <div className="font-script-1 text-6xl drop-shadow">Thank you!</div>
            <div className="mt-2 font-serif-wedding text-xl tracking-[0.2em] uppercase drop-shadow">
              {WEDDING_DATA_TRADITIONAL.thankyou.coupleName}
            </div>
          </div>
        </footer>
      </div>

      {/* FLOATING AUDIO & GIFT */}
      <audio ref={audioRef} src={WEDDING_DATA_TRADITIONAL.audioUrl} loop />

      {isCardOpened && (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setGiftOpen(true)}
            title="Quà cưới cho CDCR"
            className="w-12 h-12 rounded-full bg-[#9c302d] text-white shadow-lg flex items-center justify-center hover:scale-105 transition cursor-pointer"
          >
            <Gift className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={toggleAudio}
            title={isPlaying ? "Tắt nhạc" : "Bật nhạc"}
            className={`w-12 h-12 rounded-full bg-[#9c302d] text-white shadow-lg flex items-center justify-center hover:scale-105 transition cursor-pointer ${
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
              className="bg-white rounded-2xl max-w-sm w-full p-6 text-center relative shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setGiftOpen(false)}
                className="absolute top-3 right-3 text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="font-serif-wedding text-2xl font-bold text-[#9c302d]">
                Quà cưới
              </h3>
              <p className="mt-2 font-medium text-neutral-700">
                {WEDDING_DATA_TRADITIONAL.gift.header}
              </p>
              <img
                src={WEDDING_DATA_TRADITIONAL.gift.qrImage}
                alt="QR Mừng cưới"
                className="w-60 h-60 object-contain mx-auto mt-3 rounded-lg border p-2"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX */}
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
                  (lightboxIndex - 1 + WEDDING_DATA_TRADITIONAL.gallery.length) %
                    WEDDING_DATA_TRADITIONAL.gallery.length
                );
              }}
              className="absolute left-3 text-white/80 hover:text-white p-2 cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <img
              src={WEDDING_DATA_TRADITIONAL.gallery[lightboxIndex]}
              alt="Full photo"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[90vw] object-contain rounded-md"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex + 1) % WEDDING_DATA_TRADITIONAL.gallery.length
                );
              }}
              className="absolute right-3 text-white/80 hover:text-white p-2 cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 text-white text-sm px-5 py-2.5 rounded-full shadow-xl whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
