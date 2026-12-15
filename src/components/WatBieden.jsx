import { motion } from "framer-motion";
import { Compass, Sprout, Upload, Users } from "lucide-react";
import { useTaal } from "../context/TaalContext";

const iconMap = { Upload, Users, Sprout, Compass };

export default function WatBieden() {
  const { t } = useTaal();

  return (
    <section id="aanbod" className="bg-achtergrond pb-20 pt-12 md:pb-28 md:pt-16">
      <motion.div
        className="section-shell"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="mb-12 max-w-3xl">
          <h1 className="pagina-titel">{t.bieden.titel}</h1>
        </div>

        <div className="grid max-w-5xl gap-6 md:grid-cols-2">
          {t.bieden.items.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <article
                key={item.titel}
                className="rounded-[2rem] border border-rand bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-warm"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#eeedfe] text-[#534ab7]">
                  <Icon aria-hidden="true" size={28} strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-3xl font-semibold text-primair">{item.titel}</h3>
                <p className="mt-4 leading-7 text-secundair">{item.tekst}</p>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex text-sm font-semibold transition hover:opacity-80"
                    style={{ color: "#534ab7" }}
                  >
                    {item.linkLabel || "Open →"}
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
