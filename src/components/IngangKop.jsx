import { motion } from "framer-motion";

/** [community] Gedeelde paginakop (bovenregel, H1, intro), uitgelijnd op het logo. */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: "easeOut" },
  }),
};

export { fadeUp };

export default function IngangKop({ label, titel, intro, children, as: Kop = "h1" }) {
  const MotionKop = Kop === "h1" ? motion.h1 : motion.h2;
  return (
    <section className="section-shell pb-8 pt-12 md:pt-16">
      <div className="max-w-3xl">
        {label && (
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="pagina-label">
            {label}
          </motion.p>
        )}
        <MotionKop variants={fadeUp} initial="hidden" animate="visible" custom={1} className="pagina-titel">
          {titel}
        </MotionKop>
        {intro && (
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="pagina-intro">
            {intro}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
