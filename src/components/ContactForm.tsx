import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { company } from "../data/company";
import { fadeInUp, stagger, viewport } from "../lib/animations";
import SectionHeading from "./SectionHeading";
import type { ContactFormValues } from "../types";

const inputBase =
  "w-full rounded-xl border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-faint outline-none transition-all duration-300 focus:ring-2";

const contactInfo = [
  { icon: Phone, label: "Hotline", value: company.phone },
  { icon: Mail, label: "Email", value: company.email },
  { icon: MapPin, label: "Văn phòng", value: company.address },
  { icon: Clock, label: "Giờ làm việc", value: company.hours },
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  const onSubmit = (data: ContactFormValues) => {
    console.log("Yêu cầu tư vấn:", data);
    setSubmitted(true);
    reset();
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  const errorClass = "border-danger focus:ring-danger/20";
  const normalClass = "border-line focus:border-primary focus:ring-primary/15";

  return (
    <section id="lien-he" className="section-pad bg-surface">
      <div className="container-px">
        <SectionHeading
          eyebrow="Liên hệ"
          title="Bắt đầu dự án của bạn"
          description="Để lại thông tin, kỹ sư của chúng tôi sẽ liên hệ tư vấn miễn phí trong vòng 24 giờ."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Thông tin liên hệ */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="flex flex-col justify-center gap-6 rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-white lg:col-span-2"
          >
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">
                Tư vấn miễn phí cùng kỹ sư kết cấu
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Chúng tôi lắng nghe nhu cầu và đưa ra phương án phù hợp nhất với
                ngân sách của bạn.
              </p>
            </div>

            {contactInfo.map((item) => (
              <motion.div
                key={item.label}
                variants={fadeInUp}
                className="flex items-start gap-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-white/70">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-sm font-medium">{item.value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-3xl border border-line bg-canvas p-6 shadow-card sm:p-8"
            >
              {submitted && (
                <div className="mb-6 flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-3 text-sm font-medium text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                  Đã gửi thành công ✔
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Họ tên
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Nguyễn Văn A"
                    className={`${inputBase} ${
                      errors.name ? errorClass : normalClass
                    }`}
                    {...register("name", {
                      required: "Vui lòng nhập họ tên",
                      minLength: {
                        value: 2,
                        message: "Họ tên phải có ít nhất 2 ký tự",
                      },
                    })}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-sm text-danger">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Số điện thoại
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="0901 234 567"
                    className={`${inputBase} ${
                      errors.phone ? errorClass : normalClass
                    }`}
                    {...register("phone", {
                      required: "Vui lòng nhập số điện thoại",
                      validate: (value) => {
                        const cleaned = value.replace(/[\s.-]/g, "");
                        return (
                          /^(?:\+84|0)(3|5|7|8|9)\d{8}$/.test(cleaned) ||
                          "Số điện thoại không hợp lệ"
                        );
                      },
                    })}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-sm text-danger">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  className={`${inputBase} ${
                    errors.email ? errorClass : normalClass
                  }`}
                  {...register("email", {
                    required: "Vui lòng nhập email",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Email không hợp lệ",
                    },
                  })}
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm text-danger">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Mô tả công trình
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Mô tả ngắn gọn về công trình bạn cần thiết kế..."
                  className={`${inputBase} resize-none ${
                    errors.message ? errorClass : normalClass
                  }`}
                  {...register("message", {
                    required: "Vui lòng mô tả công trình",
                    minLength: {
                      value: 10,
                      message: "Mô tả phải có ít nhất 10 ký tự",
                    },
                  })}
                />
                {errors.message && (
                  <p className="mt-1.5 text-sm text-danger">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                Gửi yêu cầu tư vấn
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
