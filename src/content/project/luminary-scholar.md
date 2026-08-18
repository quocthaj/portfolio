---
title: "Luminary Scholar"
summary: "Nền tảng đọc học thuật song ngữ (Anh-Việt) không máy chủ chạy trên AWS, tích hợp RAG Agent và Qdrant."
role: "Full-Stack Engineer"
date: 2026-08-01
tags: [Next.js, AWS Lambda, Step Functions, Qdrant, Gemini API, TypeScript]
repo: https://github.com/quocthaj/Luminary
featured: true
draft: false
---

Luminary Scholar là một nền tảng đọc học thuật song ngữ (EN↔VI) chạy trên kiến trúc Serverless của AWS (Lambda, Step Functions, API Gateway, DynamoDB, S3) và được triển khai tự động qua AWS CDK (Infrastructure-as-Code).

### Điểm nổi bật kỹ thuật:
- **Pipeline xử lý tài liệu 4 bước**: Sử dụng AWS Step Functions chạy không đồng bộ (extract → parallel translate/LaTeX → merge → vector ingest), trích xuất và bảo toàn các công thức toán học LaTeX để hiển thị qua KaTeX. Sử dụng Groq Llama-3.3-70B làm dịch giả chính và Gemini 2.5 Flash làm cơ chế dự phòng.
- **Hệ thống Agentic RAG**: Điều hướng đa công cụ động thông qua Gemini Function Calling (tìm kiếm vector, truy xuất đoạn văn liền kề, tra cứu tóm tắt điều hành, tìm kiếm bài báo trên Semantic Scholar/OpenAlex), được hỗ trợ bởi vector embeddings Nomic (768 chiều) trên Qdrant Cloud.
- **Kiến trúc Polling không đồng bộ**: Sử dụng DynamoDB Locking (ConditionExpression) để vượt qua giới hạn timeout 29s của API Gateway. Quá trình xử lý nền hoàn tất trong ~35 giây trong khi API ban đầu phản hồi lập tức trong <100ms.
- **Đầu ra có cấu trúc**: Tạo câu hỏi, flashcard và sơ đồ tư duy Mermaid.js với cơ chế tự sửa lỗi và kiểm tra tính hợp lệ của cấu trúc JSON/Mermaid.
- **Kiểm thử**: Duy trì 126 bài kiểm tra tự động (50 Playwright E2E + 76 Jest unit) bao phủ toàn bộ 7 mô-đun tính năng.
