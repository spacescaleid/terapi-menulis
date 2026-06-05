"use client";

import { motion } from "framer-motion";
import { Heart, Brain, Sparkles } from "lucide-react";

const points = [
  {
    icon: Heart,
    title: "Memproses Emosi",
    desc: "Menulis menjadi ruang aman untuk menuangkan apa yang sulit diucapkan.",
  },
  {
    icon: Brain,
    title: "Menjernihkan Pikiran",
    desc: "Latihan terarah membantu menata isi kepala yang terasa terlalu penuh.",
  },
  {
    icon: Sparkles,
    title: "Melatih Kebiasaan",
    desc: "Proses menulis yang konsisten melatih ketenangan dan kesadaran diri.",
  },
];

export default function AboutTherapySection() {
  return (
    <section id="tentang" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-px bg-primary" />
                <span className="text-xs font-mono text-primary tracking-widest uppercase">
                  Apa Itu Terapi Menulis
                </span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-6">
                Bukan sekadar menulis bebas, tetapi latihan yang diarahkan.
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Terapi menulis adalah pendekatan yang menggabungkan proses
                menulis tangan dengan latihan terstruktur — agar Anda tidak
                hanya melepaskan apa yang dirasakan, tetapi juga melatih cara
                berpikir dan kebiasaan yang lebih sehat.
              </p>
            </motion.div>
          </div>

          <div className="md:col-span-7 md:pl-8 md:border-l md:border-border-soft">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="prose prose-lg max-w-none text-text-secondary leading-relaxed mb-10"
            >
              <p>
                Banyak orang merasa pikirannya terlalu penuh, emosinya terlalu
                berat, namun sulit menemukan ruang untuk berhenti sejenak.
                Terapi menulis menawarkan ruang itu — sederhana, pribadi, dan
                bisa dilakukan kapan saja.
              </p>
              <p>
                Berbeda dengan menulis diary biasa, latihan dalam terapi
                menulis dirancang dengan struktur tertentu. Ada kalimat yang
                dipandu, ada pola yang diulang, ada bentuk tulisan yang
                membantu otak dan hati bekerja bersama dengan lebih tenang.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-6">
              {points.map((point, i) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="bg-surface border border-border-soft rounded-2xl p-6"
                >
                  <point.icon className="text-primary mb-4" size={24} />
                  <h3 className="font-heading font-semibold text-text-primary mb-2">
                    {point.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {point.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <p className="text-xs text-text-secondary mt-8 italic">
              Catatan: Terapi menulis adalah pendamping yang bermanfaat untuk
              refleksi diri, namun bukan pengganti penanganan medis atau
              psikologis profesional untuk kondisi klinis tertentu.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}