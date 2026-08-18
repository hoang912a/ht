import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Ruler, Calendar } from "lucide-react";
import { projects, projectCategories } from "../data/projects";
import type { ProjectCategory } from "../types";
import SectionHeading from "./SectionHeading";

type Filter = "Tất cả" | ProjectCategory;

const filters: Filter[] = ["Tất cả", ...projectCategories];

export default function ProjectShowcase() {
  const [active, setActive] = useState<Filter>("Tất cả");

  const visible =
    active === "Tất cả" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="du-an" className="section-pad bg-surface">
      <div className="container-px">
        <SectionHeading
          eyebrow="Dự án"
          title="Công trình & bản vẽ đã thực hiện"
          description="Một số dự án tiêu biểu thuộc nhiều loại hình, từ nhà phố đến chung cư và nhà xưởng."
        />

        {/* Bộ lọc */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 active:scale-95 ${
                active === filter
                  ? "bg-primary text-white shadow-lg"
                  : "border border-line bg-canvas text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className="group overflow-hidden rounded-2xl border border-line bg-canvas shadow-card transition-shadow duration-300 hover:shadow-card-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary-100 via-surface to-accent/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-canvas/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-faint">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Ruler className="h-3.5 w-3.5" />
                      {project.area}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
