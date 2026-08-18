import { DraftingCompass } from "lucide-react";
import { company } from "../data/company";

interface LogoProps {
  /** Class cho tên thương hiệu, mặc định dùng cho nền sáng. */
  titleClass?: string;
  subtitleClass?: string;
}

export default function Logo({
  titleClass = "text-ink",
  subtitleClass = "text-muted",
}: LogoProps) {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label={company.legalName}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
        <DraftingCompass className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-lg font-semibold tracking-tight ${titleClass}`}>
          {company.shortName}
        </span>
        <span className={`mt-0.5 text-[11px] font-medium ${subtitleClass}`}>
          {company.name}
        </span>
      </span>
    </a>
  );
}
