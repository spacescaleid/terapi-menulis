"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Apa itu terapi menulis?",
    a: "Terapi menulis adalah pendekatan yang menggunakan latihan menulis tangan secara terstruktur untuk membantu memproses emosi, menjernihkan pikiran, dan membangun kebiasaan refleksi yang lebih sehat.",
  },
  {
    q: "Apa bedanya dengan journaling atau diary biasa?",
    a: "Journaling umumnya berupa menulis bebas untuk menuangkan perasaan. Terapi menulis memiliki struktur dan arahan tertentu, sehingga manfaatnya lebih terarah — tidak hanya sekadar lega, tetapi juga melatih pola pikir dan kebiasaan.",
  },
  {
    q: "Apakah harus punya tulisan tangan yang bagus?",
    a: "Tidak. Latihan ini tidak menilai keindahan tulisan. Yang penting adalah proses menulisnya, bukan hasil estetiknya.",
  },
  {
    q: "Apakah kelas ini bisa diikuti secara online?",
    a: "Bisa. Kelas Terapi Menulis 30 Hari sepenuhnya online via WhatsApp dan YouTube. Kelas Graphology juga tersedia dalam format online maupun offline di Palembang.",
  },
  {
    q: "Siapa yang cocok mengikuti kelas ini?",
    a: "Kelas ini cocok untuk guru, orang tua, profesional, atau siapa saja yang ingin memiliki cara lebih sehat untuk memproses emosi dan melatih kebiasaan reflektif. Rentang usia peserta umumnya 24–65 tahun.",
  },
  {
    q: "Berapa lama program berjalan?",
    a: "Kelas Graphology berlangsung 6–8 jam dalam 5x pertemuan. Kelas Terapi Menulis 30 Hari berjalan selama satu bulan dengan latihan harian dan pendampingan.",
  },
  {
    q: "Apakah tersedia program sertifikasi?",
    a: "Ya, kami menyediakan kelas non-sertifikasi dan sertifikasi. Silakan hubungi kami melalui WhatsApp untuk informasi detail mengenai program sertifikasi.",
  },
  {
    q: "Bagaimana cara mendaftar?",
    a: "Cara paling mudah adalah menghubungi kami melalui WhatsApp. Kami akan membantu memilih program yang paling sesuai dengan kebutuhan Anda.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-32 bg-background">
      <div className="max-w-4xl mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="w-8 h-px bg-primary" />
            <span className="text-xs font-mono text-primary tracking-widest uppercase">
              FAQ
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-6">
            Pertanyaan yang sering ditanyakan.
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Jika ada pertanyaan lain yang belum terjawab, jangan ragu untuk
            menghubungi kami langsung lewat WhatsApp.
          </p>
        </motion.div>

        <div className="divide-y divide-border-soft border-y border-border-soft">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-semibold text-base md:text-lg text-text-primary group-hover:text-primary transition-colors">
                    {faq.q}
                  </span>
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-background-secondary flex items-center justify-center mt-0.5">
                    {isOpen ? (
                      <Minus size={16} className="text-primary" />
                    ) : (
                      <Plus size={16} className="text-text-primary" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-14 text-text-secondary leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}