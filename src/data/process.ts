import type { ProcessStep } from "../types";

export const processSteps: ProcessStep[] = [
  {
    id: "p1",
    step: "01",
    icon: "search",
    title: "Khảo sát hiện trạng",
    description:
      "Khảo sát thực tế, đo đạc kích thước và thu thập thông tin hiện trạng công trình.",
  },
  {
    id: "p2",
    step: "02",
    icon: "sketch",
    title: "Thiết kế sơ bộ",
    description:
      "Lên phương án mặt bằng và phối cảnh sơ bộ để thống nhất ý tưởng với chủ đầu tư.",
  },
  {
    id: "p3",
    step: "03",
    icon: "layers",
    title: "Tính toán kết cấu",
    description:
      "Tính toán tải trọng, kết cấu bê tông, thép và móng theo tiêu chuẩn TCVN.",
  },
  {
    id: "p4",
    step: "04",
    icon: "blueprint",
    title: "Bản vẽ thi công",
    description:
      "Hoàn thiện hồ sơ bản vẽ thi công chi tiết kèm thuyết minh kỹ thuật đầy đủ.",
  },
  {
    id: "p5",
    step: "05",
    icon: "clipboard",
    title: "Giám sát & nghiệm thu",
    description:
      "Giám sát thi công tại công trường và đồng hành nghiệm thu từng hạng mục.",
  },
];
