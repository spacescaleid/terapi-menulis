"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisons = [
  {
    aspect: "Tujuan utama",
    journaling: "Menuangkan perasaan secara bebas",
    therapy: "Memproses emosi dan melatih pola pikir",
  },
  {
    aspect: "Struktur",
    journaling: "Tidak ada panduan khusus",
    therapy: "Latihan dipandu dengan struktur tertentu",
  },
  {
    aspect: "Hasil yang dibangun",
    journaling: "Lega setelah menulis",
    therapy: "Lega, lebih tenang, dan lebih sadar diri",
  },
  {
    aspect: "Bentuk tulisan",
    journaling: "Bebas",
    therapy: "Diarahkan untuk memperkuat manfaat",
  },
];

export default function DifferenceSection() {
  return (
    <section className="py-20 md:py-32 bg-background-secondary">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="w-8 h-px bg-primary" />
            <span className="text-xs font-mono text-primary tracking-widest uppercase">
              Apa Bedanya
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-6">
            Bukan sekadar journaling atau diary biasa.
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Journaling membantu menuangkan isi hati. Terapi menulis melangkah
            lebih jauh dengan struktur latihan yang lebih terarah, sehingga
            manfaatnya bisa lebih dalam dan berkelanjutan.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-surface border border-border-soft rounded-3xl overflow-hidden"
        >
          <div className="grid grid-cols-3 bg-background-secondary border-b border-border-soft">
            <div className="p-4 md:p-6">
              <span className="text-xs font-mono text-text-secondary tracking-widest uppercase">
                Aspek
              </span>
            </div>
            <div className="p-4 md:p-6 border-l border-border-soft">
              <div className="flex items-center gap-2">
                <X size={16} className="text-text-secondary" />
                <span className="text-xs md:text-sm font-semibold text-text-secondary">
                  Journaling / Diary
                </span>
              </div>
            </div>
            <div className="p-4 md:p-6 border-l border-border-soft bg-primary/5">
              <div className="flex items-center gap-2">
                <Check size={16} className="text-primary" />
                <span className="text-xs md:text-sm font-semibold text-primary">
                  Terapi Menulis
                </span>
              </div>
            </div>
          </div>

          {comparisons.map((row, i) => (
            <div
              key={row.aspect}
              className={`grid grid-cols-3 ${
                i !== comparisons.length - 1 ? "border-b border-border-soft" : ""
              }`}
            >
              <div className="p-4 md:p-6 font-semibold text-sm md:text-base text-text-primary">
                {row.aspect}
              </div>
              <div className="p-4 md:p-6 border-l border-border-soft text-sm md:text-base text-text-secondary">
                {row.journaling}
              </div>
              <div className="p-4 md:p-6 border-l border-border-soft text-sm md:text-base text-text-primary bg-primary/5">
                {row.therapy}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}