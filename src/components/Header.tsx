import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "../data/nav";
import Logo from "./Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-line bg-canvas/80 shadow-sm backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between lg:h-[4.5rem]">
        <Logo />

        {/* Menu desktop */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium text-muted transition-colors duration-300 hover:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a href="#lien-he" className="btn-primary !px-5 !py-2.5">
            Đặt lịch khảo sát
          </a>
        </div>

        {/* Nút hamburger mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-surface lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Menu mobile */}
      {open && (
        <div className="border-b border-line bg-canvas/95 backdrop-blur-xl lg:hidden">
          <ul className="container-px flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-ink transition-colors duration-300 hover:bg-surface"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2 px-2 pb-2">
              <a
                href="#lien-he"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Đặt lịch khảo sát
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
