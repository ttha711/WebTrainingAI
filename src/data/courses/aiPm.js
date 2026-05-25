export const aiPm = {
  id: "ai-pm",
  categoryId: "management",
  title: {
    en: "Site Meeting Minutes & Contractor Letters",
    vi: "Biên bản họp công trường & Thư gửi nhà thầu"
  },
  duration: {
    en: "20 mins",
    vi: "20 phút"
  },
  level: {
    en: "Beginner",
    vi: "Cơ bản"
  },
  summary: {
    en: "Extract action items from site transcripts, write delay warning notices, and audit contractor variation claims.",
    vi: "Trích xuất đầu việc từ biên bản họp, viết thư cảnh cáo chậm tiến độ và kiểm tra hồ sơ phát sinh của nhà thầu."
  },
  lessons: [
    {
      id: "meeting-action-items",
      title: {
        en: "1. Summarizing Site Meeting Transcripts",
        vi: "1. Tóm tắt biên bản họp công trường"
      },
      content: {
        en: `### From Transcript to Action Table
Project Managers deal with long, chaotic site transcripts. Claude can organize these in seconds.

#### Prompt structure:
\`\`\`xml
Analyze the attached transcript. Extract:
1. Milestones achieved.
2. Criticisms or delays (e.g. John's steel delivery delay).
3. Action items: present in a markdown table with [Responsible Party], [Action], and [Deadline].
\`\`\`

This ensures that tasks are assigned clearly and sent to subcontractors immediately.`,
        vi: `### Từ biên bản thô sang Bảng hành động giao việc
Các Quản lý Dự án phải xử lý các bản ghi âm họp giao ban dài và lộn xộn. Claude có thể sắp xếp lại chúng trong vài giây.

#### Cấu trúc câu lệnh:
\`\`\`xml
Hãy phân tích bản ghi chép đính kèm. Trích xuất:
1. Các mốc tiến độ đã đạt được.
2. Các phản ánh hoặc chậm trễ (ví dụ: việc giao thép trễ của John).
3. Các đầu việc hành động: trình bày dạng bảng markdown gồm [Người chịu trách nhiệm], [Hành động], và [Thời hạn].
\`\`\`

Việc này giúp làm rõ trách nhiệm và lập tức gửi thông báo cho các nhà thầu phụ.`
      }
    },
    {
      id: "contractor-notices",
      title: {
        en: "2. Soạn thư cảnh cáo tiến độ (Warning Letters)",
        vi: "2. Soạn thư cảnh cáo tiến độ & Xử lý Phát sinh"
      },
      content: {
        en: `### Professional Contractual Correspondence
When a subcontractor causes a critical path delay (e.g. John's 5-day delay on structural steel), write a formal warning letter citing **Liquidated Damages (LD)** clauses.

#### Prompt:
\`\`\`xml
<context>
Contractor John delayed structural steel. Critical path delayed by 5 days.
</context>
<instructions>
Draft a warning letter requesting double-shifts (4 extra workers). Cite LD clause. Tone: Firm, contractual, professional. Signoff: ONG&ONG PM Team.
</instructions>
\`\`\``,
        vi: `### Soạn thảo văn bản hành chính đúng chuẩn hợp đồng
Khi nhà thầu phụ gây trễ tiến độ trên đường găng (ví dụ: John giao thép trễ 5 ngày), cần viết thư cảnh cáo chính thức đề cập đến điều khoản **Phạt vi phạm tiến độ (Liquidated Damages - LD)**.

#### Prompt mẫu:
\`\`\`xml
<context>
Nhà thầu John chậm bàn giao thép kết cấu. Tiến độ đường găng bị trễ 5 ngày.
</context>
<instructions>
Soạn thư cảnh cáo yêu cầu bố trí tăng ca (thêm 4 công nhân cuối tuần). Đề cập điều khoản phạt LD. Giọng văn: Nghiêm khắc, đúng chuẩn hợp đồng, chuyên nghiệp. Đại diện: Ban quản lý dự án ONG&ONG.
</instructions>
\`\`\``
      }
    }
  ]
};
