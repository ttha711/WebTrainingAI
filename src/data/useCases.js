export const useCases = [
  {
    id: "uc-1",
    department: "Design / Architecture",
    title: {
      en: "Biophilic Resort Pitch Visuals",
      vi: "Lập ý tưởng thiết kế Biệt thự Sinh thái"
    },
    description: {
      en: "Generating conceptual renderings for a luxury eco-resort pitch in Da Lat.",
      vi: "Tạo các kết xuất phối cảnh ý tưởng phục vụ đấu thầu dự án resort sinh thái tại Đà Lạt."
    },
    before: {
      en: "3 days of searching Pinterest, sketching, and manual Photoshop compositing for initial ideas.",
      vi: "Mất 3 ngày tìm kiếm ảnh Pinterest, phác thảo tay và xử lý Photoshop thủ công để lên ý tưởng ban đầu."
    },
    after: {
      en: "2 hours using Claude to brainstorm biophilic metaphors, then generating 20 high-fidelity variations in Midjourney V6.",
      vi: "Chỉ mất 2 giờ sử dụng Claude để lên ý tưởng, sau đó tạo 20 phương án thiết kế sắc nét trên Midjourney V6."
    },
    metric: "90% time saved",
    tools: "Claude 3.5 Sonnet + Midjourney v6"
  },
  {
    id: "uc-2",
    department: "Digital Technology (BIM)",
    title: {
      en: "1,200 Door Parameter Excel Synchronization",
      vi: "Đồng bộ thông số 1.200 cửa trong mô hình Revit"
    },
    description: {
      en: "Synchronizing security parameters from Excel sheets to 1,200 doors in Revit.",
      vi: "Đồng bộ thông số kiểm soát an ninh từ file bảng tính Excel vào 1.200 cửa trong Revit."
    },
    before: {
      en: "1.5 days of manual entry parameter-by-parameter by a junior BIM modeler.",
      vi: "Mất 1.5 ngày nhập dữ liệu thủ công từng cửa một bởi kỹ sư BIM tập sự."
    },
    after: {
      en: "15 minutes. Asked Claude to write a Revit Python Dynamo script to read the Excel and write values to Door elements.",
      vi: "Chỉ tốn 15 phút. Nhờ Claude viết script Python chạy Dynamo đọc Excel tự động cập nhật thuộc tính vào Revit."
    },
    metric: "98% reduction in hours",
    tools: "Claude 3.5 Sonnet + Revit API + Dynamo"
  },
  {
    id: "uc-3",
    department: "Project Management",
    title: {
      en: "Subcontractor Claim & Variation Assessment",
      vi: "Đánh giá hồ sơ phát sinh chi phí thiết kế"
    },
    description: {
      en: "Reviewing subcontractor claims for architectural variations against original scopes.",
      vi: "Đánh giá các yêu cầu phát sinh chi phí thiết kế của nhà thầu phụ so với phạm vi công việc ban đầu."
    },
    before: {
      en: "4-5 hours reviewing contract specs, claim letters, and drawing revisions.",
      vi: "Mất 4-5 giờ rà soát các điều khoản kỹ thuật hợp đồng, thư yêu cầu của nhà thầu và các bản vẽ sửa đổi."
    },
    after: {
      en: "45 minutes. Uploaded specification pages and the subcontractor's claim letter to a Claude Project; asked Claude to cross-examine scope contradictions.",
      vi: "Chỉ tốn 45 phút. Tải các trang thông số kỹ thuật và thư yêu cầu lên Claude Project; yêu cầu Claude đối chiếu tìm điểm mâu thuẫn phạm vi."
    },
    metric: "80% faster analysis",
    tools: "Claude Projects"
  }
];
