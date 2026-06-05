import { Mail, MapPin, Phone, Instagram, Youtube } from "lucide-react";
import Image from "next/image";

const WA_NUMBER = "6285383555255";
const EMAIL = "writingtherapyindonesia@gmail.com";

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

const socials = [
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/afifterapimenulis",
  },
  {
    icon: Youtube,
    label: "YouTube",
    href: "https://youtube.com/@afifterapimenulis",
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    href: "https://facebook.com/afifterapimenulis",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16 py-16">
        <div className="grid md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-5">
            <a href="#" className="flex items-center gap-2 mb-4">
              <Image
                src="/images/logo.png"
                alt="Terapi Menulis Indonesia"
                width={40}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <span className="font-heading font-bold text-xl text-text-primary">
                Terapi Menulis
              </span>
            </a>
            <p className="text-text-secondary leading-relaxed mb-6 max-w-md">
              Menulis untuk memulihkan diri. Kelas terapi menulis online dan
              offline untuk membantu Anda memproses emosi, menjernihkan
              pikiran, dan membangun kebiasaan yang lebih baik.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-background-secondary border border-border-soft flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-colors"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-heading font-semibold text-text-primary mb-4">
              Navigasi
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#tentang"
                  className="text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  Tentang
                </a>
              </li>
              <li>
                <a
                  href="#program"
                  className="text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  Program
                </a>
              </li>
              <li>
                <a
                  href="#pendiri"
                  className="text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  Pendiri
                </a>
              </li>
              <li>
                <a
                  href="#testimoni"
                  className="text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  Testimoni
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-heading font-semibold text-text-primary mb-4">
              Kontak
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-sm text-text-secondary">
                  Palembang, Indonesia
                  <br />
                  (Melayani online ke seluruh Indonesia)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-primary mt-1 flex-shrink-0" />
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  +62 853-8355-5255
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-primary mt-1 flex-shrink-0" />
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-sm text-text-secondary hover:text-primary transition-colors break-all"
                >
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border-soft flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-secondary">
            © {year} Terapi Menulis Indonesia. Hak cipta dilindungi.
          </p>
          <p className="text-xs text-text-secondary">
            Dirancang & dibangun oleh{" "}
            <span className="text-primary font-semibold">Spacescale.id</span>
          </p>
        </div>
      </div>
    </footer>
  );
}