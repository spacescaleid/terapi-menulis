"use client";

import { motion } from "framer-motion";

const benefits = [
  {
    number: "01",
    title: "Hati lebih lega",
    desc: "Memberi ruang untuk melepaskan emosi yang selama ini disimpan sendiri.",
  },
  {
    number: "02",
    title: "Pikiran lebih jernih",
    desc: "Membantu menata pikiran yang terlalu padat menjadi lebih tertata dan tenang.",
  },
  {
    number: "03",
    title: "Tubuh terasa lebih rileks",
    desc: "Proses menulis tangan secara konsisten membantu menurunkan ketegangan.",
  },
  {
    number: "04",
    title: "Cara pandang lebih sehat",
    desc: "Membangun kebiasaan refleksi yang membantu mengambil keputusan dengan lebih sadar.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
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
              Manfaat
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-6">
            Hal-hal yang bisa Anda rasakan dari latihan ini.
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Setiap orang memiliki ritme yang berbeda. Berikut beberapa hal yang
            sering dirasakan oleh peserta selama mengikuti latihan terapi
            menulis secara konsisten.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface border border-border-soft rounded-2xl p-8 hover:border-primary/40 transition-colors"
            >
              <span className="font-mono text-sm text-primary mb-4 block">
                {benefit.number}
              </span>
              <h3 className="font-heading text-xl font-bold text-text-primary mb-3">
                {benefit.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}