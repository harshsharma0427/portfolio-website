import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Info } from 'lucide-react';

interface FigmaModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  projectId: string;
  defaultFigmaUrl?: string;
}

function getDirectFigmaUrl(embedUrl: string): string {
  try {
    const parsed = new URL(embedUrl);
    const originalUrl = parsed.searchParams.get('url');
    if (originalUrl) return originalUrl;
    if (parsed.hostname === 'embed.figma.com') {
      parsed.hostname = 'www.figma.com';
      parsed.searchParams.delete('embed-host');
      return parsed.toString();
    }
  } catch {
    // Fallback to raw URL
  }
  return embedUrl;
}

export default function FigmaModal({
  isOpen,
  onClose,
  projectName,
  defaultFigmaUrl = '',
}: FigmaModalProps) {
  if (!isOpen) return null;

  const directUrl = getDirectFigmaUrl(defaultFigmaUrl);

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative bg-neutral-950 border border-neutral-800/80 rounded-3xl w-full max-w-5xl h-[80vh] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.15)] z-10"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-900 bg-neutral-950/60 backdrop-blur-md">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <h3 className="text-lg sm:text-xl font-display font-extrabold text-white">
                  {projectName} Design Prototype
                </h3>
              </div>
              <p className="text-xs text-neutral-400 font-sans mt-0.5">
                Interactive Figma Showcase
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-neutral-900 border border-neutral-800/80 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all duration-300 cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 bg-[#040404] flex flex-col min-h-0">
            <div className="flex-1 bg-black border border-neutral-900 rounded-2xl overflow-hidden relative group/frame min-h-0">
              <iframe
                title={`${projectName} Figma Embed`}
                src={defaultFigmaUrl}
                allowFullScreen
                className="w-full h-full border-0 bg-neutral-950"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-900">
              <div className="flex items-center gap-2 text-xs text-neutral-400 font-sans">
                <Info size={14} className="text-cyan-400" />
                <span>Live Interactive Prototype. You can pan, zoom, and select layers directly.</span>
              </div>

              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-all"
                title="Open in Figma"
              >
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
