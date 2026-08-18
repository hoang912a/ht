import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import { trustedBy } from "../data/trustedBy";
import { fadeInUp, viewport } from "../lib/animations";

export default function TrustedBy() {
  return (
    <section className="border-y border-line bg-surface/60 py-12">
      <div className="container-px">
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-center text-sm font-medium text-muted"
        >
          Được tin cậy bởi các chủ đầu tư
        </motion.p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {trustedBy.map((logo) => (
            <div
              key={logo.id}
              className="flex items-center gap-2 text-faint transition-colors duration-300 hover:text-ink"
            >
              <Building2 className="h-5 w-5" strokeWidth={1.8} />
              <span className="text-base font-semibold tracking-tight">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
