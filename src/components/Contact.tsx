import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Linkedin, Check } from 'lucide-react';
import ThreeDCard from './ThreeDCard';
import qrImage from '../assets/images/Scan Me.jpg.png';

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2500);
  };

  const contactList = [
    {
      type: 'Primary Email',
      value: 'harshaharma41@gmail.com',
      displayValue: 'harshaharma41@gmail.com',
      icon: <Mail size={16} />,
      isLink: false,
    },
    {
      type: 'Linkdin',
      value: 'https://linkedin.com/in/harshsharma-uiux',
      displayValue: 'Linkdin',
      icon: <Linkedin size={16} />,
      isLink: true,
    },
    {
      type: 'Primary Phone',
      value: '+91 7015864011',
      displayValue: '+91 7015864011',
      icon: <Phone size={16} />,
      isLink: false,
    },
    {
      type: 'Secondary Email',
      value: 'harshsharma2004111@gmail.com',
      displayValue: 'harshsharma2004111@gmail.com',
      icon: <Mail size={16} />,
      isLink: false,
    },
    {
      type: 'Secondary Phone',
      value: '+91 7678280306',
      displayValue: '+91 7678280306',
      icon: <Phone size={16} />,
      isLink: false,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 relative bg-[#030303] overflow-hidden border-t border-neutral-900/40"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="contact-grid">
          <div className="lg:col-span-7 flex flex-col justify-center" id="contact-info-col">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="mb-3"
              id="contact-subheading"
            >
              <span className="text-cyan-400 font-display text-sm font-bold uppercase tracking-[0.25em]">
                Contact
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-4"
              id="contact-heading"
            >
              Let's create something
              <br />
              useful together.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-neutral-400 font-sans text-base sm:text-lg font-normal leading-relaxed max-w-lg mb-8"
              id="contact-subtext"
            >
              Available for UI/UX Jobs, freelance projects and junior design opportunities.
            </motion.p>

            <div className="flex flex-wrap gap-3" id="contact-pills-container">
              {contactList.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.4, delay: 0.1 * idx }}
                >
                  <button
                    id={`contact-pill-${idx}`}
                    onClick={() => {
                      if (item.isLink) {
                        window.open(item.value, '_blank', 'noopener,noreferrer');
                      } else {
                        copyToClipboard(item.value, item.type);
                      }
                    }}
                    className="inline-flex items-center space-x-2.5 px-5 py-3 rounded-xl bg-neutral-950/80 border border-neutral-800 text-xs font-display font-medium text-neutral-300 hover:text-white hover:border-cyan-500/50 hover:bg-neutral-900 transition-all duration-300 group cursor-pointer"
                  >
                    <span className="text-neutral-500 group-hover:text-cyan-400 transition-colors duration-300">
                      {item.icon}
                    </span>
                    <span>{item.displayValue}</span>
                    <span className="text-[10px] text-neutral-600 font-mono group-hover:text-neutral-400 transition-colors duration-300 ml-1">
                      {copied === item.type ? (
                        <Check size={12} className="text-cyan-400 inline" />
                      ) : (
                        item.type
                      )}
                    </span>
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end" id="contact-qr-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="max-w-[260px] w-full"
              id="contact-qr-wrapper"
            >
              <ThreeDCard className="bg-neutral-950/60 border border-neutral-800 rounded-2xl p-6 shadow-[0_15px_35px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center relative overflow-hidden group">
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-500/20" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-500/20" />

                <div className="bg-white p-3 rounded-xl shadow-inner relative z-10 transition-transform duration-500 group-hover:scale-[1.03]">
                  <img
                    id="contact-qr-image"
                    src={qrImage}
                    alt="Contact QR Code"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-w-[180px] object-contain rounded-md"
                  />
                </div>

                <p className="text-[10px] text-cyan-400 font-mono uppercase tracking-[0.2em] mt-4 relative z-10 text-center">
                  Scan for digital VCard
                </p>
              </ThreeDCard>
            </motion.div>
          </div>
        </div>

        <div className="mt-20 border-t border-neutral-900/60 pt-8 text-center" id="footer-section">
          <p className="text-xs font-sans text-neutral-500 tracking-wide">
            © 2026 Harsh Sharma. Designed and developed with focus on simplicity.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            id="toast-notification"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-neutral-950 border border-cyan-500/50 text-white px-6 py-3 rounded-full text-xs font-display font-medium tracking-wider shadow-[0_10px_30px_rgba(34,211,238,0.2)] flex items-center space-x-2"
          >
            <Check size={14} className="text-cyan-400" />
            <span>Copied {copied} to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
