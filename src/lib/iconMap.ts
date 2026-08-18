import {
  Building2,
  Calculator,
  ClipboardCheck,
  DraftingCompass,
  FileCheck2,
  Hammer,
  HardHat,
  Layers,
  PenTool,
  PencilRuler,
  Ruler,
  Search,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Bản đồ ánh xạ tên icon (string trong data) -> component Lucide.
 * Dữ liệu mock chỉ lưu key dạng chuỗi để dễ chỉnh sửa nội dung.
 */
export const iconMap: Record<string, LucideIcon> = {
  compass: DraftingCompass,
  structure: Building2,
  calculator: Calculator,
  permit: FileCheck2,
  supervise: HardHat,
  renovate: Hammer,
  ruler: Ruler,
  users: Users,
  wallet: Wallet,
  shield: ShieldCheck,
  search: Search,
  sketch: PencilRuler,
  layers: Layers,
  blueprint: PenTool,
  clipboard: ClipboardCheck,
};
