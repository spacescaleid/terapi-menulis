"use client";

import { motion } from "framer-motion";
import {
  Compass,
  MonitorSmartphone,
  HandHeart,
  Sprout,
  Layers,
  PenLine,
} from "lucide-react";

const reasons = [
  {
    icon: Compass,
    title: "Pendekatan yang Terarah",
    desc: "Tidak hanya menulis bebas. Ada panduan dan struktur yang membuat latihan lebih bermakna.",
  },
  {
    icon: MonitorSmartphone,
    title: "Bisa Online & Offline",
    desc: "Fleksibel diikuti dari mana saja melalui WhatsApp dan YouTube, atau hadir langsung di Palembang.",
  },
  {
    icon: HandHeart,
    title: "Ada Pendampingan",
    desc: "Anda tidak belajar sendiri. Ada arahan yang membantu memahami setiap latihan.",
  },
  {
    icon: Sprout,
    title: "Cocok untuk Pemula",
    desc: "Tidak butuh tulisan yang bagus atau pengalaman menulis sebelumnya untuk memulai.",
  },
  {
    icon: Layers,
    title: "Materi Bertahap",
    desc: "Dirancang bertahap agar mudah diikuti dan tidak terasa membebani.",
  },
  {
    icon: PenLine,
    title: "Fokus pada Praktik",
    desc: "Lebih banyak praktik daripada teori, sehingga manfaatnya bisa langsung dirasakan.",
  },
];

export default function WhyChooseSection() {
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
              Kenapa Kami
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-6">
            Mengapa memilih Terapi Menulis Indonesia.
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Sejak 2019, kami telah mendampingi banyak peserta dari berbagai
            latar belakang. Berikut beberapa hal yang membuat pendekatan kami
            berbeda.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-surface border border-border-soft rounded-2xl p-6 hover:border-primary/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                <reason.icon className="text-primary" size={22} />
              </div>
              <h3 className="font-heading font-bold text-lg text-text-primary mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}