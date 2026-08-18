import type { Service } from "../types";

export const services: Service[] = [
  {
    id: "thiet-ke-kien-truc",
    icon: "compass",
    title: "Thiết kế kiến trúc",
    description:
      "Phương án kiến trúc tối ưu công năng, thẩm mỹ và phong thủy cho từng loại công trình.",
    features: ["Phối cảnh 3D", "Mặt bằng công năng", "Hồ sơ kiến trúc"],
  },
  {
    id: "thiet-ke-ket-cau",
    icon: "structure",
    title: "Thiết kế kết cấu",
    description:
      "Tính toán kết cấu bê tông cốt thép, khung thép, móng đúng tiêu chuẩn TCVN.",
    features: ["Tính toán tải trọng", "Kết cấu BTCT", "Khung thép tiền chế"],
  },
  {
    id: "du-toan-chi-phi",
    icon: "calculator",
    title: "Dự toán chi phí",
    description:
      "Bóc tách khối lượng và lập dự toán chi tiết, minh bạch từng hạng mục thi công.",
    features: ["Bóc tách khối lượng", "Đơn giá vật tư", "Dự toán tổng thể"],
  },
  {
    id: "xin-giay-phep",
    icon: "permit",
    title: "Xin giấy phép xây dựng",
    description:
      "Hoàn thiện hồ sơ pháp lý và đồng hành xin phép xây dựng nhanh chóng, đúng quy định.",
    features: ["Hồ sơ pháp lý", "Xin phép xây dựng", "Thủ tục hành chính"],
  },
  {
    id: "giam-sat-thi-cong",
    icon: "supervise",
    title: "Giám sát thi công",
    description:
      "Giám sát kỹ thuật tại công trường, đảm bảo thi công đúng bản vẽ và tiến độ.",
    features: ["Giám sát kỹ thuật", "Nghiệm thu hạng mục", "Xử lý phát sinh"],
  },
  {
    id: "cai-tao-nang-cap",
    icon: "renovate",
    title: "Cải tạo & nâng cấp",
    description:
      "Đánh giá hiện trạng, gia cố kết cấu và cải tạo công trình cũ một cách an toàn.",
    features: ["Khảo sát hiện trạng", "Gia cố kết cấu", "Cải tạo mặt bằng"],
  },
];
