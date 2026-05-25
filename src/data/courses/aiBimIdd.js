export const aiBimIdd = {
  id: "ai-bim-idd",
  categoryId: "bim",
  title: {
    en: "Dynamo Python & Revit API Scripting",
    vi: "Lập trình Dynamo Python & Revit API"
  },
  duration: {
    en: "25 mins",
    vi: "25 phút"
  },
  level: {
    en: "Advanced",
    vi: "Nâng cao"
  },
  summary: {
    en: "Write custom Python scripts for Revit Dynamo nodes and debug API exceptions under the company workflow.",
    vi: "Viết các script Python tùy chỉnh cho nút Dynamo Revit và gỡ lỗi ngoại lệ API dưới sự hướng dẫn của bộ phận DT."
  },
  lessons: [
    {
      id: "revit-python-scripting",
      title: {
        en: "1. Creating Revit API Python Nodes",
        vi: "1. Tạo nút Python cho Revit API trong Dynamo"
      },
      content: {
        en: `### Automating Repetitive Model Tasks
For complex tasks (like renaming 500 sheets or syncing Door security codes from Excel), standard Dynamo nodes are insufficient. We write custom Revit API Python scripts.

#### Sample Rename Sheets Prompt:
\`\`\`text
Write a Python script for a Revit Dynamo node.
1. Get all sheets in the current document using FilteredElementCollector.
2. Convert each sheet's name to UPPERCASE.
3. Wrap sheet updates inside a Revit Transaction.
Include standard IN and OUT variables.
\`\`\`
Copy the generated script directly into the Dynamo Python script editor.`,
        vi: `### Tự động hóa các tác vụ lặp đi lặp lại trên mô hình
Đối với các tác vụ phức tạp (như đổi tên 500 bản vẽ hoặc đồng bộ mã bảo mật Cửa từ Excel), các nút Dynamo mặc định không đủ đáp ứng. Chúng ta viết các đoạn script Python gọi trực tiếp Revit API.

#### Prompt mẫu đổi tên bản vẽ hàng loạt:
\`\`\`text
Viết một script Python cho nút Dynamo chạy trên Revit.
1. Lấy tất cả các bản vẽ (Sheets) trong tài liệu hiện hành sử dụng FilteredElementCollector.
2. Chuyển đổi tên mỗi bản vẽ sang chữ IN HOA.
3. Đặt các lệnh cập nhật bản vẽ trong một Revit Transaction để commit dữ liệu.
Bao gồm các biến đầu vào/đầu ra chuẩn IN và OUT.
\`\`\`
Sao chép mã được tạo và dán trực tiếp vào trình soạn thảo Python Script của Dynamo.`
      }
    },
    {
      id: "debugging-api",
      title: {
        en: "2. Debugging API Errors with Claude",
        vi: "2. Gỡ lỗi Revit API bằng Claude"
      },
      content: {
        en: `### Rapid Troubleshooting
Revit API scripting often throws cryptic exceptions due to strict type definitions.

#### Troubleshooting Strategy:
Provide Claude with:
- The full error code (e.g., \`AttributeError: 'FamilyInstance' object has no attribute 'SheetName'\`).
- The specific line of code that failed.
- The context of what element you are targeting.

Claude will identify that \`SheetName\` is not a valid property of \`FamilyInstance\` and supply the corrected parameter lookup (\`LookupParameter("Sheet Name").AsString()\` or equivalent) immediately.`,
        vi: `### Khắc phục lỗi nhanh chóng
Lập trình Revit API thường phát sinh các ngoại lệ khó hiểu do định nghĩa kiểu dữ liệu rất nghiêm ngặt.

#### Chiến lược gỡ lỗi:
Cung cấp cho Claude:
- Toàn bộ nội dung mã lỗi (ví dụ: \`AttributeError: 'FamilyInstance' object has no attribute 'SheetName'\`).
- Dòng code cụ thể bị báo lỗi.
- Ngữ cảnh cấu kiện bạn đang hướng tới.

Claude sẽ nhận định rằng \`SheetName\` không phải thuộc tính trực tiếp của \`FamilyInstance\` và cung cấp cú pháp tra cứu tham số thay thế (\`LookupParameter("Sheet Name").AsString()\` hoặc tương đương) ngay lập tức.`
      }
    }
  ]
};
