"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const credentials = [
  "Founder Terapi Menulis Indonesia",
  "Graphologist Bersertifikat",
  "C.HA · C.JTP · C.WTP",
  "Ketua LKPK Afif Writing Therapy Academy",
];

export default function FounderSection() {
  return (
    <section id="pendiri" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Foto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 order-1"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-background-secondary border border-border-soft">
              <Image
                src="/images/foto-tim.jpg"
                alt="M. Afif — Founder Terapi Menulis Indonesia"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </motion.div>

          {/* Konten */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 order-2"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="w-8 h-px bg-primary" />
              <span className="text-xs font-mono text-primary tracking-widest uppercase">
                Tentang Pendiri
              </span>
            </div>

            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-3">
              M. Afif
            </h2>
            <p className="text-primary font-medium mb-8">
              Founder Terapi Menulis Indonesia · Graphologist
            </p>

            <div className="space-y-4 text-text-secondary leading-relaxed mb-8">
              <p>
                Sejak 2019, M. Afif mendedikasikan dirinya untuk mengembangkan
                metode terapi menulis yang membantu peserta dari berbagai latar
                belakang — guru, orang tua, profesional, dan siapa saja yang
                ingin memiliki cara lebih sehat untuk memproses emosi dan
                melatih diri.
              </p>
              <p>
                Berbekal pengalaman sebagai graphologist bersertifikat, ia
                menggabungkan ilmu membaca karakter melalui tulisan tangan
                dengan pendekatan reflektif untuk membantu peserta memahami
                diri sendiri lebih dalam.
              </p>
            </div>

            <div className="border-t border-border-soft pt-6">
              <p className="text-xs font-mono text-text-secondary tracking-widest uppercase mb-4">
                Kredensial
              </p>
              <ul className="space-y-2">
                {credentials.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-text-primary flex items-start gap-2"
                  >
                    <span className="text-primary mt-1.5">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}