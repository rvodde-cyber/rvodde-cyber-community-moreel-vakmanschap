import { motion } from "framer-motion";

/** [community] Gedeelde kop voor de ingangen Verhalen-familie (Artikelen & uitgaven, Links naar het veld). */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: "easeOut" },
  }),
};

export { fadeUp };

export default function IngangKop({ label, titel, intro, children }) {
  return (
    <section style={{ padding: "3rem 1.5rem 2rem", maxWidth: "760px", margin: "0 auto" }}>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        style={{
          fontSize: "0.75rem",
          fontFamily: "Instrument Sans, sans-serif",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#534ab7",
          marginBottom: "0.75rem",
        }}
      >
        {label}
      </motion.p>
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={1}
        style={{
          fontFamily: "Fraunces, serif",
          fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
          fontWeight: 600,
          marginBottom: "1rem",
          color: "var(--tekst-primair, #1a2744)",
        }}
      >
        {titel}
      </motion.h1>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={2}
        style={{
          fontFamily: "Instrument Sans, sans-serif",
          fontSize: "1.05rem",
          lineHeight: 1.75,
          color: "var(--tekst-secundair, #5f5e5a)",
          marginBottom: "1rem",
        }}
      >
        {intro}
      </motion.p>
      {children}
    </section>
  );
}
