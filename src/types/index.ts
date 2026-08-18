export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  /** Khóa tra cứu icon trong src/lib/iconMap.ts */
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export type ProjectCategory = "Nhà phố" | "Biệt thự" | "Nhà xưởng" | "Chung cư";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  area: string;
  year: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  initials: string;
  color: string;
}

export interface Differentiator {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  id: string;
  step: string;
  icon: string;
  title: string;
  description: string;
}

export interface TrustedByLogo {
  id: string;
  name: string;
}

export interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}
