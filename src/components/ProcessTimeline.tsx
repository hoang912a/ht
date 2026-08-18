import { motion } from "framer-motion";
import { processSteps } from "../data/process";
import { iconMap } from "../lib/iconMap";
import { fadeInUp, stagger, viewport } from "../lib/animations";
import SectionHeading from "./SectionHeading";

export default function ProcessTimeline() {
  return (
    <section id="quy-trinh" className="section-pad bg-surface">
      <div className="container-px">
        <SectionHeading
          eyebrow="Quy trình làm việc"
          title="5 bước chặt chẽ từ ý tưởng đến nghiệm thu"
          description="Một quy trình minh bạch giúp bạn nắm rõ từng giai đoạn và kiểm soát tiến độ dự án."
        />

        <div className="relative mt-16">
          {/* Đường nối ngang trên desktop */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-7 hidden h-px bg-line-strong lg:block"
          />

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-4"
          >
            {processSteps.map((step, index) => {
              const Icon = iconMap[step.icon];
              return (
                <motion.li
                  key={step.id}
                  variants={fadeInUp}
                  className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >
                  {/* Đường nối dọc trên mobile */}
                  {index < processSteps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-10 left-7 top-16 w-px bg-line-strong lg:hidden"
                    />
                  )}

                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-canvas text-primary shadow-card">
                    {Icon && <Icon className="h-6 w-6" strokeWidth={2} />}
                  </span>

                  <div className="pt-0.5 lg:pt-6">
                    <span className="text-xs font-bold uppercase tracking-wide text-primary">
                      {step.step}
                    </span>
                    <h3 className="mt-1 text-base font-semibold tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
