export const aiConceptDesign = {
  id: "ai-concept-design",
  categoryId: "design",
  title: {
    en: "Midjourney V6 & Concept Narratives",
    vi: "Midjourney V6 & Thuyết minh Ý tưởng"
  },
  duration: {
    en: "25 mins",
    vi: "25 phút"
  },
  level: {
    en: "Intermediate",
    vi: "Trung cấp"
  },
  summary: {
    en: "Generate professional Midjourney V6 architectural prompts and draft compelling design narratives using Claude.",
    vi: "Tạo các prompt mô tả ảnh kiến trúc Midjourney V6 chuyên nghiệp và soạn thảo thuyết minh ý tưởng bằng Claude."
  },
  lessons: [
    {
      id: "midjourney-prompts",
      title: {
        en: "1. Structuring Midjourney V6 Prompts",
        vi: "1. Cấu trúc câu lệnh Prompt Midjourney V6"
      },
      content: {
        en: `### Creating Cinematic Architectural Renderings
Midjourney V6 requires highly structured inputs to avoid generic, cartoonish outputs.

#### Prompt Structure Formula:
\`\`\`text
/imagine prompt: Architectural photography of a [project_type], located in [location], designed in [style], featuring [features], constructed with [materials], illuminated by [lighting], cinematic volumetric light, ultra-realistic architectural render, shot on 35mm lens, f/8, photorealistic details --ar 16:9 --v 6.0
\`\`\`

#### How to use Claude:
Use Claude to translate design metaphors (e.g., "floating cloud", "volcanic fissure") into concrete material and lighting descriptors before copying them into Midjourney.`,
        vi: `### Tạo ảnh diễn họa kiến trúc mang tính điện ảnh
Midjourney V6 yêu cầu các câu lệnh có cấu trúc chặt chẽ để tránh tạo ra các hình ảnh chung chung hoặc mang phong cách hoạt hình.

#### Công thức cấu trúc câu lệnh:
\`\`\`text
/imagine prompt: Architectural photography of a [project_type], located in [location], designed in [style], featuring [features], constructed with [materials], illuminated by [lighting], cinematic volumetric light, ultra-realistic architectural render, shot on 35mm lens, f/8, photorealistic details --ar 16:9 --v 6.0
\`\`\`

#### Cách ứng dụng Claude:
Hãy sử dụng Claude để chuyển dịch các ý niệm thiết kế trừu tượng (ví dụ: "đám mây trôi lơ lửng", "khe nứt núi lửa") thành các mô tả vật liệu và ánh sáng cụ thể trước khi dán vào Midjourney.`
      }
    },
    {
      id: "xml-prompting-guide",
      title: {
        en: "2. XML Tagging Technique in Prompts",
        vi: "2. Kỹ thuật bọc thẻ XML trong Prompt"
      },
      content: {
        en: `### XML Tagging Technique in Prompts
When working with large language models (especially Claude), structuring prompts using XML-like tags (e.g., \`<tag>...</tag>\`) is one of the most effective techniques to achieve accurate, consistent, and professional results.

#### Why Use XML Tags?
1. **Clear Boundary Delimitation:** Helps the AI know exactly which part is input data, which part is instructions, and which part is examples.
2. **Claude is Optimized for XML:** Anthropic trained Claude to recognize and prioritize information structured inside XML tags.
3. **Prevent Prompt Injection:** Prevents the AI from confusing input data (e.g., a customer email) with system instructions.

#### Common XML Tags:
- \`<context>\`: Defines project context or the AI's role.
- \`<instructions>\`: Contains detailed requirements and constraints.
- \`<examples>\`: Provides sample outputs for the AI to mimic (Few-shot prompting).
- \`<input_data>\` or \`<source_text>\`: Contains raw documents or texts to process.

#### XML Tagging Rules:
- Use angle brackets \`<>\` to open a tag and \`</>\` to close it. Use lowercase English words for tag names (e.g., \`<context>\` and \`</context>\`).
- Place tags on separate lines to isolate them from their content.
- You can nest XML tags if necessary, for example:
\`\`\`xml
<project>
  <context>
    Project context...
  </context>
  <data>
    Project data...
  </data>
</project>
\`\`\``,
        vi: `### Kỹ thuật bọc thẻ XML trong Prompt
Khi làm việc với các mô hình ngôn ngữ lớn (đặc biệt là Claude), việc cấu trúc câu lệnh bằng các thẻ tựa XML (ví dụ: \`<tag>...</tag>\`) là một trong những kỹ thuật quan trọng nhất để đạt được kết quả chính xác, ổn định và chuyên nghiệp.

#### Tại sao nên dùng thẻ XML?
1. **Phân định ranh giới rõ ràng:** Giúp AI biết chính xác phần nào là dữ liệu đầu vào, phần nào là hướng dẫn hành động hoặc ví dụ mẫu.
2. **Claude được tối ưu hóa cho XML:** Nhà phát triển Anthropic đã huấn luyện Claude nhận diện và ưu tiên thông tin nằm trong các thẻ XML.
3. **Ngăn chặn Prompt Injection:** Tránh việc AI bị nhầm lẫn giữa dữ liệu cần xử lý (ví dụ: một email khách hàng gửi) và câu lệnh điều khiển.

#### Các thẻ XML thông dụng:
- \`<context>\`: Định nghĩa bối cảnh dự án hoặc vai trò của AI.
- \`<instructions>\`: Chứa các yêu cầu, ràng buộc chi tiết về công việc cần thực hiện.
- \`<examples>\`: Cung cấp các mẫu đầu ra mong muốn để AI bắt chước (kỹ thuật Few-shot prompting).
- \`<input_data>\` hoặc \`<source_text>\`: Chứa tài liệu thô, dữ liệu cần phân tích hoặc dịch thuật.

#### Quy tắc viết thẻ XML:
- Sử dụng dấu ngoặc nhọn \`<>\` để mở thẻ và \`</>\` để đóng thẻ. Tên thẻ nên viết bằng tiếng Anh và viết thường (ví dụ: \`<context>\` và \`</context>\`).
- Đặt các thẻ ở các dòng riêng biệt để phân tách rõ ràng với nội dung bên trong.
- Bạn có thể lồng các thẻ XML vào nhau nếu cần thiết, ví dụ:
\`\`\`xml
<project>
  <context>
    Bối cảnh dự án...
  </context>
  <data>
    Dữ liệu dự án...
  </data>
</project>
\`\`\``
      }
    },
    {
      id: "concept-narrative",
      title: {
        en: "3. Writing Concept Narratives",
        vi: "3. Viết thuyết minh ý tưởng kiến trúc"
      },
      content: {
        en: `### Justifying Design Choices
A design narrative must evoke emotion while justifying functional decisions (e.g., sustainability, spatial flow) for client presentations.

[PROMPT_COMPARISON]`,
        vi: `### Lý giải các quyết định thiết kế
Một bản thuyết minh ý tưởng cần khơi gợi cảm xúc thẩm mỹ đồng thời bảo vệ được các giải pháp kỹ thuật (như phát triển bền vững, giao thông nội bộ) để thuyết trình trước khách hàng.

[PROMPT_COMPARISON]`
      }
    }
  ]
};
