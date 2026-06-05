"use client";

import { motion } from "framer-motion";
import { Clock, Users, ArrowRight } from "lucide-react";

const WA_NUMBER = "6285383555255";

const programs = [
  {
    label: "01",
    title: "Kelas Graphology",
    desc: "Pengenalan dan praktik membaca karakter melalui tulisan tangan. Cocok untuk yang ingin memahami diri sendiri dan orang sekitar lebih dalam.",
    duration: "6–8 jam · 5x pertemuan",
    format: "Offline atau Online",
    forWho: "Pemula yang ingin memahami diri dan karakter melalui tulisan",
    price: "[TODO: harga program]",
    waMessage:
      "Halo, saya tertarik dengan Kelas Graphology. Mohon informasi lebih lanjut.",
  },
  {
    label: "02",
    title: "Kelas Terapi Menulis 30 Hari",
    desc: "Program pendampingan harian selama 30 hari untuk membangun kebiasaan menulis yang terstruktur dan reflektif.",
    duration: "30 hari · Latihan harian",
    format: "Online via WhatsApp & YouTube",
    forWho: "Siapa saja yang ingin membangun kebiasaan refleksi berkelanjutan",
    price: "[TODO: harga program]",
    waMessage:
      "Halo, saya tertarik dengan Kelas Terapi Menulis 30 Hari. Mohon informasi lebih lanjut.",
  },
];

export default function ProgramsSection() {
  return (
    <section id="program" className="py-20 md:py-32 bg-background-secondary">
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
              Pilihan Kelas
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-6">
            Program yang bisa Anda pilih sesuai kebutuhan.
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Tersedia kelas non-sertifikasi dan sertifikasi. Jika belum yakin
            mana yang cocok, Anda bisa berkonsultasi terlebih dahulu melalui
            WhatsApp.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface border border-border-soft rounded-3xl p-8 flex flex-col"
            >
              <span className="font-mono text-sm text-primary mb-4">
                {program.label}
              </span>
              <h3 className="font-heading text-2xl font-bold text-text-primary mb-4">
                {program.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {program.desc}
              </p>

              <div className="space-y-3 mb-6 pb-6 border-b border-border-soft">
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-wide">
                      Durasi
                    </p>
                    <p className="text-sm text-text-primary">{program.duration}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users size={18} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-wide">
                      Format
                    </p>
                    <p className="text-sm text-text-primary">{program.format}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6 flex-1">
                <p className="text-xs text-text-secondary uppercase tracking-wide mb-2">
                  Cocok untuk
                </p>
                <p className="text-sm text-text-primary leading-relaxed">
                  {program.forWho}
                </p>
              </div>

              <div className="mb-6">
                <p className="text-xs text-text-secondary uppercase tracking-wide mb-1">
                  Investasi
                </p>
                <p className="font-heading text-lg font-bold text-text-primary">
                  Mulai dari {program.price}
                </p>
              </div>

              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(program.waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors text-sm"
              >
                <span>Tanya Program Ini</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="bg-surface border border-border-soft rounded-2xl p-6 md:p-8 text-center"
        >
          <p className="text-text-secondary mb-2">
            Tersedia juga program probono dan kelas sukarela.
          </p>
          <p className="text-sm text-text-secondary">
            Hubungi kami untuk informasi lebih lengkap.
          </p>
        </motion.div>
      </div>
    </section>
  );
}