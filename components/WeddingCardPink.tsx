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
  Camera,
  Sparkles,
  Wine,
  Flower2,
} from "lucide-react";
import { WEDDING_DATA_PINK } from "@/data/weddingDataPink";
import { CommentItem } from "@/data/weddingData";
import TemplateSwitcher from "@/components/TemplateSwitcher";
import OpeningSidesPink from "@/components/OpeningSidesPink";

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

// Lịch tháng 2/2027 (Ngày 1 rơi vào Thứ Hai, tháng có 28 ngày)
const FEB_2027_DAYS: (number | null)[] = [
  1, 2, 3, 4, 5, 6, 7,
  8, 9, 10, 11, 12, 13, 14,
  15, 16, 17, 18, 19, 20, 21,
  22, 23, 24, 25, 26, 27, 28,
];

export default function WeddingCardPink() {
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

  const [comments, setComments] = useState<CommentItem[]>(
    WEDDING_DATA_PINK.initialComments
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
    const saved = localStorage.getItem("wedding_comments_qh_mau2");
    if (saved) {
      try {
        setComments(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    const target = new Date(WEDDING_DATA_PINK.timeline.targetIso).getTime();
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
    localStorage.setItem("wedding_comments_qh_mau2", JSON.stringify(updated));
    setFullname("");
    setMessage("");
    showToast("Lời chúc của bạn đã được gửi thành công!");
  };

  const renderTimelineIcon = (type: "camera" | "rings" | "wine") => {
    if (type === "camera") return <Camera className="w-6 h-6 text-[#ad616d]" />;
    if (type === "rings") return <Sparkles className="w-6 h-6 text-[#ad616d]" />;
    return <Wine className="w-6 h-6 text-[#ad616d]" />;
  };

  return (
    <main className="min-h-screen w-full flex justify-center bg-[#2a191c]">
      <TemplateSwitcher />
      <OpeningSidesPink isOpen={isCardOpened} onOpen={handleOpenCard} />

      <div className="w-full max-w-[480px] bg-[#fdf9f8] shadow-2xl overflow-hidden relative">
        {/* ================= 1. HERO BANNER ================= */}
        <section
          className="relative min-h-[96svh] flex flex-col justify-end items-center text-center text-white px-6 pb-16 bg-cover bg-center"
          style={{ backgroundImage: `url(${WEDDING_DATA_PINK.hero.bgImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/65" />

          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={isCardOpened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="relative z-10 font-script-1 text-[74px] sm:text-[86px] leading-none drop-shadow-lg flex flex-wrap items-center justify-center gap-3"
          >
            <span>{WEDDING_DATA_PINK.hero.shortName1}</span>
            <span className="text-[48px] opacity-90 font-script-2">&amp;</span>
            <span>{WEDDING_DATA_PINK.hero.shortName2}</span>
          </motion.h1>
        </section>

        {/* ================= 2. SAVE THE DATE ================= */}
        <section className="py-14 px-6 text-center bg-paper-texture relative overflow-hidden">
          <Flower2 className="w-24 h-24 text-[#ad616d]/10 absolute -top-4 -left-4 rotate-12 pointer-events-none" />

          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-serif-wedding text-2xl sm:text-[26px] text-[#ad616d] leading-snug font-medium"
          >
            {WEDDING_DATA_PINK.intro.titleLine1}
            <br />
            {WEDDING_DATA_PINK.intro.titleLine2}
          </motion.h2>

          <motion.h3
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-4 font-script-1 text-4xl text-[#ad616d]"
          >
            {WEDDING_DATA_PINK.intro.subtitle}
          </motion.h3>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-2 font-serif-wedding text-xl tracking-[0.28em] text-neutral-700 font-semibold"
          >
            {WEDDING_DATA_PINK.intro.date}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotateY: 75 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="mt-8 mx-auto w-[72%] p-2.5 bg-white shadow-xl rounded-t-full border border-[#ad616d]/20"
          >
            <img
              src={WEDDING_DATA_PINK.intro.couplePhoto}
              alt="Couple"
              className="w-full aspect-[3/4] object-cover rounded-t-full"
            />
          </motion.div>
        </section>

        {/* ================= 3. MINI CALENDAR (FEB 2027) ================= */}
        <section className="py-12 px-6 bg-[#ad616d] text-white text-center">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="font-serif-wedding uppercase tracking-[0.3em] text-sm opacity-90 mb-1">
              February 2027
            </div>

            <div className="mt-4 bg-white/12 backdrop-blur-xs rounded-2xl p-4 border border-white/20">
              <div className="grid grid-cols-7 gap-1 text-xs font-semibold uppercase opacity-85 pb-3 border-b border-white/20">
                {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-y-2.5 pt-3 text-sm">
                {FEB_2027_DAYS.map((day, idx) => {
                  const isWeddingDay = day === 21;
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-center h-9 relative"
                    >
                      {isWeddingDay ? (
                        <div className="relative flex items-center justify-center">
                          <Heart className="w-9 h-9 text-white fill-white animate-heartbeat" />
                          <span className="absolute text-xs font-bold text-[#ad616d]">
                            {day}
                          </span>
                        </div>
                      ) : (
                        <span className={day ? "opacity-95" : "opacity-0"}>
                          {day ?? "."}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ================= 4. CEREMONY & EVENTS ================= */}
        <section className="py-14 px-5 text-center bg-paper-texture">
          {/* Thông tin gia đình 2 bên */}
          <div className="mb-9 grid grid-cols-2 gap-3.5 text-[13px]">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-xl bg-white/90 p-3.5 border border-[#ad616d]/20 shadow-xs space-y-1"
            >
              <div className="font-serif-wedding font-bold uppercase tracking-wider text-[#ad616d] mb-1">
                Nhà trai
              </div>
              <div className="text-neutral-800">
                <span className="text-neutral-500">Ông: </span>
                {WEDDING_DATA_PINK.family.groom.father}
              </div>
              <div className="text-neutral-800">
                <span className="text-neutral-500">Bà: </span>
                {WEDDING_DATA_PINK.family.groom.mother}
              </div>
            </motion.div>

            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-xl bg-white/90 p-3.5 border border-[#ad616d]/20 shadow-xs space-y-1"
            >
              <div className="font-serif-wedding font-bold uppercase tracking-wider text-[#ad616d] mb-1">
                Nhà gái
              </div>
              <div className="text-neutral-800">
                <span className="text-neutral-500">Ông: </span>
                {WEDDING_DATA_PINK.family.bride.father}
              </div>
              <div className="text-neutral-800">
                <span className="text-neutral-500">Bà: </span>
                {WEDDING_DATA_PINK.family.bride.mother}
              </div>
            </motion.div>
          </div>

          <motion.h3
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.16em] text-neutral-600 leading-relaxed whitespace-pre-line"
          >
            {WEDDING_DATA_PINK.ceremony.introTitle}
          </motion.h3>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="my-5 font-script-1 text-[46px] text-[#ad616d] leading-tight"
          >
            <div>{WEDDING_DATA_PINK.ceremony.name1}</div>
            <div>{WEDDING_DATA_PINK.ceremony.name2}</div>
          </motion.div>

          {/* 2 ảnh nghiêng đối xứng */}
          <div className="grid grid-cols-2 gap-4 my-8 px-2">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="p-2 bg-white shadow-lg -rotate-3 rounded-sm"
            >
              <img
                src={WEDDING_DATA_PINK.ceremony.bridePhoto}
                alt={WEDDING_DATA_PINK.ceremony.name1}
                className="w-full aspect-[3/4] object-cover"
              />
            </motion.div>
            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="p-2 bg-white shadow-lg rotate-3 rounded-sm mt-4"
            >
              <img
                src={WEDDING_DATA_PINK.ceremony.groomPhoto}
                alt={WEDDING_DATA_PINK.ceremony.name2}
                className="w-full aspect-[3/4] object-cover"
              />
            </motion.div>
          </div>

          {/* Event Box */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-8 rounded-2xl border border-[#ad616d]/25 bg-white/90 p-6 shadow-sm"
          >
            <Flower2 className="w-8 h-8 text-[#ad616d] mx-auto mb-3 opacity-80" />

            <div className="text-[19px] font-serif-wedding text-[#ad616d] leading-relaxed">
              {WEDDING_DATA_PINK.ceremony.eventTitlePrefix}
              <br />
              vào lúc{" "}
              <span className="font-bold">
                {WEDDING_DATA_PINK.ceremony.timeText}
              </span>
            </div>

            <div className="mt-4 text-sm uppercase tracking-[0.2em] text-neutral-600 font-medium">
              {WEDDING_DATA_PINK.ceremony.weekday}
            </div>

            {/* THÁNG 11 | 4 | NĂM 2026 */}
            <div className="mt-3 flex items-center justify-center gap-4 text-[#ad616d] font-serif-wedding">
              <div className="text-sm font-semibold tracking-wider">
                {WEDDING_DATA_PINK.ceremony.month}
              </div>
              <div className="w-px h-10 bg-[#ad616d]/40" />
              <div className="text-5xl font-bold leading-none">
                {WEDDING_DATA_PINK.ceremony.day}
              </div>
              <div className="w-px h-10 bg-[#ad616d]/40" />
              <div className="text-sm font-semibold tracking-wider">
                {WEDDING_DATA_PINK.ceremony.year}
              </div>
            </div>

            <div className="mt-3 text-sm italic text-neutral-600">
              {WEDDING_DATA_PINK.ceremony.lunarDate}
            </div>

            <div className="my-5 flex items-center justify-center gap-3">
              <div className="h-px w-14 bg-[#ad616d]/30" />
              <Heart className="w-5 h-5 text-[#ad616d] fill-[#ad616d]/20 animate-pulse" />
              <div className="h-px w-14 bg-[#ad616d]/30" />
            </div>

            <div className="font-serif-wedding text-[22px] font-semibold text-[#ad616d]">
              {WEDDING_DATA_PINK.ceremony.venue}
            </div>
            <div className="mt-1.5 text-[15px] text-[#ad616d]/90">
              {WEDDING_DATA_PINK.ceremony.address}
            </div>

            <div className="mt-6">
              <a
                href={WEDDING_DATA_PINK.ceremony.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#ad616d] hover:bg-[#8f4a55] text-white text-sm font-medium px-6 py-2.5 rounded-full shadow-md transition animate-pulse"
              >
                <MapPin className="w-4 h-4" />
                Chỉ đường
              </a>
            </div>
          </motion.div>
        </section>

        {/* ================= 5. TIMELINE & COUNTDOWN ================= */}
        <section className="py-12 px-5 bg-paper-texture">
          {/* Ảnh header Timeline */}
          <div className="relative rounded-2xl overflow-hidden shadow-md h-56 flex items-end justify-center pb-5">
            <img
              src={WEDDING_DATA_PINK.timeline.headerPhoto}
              alt="Timeline"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#ad616d]/80 via-black/20 to-transparent" />
            <motion.h2
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative z-10 font-script-1 text-5xl text-white drop-shadow"
            >
              Timeline
            </motion.h2>
          </div>

          {/* 3 mốc Timeline */}
          <div className="mt-8 space-y-5 relative">
            <div className="absolute left-6 top-6 bottom-6 w-px bg-[#ad616d]/25" />
            {WEDDING_DATA_PINK.timeline.items.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative flex items-start gap-4 pl-1"
              >
                <div className="relative z-10 w-11 h-11 rounded-full bg-white border border-[#ad616d]/30 shadow-xs flex items-center justify-center shrink-0">
                  {renderTimelineIcon(item.icon)}
                </div>
                <div className="flex-1 rounded-xl bg-white p-4 border border-[#ad616d]/15 shadow-xs text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-wedding text-lg font-bold text-[#ad616d]">
                      {item.label}
                    </span>
                    <span className="text-xs font-semibold bg-[#ad616d]/10 text-[#ad616d] px-2.5 py-0.5 rounded-full">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-neutral-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Countdown */}
          <div className="mt-12 text-center">
            <h3 className="font-script-1 text-4xl text-[#ad616d] mb-5">
              Countdown
            </h3>
            <div className="flex items-center justify-center gap-2 font-serif-wedding text-[#ad616d]">
              {[
                { val: timeLeft.days, label: "Ngày" },
                { val: timeLeft.hours, label: "Giờ" },
                { val: timeLeft.minutes, label: "Phút" },
                { val: timeLeft.seconds, label: "Giây" },
              ].map((item, idx) => (
                <React.Fragment key={item.label}>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-xl bg-[#ad616d] text-white flex items-center justify-center text-3xl font-semibold shadow-md">
                      {item.val}
                    </div>
                    <span className="text-[11px] uppercase tracking-wider mt-1.5 text-neutral-600">
                      {item.label}
                    </span>
                  </div>
                  {idx < 3 && (
                    <span className="text-2xl font-bold -mt-5 text-[#ad616d]">
                      :
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 6. OUR MEMORIES (GALLERY) ================= */}
        <section className="py-14 px-4 bg-[#ad616d] text-white">
          <div className="text-center px-3 mb-8">
            <motion.h2
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="font-script-1 text-5xl"
            >
              {WEDDING_DATA_PINK.gallery.title}
            </motion.h2>
            <div className="w-20 h-px bg-white/50 mx-auto my-3" />
            <p className="text-sm leading-relaxed opacity-90 italic">
              {WEDDING_DATA_PINK.gallery.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {WEDDING_DATA_PINK.gallery.photos.map((photo, idx) => (
              <motion.button
                key={photo.thumb}
                type="button"
                variants={idx % 2 === 0 ? fadeInLeft : fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                onClick={() => setLightboxIndex(idx)}
                className="group overflow-hidden rounded-lg shadow-md bg-white/15 aspect-[2/3] focus:outline-none cursor-pointer"
              >
                <img
                  src={photo.thumb}
                  alt={`Memory ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </motion.button>
            ))}
          </div>
        </section>

        {/* ================= 7. HỘP MỪNG CƯỚI ================= */}
        <section className="py-14 px-6 text-center bg-paper-texture">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-script-1 text-5xl text-[#ad616d]">
              Hộp mừng cưới
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Cảm ơn tình cảm của mọi người đã dành cho chúng mình!
            </p>
            <button
              type="button"
              onClick={() => setGiftOpen(true)}
              className="mt-6 inline-flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-[#ad616d] text-white shadow-lg hover:bg-[#8f4a55] transition animate-bounce cursor-pointer"
            >
              <Gift className="w-10 h-10" />
              <span className="text-[11px] mt-1 font-medium">Mở hộp</span>
            </button>
          </motion.div>
        </section>

        {/* ================= 8. SỔ LƯU BÚT ================= */}
        <section className="py-14 px-6 bg-paper-texture border-t border-[#ad616d]/10">
          <div className="text-center mb-6">
            <h2 className="font-script-1 text-5xl text-[#ad616d]">
              Sổ lưu bút
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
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
              className="w-full rounded-lg border border-[#ad616d]/25 bg-white px-4 py-2.5 text-sm focus:border-[#ad616d] focus:outline-none"
            />
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Nhập lời chúc của bạn*"
              maxLength={1000}
              className="w-full rounded-lg border border-[#ad616d]/25 bg-white px-4 py-2.5 text-sm focus:border-[#ad616d] focus:outline-none resize-none"
            />
            <div className="text-center pt-1">
              <button
                type="submit"
                className="bg-[#ad616d] hover:bg-[#8f4a55] text-white text-sm font-medium px-8 py-2.5 rounded-full shadow transition cursor-pointer"
              >
                Gửi lời chúc
              </button>
            </div>
          </form>

          <div className="mt-8 space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {comments.map((c) => (
              <div
                key={c.id}
                className="rounded-xl bg-white p-4 border border-[#ad616d]/15 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-[#ad616d]">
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

        {/* ================= 9. THANK YOU ================= */}
        <footer className="py-16 px-6 bg-[#ad616d] text-white text-center">
          <div className="font-script-1 text-6xl">Thank you!</div>
          <div className="mt-3 font-serif-wedding text-xl tracking-[0.18em] uppercase opacity-95">
            {WEDDING_DATA_PINK.ceremony.name1} &amp;{" "}
            {WEDDING_DATA_PINK.ceremony.name2}
          </div>
        </footer>
      </div>

      {/* FLOATING AUDIO & GIFT */}
      <audio ref={audioRef} src={WEDDING_DATA_PINK.audioUrl} loop />

      {isCardOpened && (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setGiftOpen(true)}
            title="Quà cưới cho CDCR"
            className="w-12 h-12 rounded-full bg-[#ad616d] text-white shadow-lg flex items-center justify-center hover:scale-105 transition cursor-pointer"
          >
            <Gift className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={toggleAudio}
            title={isPlaying ? "Tắt nhạc" : "Bật nhạc"}
            className={`w-12 h-12 rounded-full bg-[#ad616d] text-white shadow-lg flex items-center justify-center hover:scale-105 transition cursor-pointer ${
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
              <h3 className="font-serif-wedding text-2xl font-bold text-[#ad616d]">
                Quà cưới
              </h3>
              <img
                src={WEDDING_DATA_PINK.giftQr}
                alt="QR Mừng cưới"
                className="w-64 h-64 object-contain mx-auto mt-4 rounded-lg border p-2"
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
                  (lightboxIndex - 1 + WEDDING_DATA_PINK.gallery.photos.length) %
                    WEDDING_DATA_PINK.gallery.photos.length
                );
              }}
              className="absolute left-3 text-white/80 hover:text-white p-2 cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <img
              src={WEDDING_DATA_PINK.gallery.photos[lightboxIndex].full}
              alt="Full photo"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[90vw] object-contain rounded-md"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex + 1) % WEDDING_DATA_PINK.gallery.photos.length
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
