import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeInUp, stagger } from "../lib/animations";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:pb-24">
      {/* Hai khối blur tròn mờ ở góc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-10 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl"
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="container-px relative text-center"
      >
        <motion.span
          variants={fadeInUp}
          className="inline-block rounded-full border border-line bg-canvas/70 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur"
        >
          Kiến trúc · Kết cấu · Tư vấn kỹ thuật
        </motion.span>

        <motion.h1
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tighter text-ink sm:text-6xl lg:text-7xl"
        >
          Từ bản vẽ đến công trình vững chắc
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          Chúng tôi thiết kế kiến trúc và tính toán kết cấu (bê tông, khung thép,
          móng) theo tiêu chuẩn TCVN — minh bạch dự toán và đồng hành đến khi
          nghiệm thu.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a href="#lien-he" className="btn-primary w-full sm:w-auto">
            Nhận báo giá thiết kế
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#du-an" className="btn-secondary w-full sm:w-auto">
            Xem dự án đã thực hiện
          </a>
        </motion.div>

        {/* Mockup bản vẽ mặt bằng */}
        <motion.div
          variants={fadeInUp}
          className="mx-auto mt-16 max-w-3xl"
        >
          <div className="overflow-hidden rounded-3xl border border-line bg-canvas shadow-card">
            <div className="flex items-center gap-2 border-b border-line bg-surface/70 px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              <span className="ml-3 text-xs font-medium text-muted">
                Hồ sơ thiết kế — Mặt bằng tầng 1
              </span>
            </div>
            <FloorPlan />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function FloorPlan() {
  return (
    <svg
      viewBox="0 0 560 360"
      className="block h-auto w-full bg-[repeating-linear-gradient(0deg,transparent,transparent_19px,#F5F5F7_20px),repeating-linear-gradient(90deg,transparent,transparent_19px,#F5F5F7_20px)]"
      role="img"
      aria-label="Minh họa bản vẽ mặt bằng công trình"
    >
      {/* Tường ngoài */}
      <rect
        x="40"
        y="30"
        width="480"
        height="280"
        fill="none"
        stroke="#0A5CA8"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Tường ngăn dọc */}
      <line x1="250" y1="30" x2="250" y2="200" stroke="#0A5CA8" strokeWidth="4" />
      {/* Tường ngăn ngang */}
      <line x1="40" y1="200" x2="520" y2="200" stroke="#0A5CA8" strokeWidth="4" />
      {/* Tường ngăn phụ */}
      <line x1="380" y1="200" x2="380" y2="310" stroke="#0A5CA8" strokeWidth="3" />
      {/* Ô cửa */}
      <line x1="250" y1="120" x2="250" y2="150" stroke="#F5F5F7" strokeWidth="6" />
      <line x1="200" y1="200" x2="230" y2="200" stroke="#F5F5F7" strokeWidth="6" />
      <line x1="380" y1="250" x2="380" y2="280" stroke="#F5F5F7" strokeWidth="6" />

      {/* Nhãn phòng */}
      <text x="145" y="120" fill="#4A4A4E" fontSize="13" fontFamily="Inter, sans-serif" textAnchor="middle">
        Phòng khách
      </text>
      <text x="145" y="260" fill="#4A4A4E" fontSize="13" fontFamily="Inter, sans-serif" textAnchor="middle">
        Bếp + ăn
      </text>
      <text x="310" y="120" fill="#4A4A4E" fontSize="13" fontFamily="Inter, sans-serif" textAnchor="middle">
        Phòng ngủ
      </text>
      <text x="450" y="260" fill="#4A4A4E" fontSize="13" fontFamily="Inter, sans-serif" textAnchor="middle">
        WC
      </text>

      {/* Đường kích thước */}
      <line x1="40" y1="335" x2="520" y2="335" stroke="#E67E22" strokeWidth="2" />
      <line x1="40" y1="328" x2="40" y2="342" stroke="#E67E22" strokeWidth="2" />
      <line x1="520" y1="328" x2="520" y2="342" stroke="#E67E22" strokeWidth="2" />
      <text x="280" y="352" fill="#E67E22" fontSize="12" fontFamily="Inter, sans-serif" textAnchor="middle">
        12.000 mm
      </text>
    </svg>
  );
}
