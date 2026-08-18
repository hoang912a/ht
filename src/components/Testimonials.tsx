import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "../data/testimonials";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const goTo = (i: number) => setIndex((i + count) % count);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const current = testimonials[index];

  return (
    <section id="khach-hang" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Khách hàng"
          title="Đánh giá từ chủ đầu tư"
          description="Sự tin tưởng của khách hàng là thước đo chất lượng cho từng bản vẽ và công trình."
        />

        <div
          className="mx-auto mt-14 max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-3xl border border-line bg-canvas p-8 shadow-card sm:p-12">
            <Quote className="h-10 w-10 text-primary/20" />

            <AnimatePresence mode="wait">
              <motion.figure
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
              >
                <blockquote className="mt-4 text-lg leading-relaxed text-ink sm:text-xl">
                  “{current.content}”
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-4">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${current.color} text-sm font-semibold text-white`}
                  >
                    {current.initials}
                  </span>
                  <div>
                    <div className="flex gap-0.5 text-accent">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <div className="mt-1 font-semibold text-ink">
                      {current.name}
                    </div>
                    <div className="text-sm text-muted">{current.role}</div>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Điều khiển carousel */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={prev}
              aria-label="Đánh giá trước"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink shadow-card transition-all duration-300 hover:bg-surface active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Xem đánh giá ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-primary" : "w-2 bg-line-strong"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Đánh giá kế tiếp"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink shadow-card transition-all duration-300 hover:bg-surface active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
