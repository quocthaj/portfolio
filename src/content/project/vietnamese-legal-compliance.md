---
title: "Vietnamese Legal Compliance Agent"
summary: "Hệ thống Agentic RAG tự sửa lỗi (CRAG + Self-Reflection) giúp truy xuất và giải nghĩa các văn bản pháp luật Việt Nam."
role: "AI Engineer"
date: 2026-05-01
tags: [Python, LangGraph, Qdrant, BM25, FastAPI, Docker]
repo: https://github.com/quocthaj/Vietnamese-Legal-Compliance
featured: true
draft: false
---

Hệ thống Agentic RAG giúp truy xuất và giải nghĩa các văn bản pháp luật Việt Nam, tự động xử lý các tài liệu pháp lý định dạng PDF và trích xuất chi tiết theo từng Điều luật.

### Điểm nổi bật kỹ thuật:
- **Quy trình Agentic với LangGraph**: Thiết kế luồng xử lý tự sửa lỗi (CRAG + Self-Reflection/Judge node) giúp giảm thiểu hiện tượng ảo tưởng của LLM và bắt buộc trích dẫn nguồn chính xác theo định dạng luật (Tên Luật - Điều X - Khoản Y).
- **Tìm kiếm kết hợp (Hybrid Search)**: Kết hợp giữa thuật toán BM25 (phân tách từ tiếng Việt qua Underthesea) và tìm kiếm ngữ nghĩa (Qdrant), giúp cải thiện độ chính xác truy xuất thêm 20% so với chỉ tìm kiếm vector trên bộ benchmark 30 câu hỏi thực tế.
- **Pipeline nạp dữ liệu tự động**: Parse file PDF, trích xuất siêu dữ liệu và đồng bộ hóa tức thì giữa PostgreSQL, chỉ mục BM25 và Qdrant.
- **Bộ nhớ hội thoại**: Tích hợp Redis quản lý bộ nhớ hội thoại dạng sliding window, hỗ trợ tối đa 10 lượt hội thoại ngữ cảnh liên tiếp.
- **Giao diện & API**: Xây dựng backend FastAPI và giao diện Streamlit hỗ trợ lọc thông tin theo metadata và hiển thị nguồn trích dẫn trực quan.
