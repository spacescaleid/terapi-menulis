"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlayCircle, Quote, X } from "lucide-react";

const testimonials = [
  {
    id: "v5Z9qCSa-M8",
    role: "Peserta Kelas Terapi Menulis",
  },
  {
    id: "ntkWscBLNDI",
    role: "Peserta Kelas Terapi Menulis",
  },
  {
    id: "_nmIoqc0YzA",
    role: "Peserta Kelas Terapi Menulis",
  },
  {
    id: "Got2pcYGYB0",
    role: "Peserta Kelas Terapi Menulis",
  },
  {
    id: "uK3XnAYvX5w",
    role: "Peserta Kelas Terapi Menulis",
  },
];

export default function TestimonialsSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section id="testimoni" className="py-20 md:py-32 bg-background-secondary">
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
              Testimoni
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-6">
            Cerita dari mereka yang telah berlatih bersama kami.
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Dengarkan langsung pengalaman peserta dalam mengikuti latihan
            terapi menulis dan bagaimana hal itu berdampak pada keseharian
            mereka.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-surface border border-border-soft rounded-3xl p-8 md:p-12 mb-12"
        >
          <Quote className="text-primary mb-6" size={32} />
          <p className="font-heading text-xl md:text-2xl text-text-primary leading-relaxed italic mb-6">
            &ldquo;Saya sangat amat bersyukur sekali dapat mengenal terapi menulis dengan
             bimbingan dari coach afif setiap tahapnya membawa saya menjadi pribadi yang 
             lebih baik dan penuh solusi setiap harinya, terimakasih banyak coach atas 
             ilmu dan bimbingannya semoga makin banyak lagi yang berjodoh mengenal
             terapi menulis ini.&rdquo;
          </p>
          <p className="text-sm text-text-secondary">
            — Peserta Kelas Terapi Menulis Indonesia
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.button
              key={testimonial.id}
              onClick={() => setActiveVideo(testimonial.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-surface border border-border-soft rounded-2xl overflow-hidden group cursor-pointer hover:border-primary/40 transition-colors text-left"
              aria-label={`Putar testimoni ${i + 1}`}
            >
              <div
                className="relative bg-background-secondary flex items-center justify-center border-b border-border-soft overflow-hidden"
                style={{ aspectRatio: "9/16" }}
              >
                <img
                  src={`https://img.youtube.com/vi/${testimonial.id}/hqdefault.jpg`}
                  alt={`Testimoni ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <PlayCircle
                    className="text-white group-hover:scale-110 transition-transform drop-shadow-lg"
                    size={56}
                    strokeWidth={1.5}
                  />
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-text-secondary">
                  {testimonial.role}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Tutup video"
            >
              <X size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl overflow-hidden bg-black shadow-2xl"
              style={{ aspectRatio: "9/16" }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                title="Testimoni"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}