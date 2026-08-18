# KTC — Landing page thiết kế kiến trúc & kết cấu

Website giới thiệu (landing page) cho công ty thiết kế xây dựng, chỉ gồm phần
Frontend với dữ liệu mock cứng trong code.

## Tech stack

- React 18 + TypeScript + Vite
- Tailwind CSS (design token tùy chỉnh, không dùng màu mặc định)
- Framer Motion (animation khi cuộn — `whileInView`)
- lucide-react (icon)
- react-hook-form (form liên hệ, không gọi API thật)

## Cài đặt & chạy

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
npm run preview
```

Kiểm tra kiểu TypeScript:

```bash
npm run typecheck
```

## Cấu trúc thư mục

```
src/
├── components/          # Component theo từng section
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── TrustedBy.tsx
│   ├── Differentiators.tsx
│   ├── ProcessTimeline.tsx
│   ├── ServicesGrid.tsx
│   ├── ProjectShowcase.tsx
│   ├── Testimonials.tsx
│   ├── ContactForm.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   └── SectionHeading.tsx
├── data/                # Dữ liệu mock, dễ chỉnh sửa nội dung
│   ├── company.ts
│   ├── nav.ts
│   ├── services.ts
│   ├── projects.ts
│   ├── testimonials.ts
│   ├── differentiators.ts
│   ├── process.ts
│   └── trustedBy.ts
├── lib/
│   ├── animations.ts    # Variants dùng chung cho Framer Motion
│   └── iconMap.ts       # Ánh xạ tên icon -> component Lucide
├── types/
│   └── index.ts         # Interface: Service, Project, Testimonial, ...
├── App.tsx
├── main.tsx
└── index.css
```

## Design tokens

| Token            | Giá trị     | Mô tả                            |
| ---------------- | ----------- | -------------------------------- |
| `canvas`         | `#FFFFFF`   | Nền chủ đạo                      |
| `surface`        | `#F5F5F7`   | Nền section xen kẽ               |
| `primary`        | `#0A5CA8`   | Xanh kỹ thuật (màu chính)        |
| `accent`         | `#E67E22`   | Cam an toàn công trường          |
| `ink`            | `#1D1D1F`   | Màu chữ tiêu đề                  |
| `muted`          | `#4A4A4E`   | Màu chữ phụ                      |
| `faint`          | `#86868B`   | Màu chữ mờ                       |
| `line`           | `#E5E5E7`   | Viền / đường kẻ                  |

## Anchor điều hướng

- `#dich-vu` — Lưới dịch vụ
- `#du-an` — Showcase dự án
- `#quy-trinh` — Quy trình làm việc
- `#khach-hang` — Đánh giá khách hàng
- `#lien-he` — Form liên hệ
