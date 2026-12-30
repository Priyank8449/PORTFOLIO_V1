
import { useEffect, useRef } from "react";

import {
  X,
  ArrowUpRight,
  Award,
} from "lucide-react";

import { motion } from "framer-motion";

function CertificateModal({ achievement, onClose }) {

  const dialogRef = useRef(null);

  useEffect(() => {

    const previousFocus = document.activeElement;

    dialogRef.current?.showModal();

    return () => {
      previousFocus?.focus();
    };

  }, []);

  return (

    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      aria-labelledby="certificate-title"
      className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-4xl overflow-y-auto rounded-2xl bg-cream p-0 text-dark backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      data-lenis-prevent
    >

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="p-6 md:p-10"
      >

        {/* Header */}

        <div className="flex items-center justify-between gap-5">

          <p className="text-xs tracking-[3px] text-dark/50">
            {achievement.category.toUpperCase()}
          </p>

          <button
            onClick={onClose}
            aria-label="Close certificate"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-dark/20 transition hover:bg-dark hover:text-cream"
          >
            <X size={22} />
          </button>

        </div>

        {/* Certificate */}

        {achievement.image ? (

          <img
            src={achievement.image}
            alt={`${achievement.title} certificate`}
            className="mt-6 max-h-[55vh] w-full rounded-lg object-contain"
          />

        ) : (

          <div className="mt-6 flex h-48 items-center justify-center rounded-xl bg-dark text-sand">

            <Award size={75} strokeWidth={1} />

          </div>

        )}

        {/* Information */}

        <h2
          id="certificate-title"
          className="mt-8 font-heading text-5xl md:text-6xl"
        >
          {achievement.title}
        </h2>

        <p className="mt-4 text-sm text-dark/50">
          {[achievement.issuer, achievement.year]
            .filter(Boolean)
            .join(" • ")}
        </p>

        <p className="mt-5 leading-relaxed text-dark/70">
          {achievement.description}
        </p>

        {/* Verification */}

        {achievement.verificationUrl && (

          <a
            href={achievement.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-dark px-7 py-4 text-sm text-cream"
          >

            Verify Credential

            <ArrowUpRight size={18} />

          </a>

        )}

      </motion.div>

    </dialog>

  );
}

export default CertificateModal;
