import type { Project, ProjectCategory } from "../types";

export const projectCategories: ProjectCategory[] = [
  "Nhà phố",
  "Biệt thự",
  "Nhà xưởng",
  "Chung cư",
];

export const projects: Project[] = [
  {
    id: "nha-pho-quan-2",
    title: "Nhà phố 5 tầng — Quận 2",
    category: "Nhà phố",
    location: "TP. Hồ Chí Minh",
    area: "80 m²",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    description:
      "Thiết kế kiến trúc + kết cấu, móng băng kết hợp cọc ép, khung BTCT toàn khối.",
  },
  {
    id: "nha-pho-tan-phu",
    title: "Nhà phố lệch tầng — Tân Phú",
    category: "Nhà phố",
    location: "TP. Hồ Chí Minh",
    area: "64 m²",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    description:
      "Tối ưu không gian trên nền đất hẹp, bố trí giếng trời lấy sáng và thông gió tự nhiên.",
  },
  {
    id: "biet-thu-vung-tau",
    title: "Biệt thự sân vườn — Vũng Tàu",
    category: "Biệt thự",
    location: "Bà Rịa - Vũng Tàu",
    area: "320 m²",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    description:
      "Biệt thự hiện đại một trệt hai lầu, kết cấu khung BTCT và mái dốc lợp ngói.",
  },
  {
    id: "biet-thu-da-lat",
    title: "Biệt thự nghỉ dưỡng — Đà Lạt",
    category: "Biệt thự",
    location: "Lâm Đồng",
    area: "410 m²",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
    description:
      "Kiến trúc hiện đại hòa quyện thiên nhiên, nền móng gia cố phù hợp địa hình dốc.",
  },
  {
    id: "nha-xuong-long-an",
    title: "Nhà xưởng khung thép — Long An",
    category: "Nhà xưởng",
    location: "Long An",
    area: "2.500 m²",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
    description:
      "Khung thép tiền chế nhịp lớn, tính toán tải trọng cầu trục và gió theo TCVN 2737.",
  },
  {
    id: "nha-xuong-binh-duong",
    title: "Nhà xưởng sản xuất — Bình Dương",
    category: "Nhà xưởng",
    location: "Bình Dương",
    area: "1.800 m²",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
    description:
      "Thiết kế kết cấu thép và móng đơn, kèm dự toán chi tiết từng hạng mục.",
  },
  {
    id: "chung-cu-thu-duc",
    title: "Chung cư cao tầng — Thủ Đức",
    category: "Chung cư",
    location: "TP. Hồ Chí Minh",
    area: "12.000 m²",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    description:
      "Tư vấn kết cấu khối đế và thân tháp, phối hợp thẩm tra thiết kế cọc khoan nhồi.",
  },
  {
    id: "chung-cu-nha-be",
    title: "Chung cư trung cấp — Nhà Bè",
    category: "Chung cư",
    location: "TP. Hồ Chí Minh",
    area: "8.500 m²",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80",
    description:
      "Thiết kế kết cấu sàn không dầm và lõi thang máy, tối ưu chiều cao thông thủy.",
  },
];
