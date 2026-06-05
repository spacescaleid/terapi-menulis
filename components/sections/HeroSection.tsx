"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const WA_NUMBER = "6285383555255";
const WA_MESSAGE = encodeURIComponent(
  "Halo, saya ingin bertanya tentang kelas Terapi Menulis Indonesia."
);
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-background flex flex-col justify-center pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#2F6F5E10_0%,_transparent_60%)]" />

      <div className="relative max-w-6xl mx-auto px-4 md:px-8 lg:px-16 py-20 md:py-32">
        <div className="max-w-3xl">
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2 mb-8"
          >
            <span className="w-8 h-px bg-primary" />
            <span className="text-xs font-mono text-primary tracking-widest uppercase">
              Sejak 2019 · Palembang · Nasional
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6"
          >
            Menulis untuk{" "}
            <span className="text-primary">Memulihkan</span>
            <br />
            Diri Anda
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl"
          >
            Terapi menulis adalah pendekatan terstruktur yang membantu Anda
            melepaskan emosi yang menumpuk, menjernihkan pikiran, dan melatih
            kebiasaan yang lebih baik — melalui latihan menulis tangan yang
            diarahkan dengan penuh perhatian.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            {[
              "Cocok untuk guru & orang tua",
              "Online via WhatsApp & YouTube",
              "Offline tersedia di Palembang",
            ].map((item) => (
              <span
                key={item}
                className="text-sm text-text-secondary bg-background-secondary border border-border-soft px-3 py-1.5 rounded-full"
              >
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full hover:bg-primary-dark transition-colors text-base"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Konsultasi via WhatsApp
            </a>
            <a
              href="#program"
              className="inline-flex items-center justify-center gap-2 border border-border-soft text-text-primary font-semibold px-8 py-4 rounded-full hover:border-primary hover:text-primary transition-colors text-base"
            >
              Lihat Pilihan Kelas
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-text-secondary">Gulir ke bawah</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={16} className="text-text-secondary" />
        </motion.div>
      </motion.div>
    </section>
  );
}