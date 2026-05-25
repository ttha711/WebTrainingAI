export const aiEngineering = {
  id: "ai-engineering",
  categoryId: "engineering",
  title: {
    en: "Eurocode 2 Deflection & Building Codes",
    vi: "Tính toán Eurocode 2 & Kiểm tra Quy chuẩn"
  },
  duration: {
    en: "30 mins",
    vi: "30 phút"
  },
  level: {
    en: "Advanced",
    vi: "Nâng cao"
  },
  summary: {
    en: "Audit concrete slab deflections under Eurocode 2 and evaluate design safety compliance using Claude Projects.",
    vi: "Kiểm toán độ võng bản sàn theo Eurocode 2 và đánh giá tính an toàn tuân thủ quy chuẩn xây dựng bằng Claude Projects."
  },
  lessons: [
    {
      id: "eurocode-calculations",
      title: {
        en: "1. Eurocode 2 Slab Deflection Checks",
        vi: "1. Kiểm tra độ võng sàn theo Eurocode 2"
      },
      content: {
        en: `### Safe Calculations Workflow
**Critical Rule**: Never ask an LLM to compute arithmetic directly in chat. They are prone to calculation errors. Instead, ask Claude to **write a Python script** or **create an Excel workbook** to run the formulas.

#### Deflection Assessment (EC2 / SS EN 1992):
- Continuous slab span-to-depth ratio limit: L/d <= 28-30.
- Ask Claude:
\`\`\`text
Write a Python script utilizing numpy to calculate the span-to-depth ratio of a slab.
Inputs: thickness = 150mm, span = 6.5m, live load = 3.0 kN/m2. Check against Eurocode 2 limit.
\`\`\`
Run this script locally to get mathematically sound results.`,
        vi: `### Quy trình tính toán an toàn
**Nguyên tắc tối quan trọng**: Không yêu cầu LLM tính toán trực tiếp các phép tính số học trong khung chat vì chúng dễ bị lỗi ảo giác. Thay vào đó, hãy yêu cầu Claude **viết mã Python** hoặc **công thức Excel** để thực thi phép tính.

#### Đánh giá độ võng sàn (EC2 / SS EN 1992):
- Giới hạn tỷ lệ nhịp trên chiều dày sàn liên tục: L/d <= 28-30.
- Câu lệnh yêu cầu Claude:
\`\`\`text
Viết một script Python sử dụng thư viện numpy để tính toán tỷ lệ nhịp/dày (L/d) của bản sàn.
Đầu vào: dày = 150mm, nhịp = 6.5m, hoạt tải = 3.0 kN/m2. Đối chiếu giới hạn của Eurocode 2.
\`\`\`
Hãy chạy script này ở máy cục bộ để có con số chính xác tuyệt đối.`
      }
    },
    {
      id: "code-compliance-audits",
      title: {
        en: "2. Auditing Building Code Compliance",
        vi: "2. Kiểm tra tuân thủ Quy chuẩn Xây dựng"
      },
      content: {
        en: `### Document Cross-Referencing
You can use Claude to cross-examine a design layout against building regulations (like Singapore Fire Code or QCVN).

#### Workflow:
1. Upload the specific chapter PDF (e.g. Fire Escape Routes).
2. Prompt Claude with your design parameters using XML tags:
\`\`\`xml
<design_data>
Building: Commercial office tower, height: 35m.
Corridor width: 1.5m, travel distance to exit: 42m.
</design_data>
<question>
Does our corridor and exit distance comply with the uploaded Fire Code? Cite the exact clause numbers.
</question>
\`\`\``,
        vi: `### Đối chiếu tài liệu pháp lý
Bạn có thể dùng Claude để kiểm tra nhanh sơ đồ thiết kế có đáp ứng các quy chuẩn xây dựng hiện hành hay không (như Quy chuẩn PCCC Singapore hoặc QCVN Việt Nam).

#### Quy trình thực hiện:
1. Tải lên chương quy chuẩn dưới dạng PDF (ví dụ: Lối thoát nạn PCCC).
2. Prompt cho Claude các thông số thiết kế thực tế của bạn bằng thẻ XML:
\`\`\`xml
<design_data>
Công trình: Văn phòng thương mại, chiều cao: 35m.
Rộng hành lang: 1.5m, khoảng cách thoát nạn: 42m.
</design_data>
<question>
Hành lang và khoảng cách thoát nạn của chúng tôi có tuân thủ Quy chuẩn PCCC được tải lên không? Trích dẫn điều khoản luật cụ thể.
</question>
\`\`\``
      }
    }
  ]
};
