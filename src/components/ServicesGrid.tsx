import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { services } from "../data/services";
import { iconMap } from "../lib/iconMap";
import { fadeInUp, stagger, viewport } from "../lib/animations";
import SectionHeading from "./SectionHeading";

export default function ServicesGrid() {
  return (
    <section id="dich-vu" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Dịch vụ"
          title="Giải pháp thiết kế trọn gói cho công trình"
          description="Từ ý tưởng kiến trúc đến bản vẽ thi công và giám sát, chúng tôi đồng hành ở mọi giai đoạn."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.article
                key={service.id}
                variants={fadeInUp}
                className="group flex flex-col rounded-2xl border border-line bg-canvas p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  {Icon && <Icon className="h-6 w-6" strokeWidth={2} />}
                </span>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-50 text-primary">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
