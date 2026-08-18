import { Clock, Facebook, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { company } from "../data/company";
import Logo from "./Logo";

const companyLinks = ["Về chúng tôi", "Dự án", "Tuyển dụng", "Blog"];
const supportLinks = [
  "Chính sách bảo mật",
  "Điều khoản sử dụng",
  "Bảo mật",
  "Chính sách bảo hành",
  "FAQ",
];

const socials = [
  { icon: Facebook, label: "Facebook" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-px py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Cột 1: Logo + mô tả */}
          <div className="lg:col-span-4">
            <Logo titleClass="text-white" subtitleClass="text-white/60" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {company.description}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  aria-label={item.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors duration-300 hover:bg-primary hover:text-white"
                >
                  <item.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Cột 2 */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/40">
              Công ty
            </h4>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3 */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/40">
              Hỗ trợ
            </h4>
            <ul className="mt-5 space-y-3">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 4: Liên hệ */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/40">
              Liên hệ
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" />
                <span>{company.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-primary-300" />
                <a
                  href={`tel:${company.phone.replace(/\s/g, "")}`}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-primary-300" />
                <a
                  href={`mailto:${company.email}`}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-primary-300" />
                <span>{company.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-6 text-sm text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.legalName}. Bảo lưu mọi quyền.
          </p>
          <p>Thiết kế theo tiêu chuẩn TCVN · Tư vấn kết cấu chuyên sâu</p>
        </div>
      </div>
    </footer>
  );
}
