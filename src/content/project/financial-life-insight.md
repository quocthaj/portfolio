---
title: "Financial Life Insight & Engagement Engine"
summary: "Động cơ Fintech kết hợp tính toán logic xác định và LLM để cung cấp phân tích tài chính không bị ảo tưởng số liệu."
role: "AI Engineer"
date: 2026-02-15
tags: [Python, FastAPI, Gemini API, Next.js, Supabase]
repo: https://github.com/quocthaj/Financial-Life-Insight-Engagement-Engine
featured: true
draft: false
---

Dự án Hackathon đạt giải trong chương trình Agentic AI Build Week. Động cơ Fintech kết hợp tính toán logic xác định và ngôn ngữ sinh ra bởi LLM, đảm bảo số liệu tài chính được tính toán hoàn toàn bằng code logic để loại bỏ nguy cơ ảo tưởng số liệu (hallucination).

### Điểm nổi bật kỹ thuật:
- **Tích hợp mô hình & Cơ chế an toàn**: Tích hợp Google Gemini 2.5 Flash (có Groq Llama 3.3 dự phòng) bị giới hạn chỉ được chọn các hành động tư vấn đã duyệt trước, kết hợp với Safety & Policy Engine thực thi 21 quy tắc regex để ngăn chặn các ngôn ngữ vi phạm quy định tư vấn tài chính.
- **Trích xuất thông tin thông minh**: Thiết lập Fact & Pattern Engine phân tích các giao dịch thực tế để trích xuất các insight tài chính có bằng chứng rõ ràng (ví dụ: phát hiện chi tiêu tăng vọt 91%, số dư nhàn rỗi).
- **Kiểm thử**: Xác minh chất lượng với 13 bài test tự động (Pytest) và chạy thử nghiệm thành công trên cả môi trường offline (mock) lẫn live Gemini API.
