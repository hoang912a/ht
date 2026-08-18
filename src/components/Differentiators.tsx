import { motion } from "framer-motion";
import { differentiators } from "../data/differentiators";
import { iconMap } from "../lib/iconMap";
import { fadeInUp, stagger, viewport } from "../lib/animations";
import SectionHeading from "./SectionHeading";

export default function Differentiators() {
  return (
    <section id="ve-chung-toi" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Vì sao chọn KTC"
          title="Nền tảng kỹ thuật vững chắc cho mọi công trình"
          description="Chúng tôi kết hợp kiến trúc và kết cấu trong một quy trình liền mạch, đảm bảo an toàn và tối ưu chi phí."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {differentiators.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.article
                key={item.id}
                variants={fadeInUp}
                className="group rounded-2xl border border-line bg-canvas p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  {Icon && <Icon className="h-6 w-6" strokeWidth={2} />}
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
