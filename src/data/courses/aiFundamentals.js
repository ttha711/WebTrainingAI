export const aiFundamentals = {
  id: "ai-fundamentals",
  categoryId: "fundamentals",
  title: {
    en: "AI Fundamentals for Beginners",
    vi: "Nền tảng AI cho người mới bắt đầu"
  },
  duration: {
    en: "25 mins",
    vi: "25 phút"
  },
  level: {
    en: "Beginner",
    vi: "Cơ bản"
  },
  summary: {
    en: "Learn how to communicate effectively with ChatGPT, Claude, and Gemini, structure your first prompts, and follow data security rules.",
    vi: "Học cách tương tác hiệu quả với ChatGPT, Claude và Gemini, xây dựng câu lệnh đầu tiên và tuân thủ các nguyên tắc an toàn thông tin."
  },
  lessons: [
    {
      id: "how-ai-thinks",
      title: {
        en: "1. How AI Thinks & The Myth of Omniscience",
        vi: "1. Cơ chế hoạt động của AI & Ảo tưởng toàn năng"
      },
      content: {
        en: `### Understanding Generative AI
Artificial Intelligence (AI) models like ChatGPT, Claude, or Gemini are not "super-minds" that understand the world like humans. Instead, they are highly advanced text predictors.

Think of AI as a **highly capable, extremely well-read virtual intern** who has read almost everything on the internet, but has **zero context** about you, your company, or your specific project.

#### How It Works: Next-Token Prediction
AI generates text by predicting the next most logical word (or "token") based on the text you write (the prompt) and its training data. It does not look up live databases like a standard search engine unless instructed to search the web.

#### The Hallucination Pitfall
Because AI wants to be helpful and complete the text logically, it can sometimes make up facts, numbers, or Excel formulas with absolute confidence. This is called **Hallucination** (Ảo giác).

* **Rule of Thumb**: Never trust critical data from AI without verifying. Treat its output as a draft that requires your expert review.`,
        vi: `### Hiểu về Trí tuệ Nhân tạo Tạo sinh
Các mô hình Trí tuệ Nhân tạo (AI) như ChatGPT, Claude, hay Gemini không phải là một "siêu trí tuệ" hiểu thế giới theo cách của con người. Về bản chất, chúng là các hệ thống dự đoán văn bản cực kỳ tiên tiến.

Hãy hình dung AI giống như một **thực tập sinh ảo cực kỳ chăm đọc** - người đã đọc gần như toàn bộ kho tàng kiến thức trên internet, nhưng **hoàn toàn không có ngữ cảnh** về bạn, về công ty của bạn, hay về dự án cụ thể bạn đang thực hiện.

#### Cơ chế hoạt động: Dự đoán từ tiếp theo
AI tạo ra văn bản bằng cách dự đoán từ (hoặc ký tự - "token") tiếp theo hợp lý nhất dựa trên những gì bạn viết (câu lệnh - prompt) và dữ liệu huấn luyện của nó. Nó không tra cứu cơ sở dữ liệu tĩnh giống như công cụ tìm kiếm thông thường trừ khi được yêu cầu tìm kiếm web.

#### Bẫy "Ảo giác" (Hallucination)
Vì AI luôn cố gắng hỗ trợ người dùng và hoàn thiện văn bản một cách logic nhất, đôi khi nó có thể tự tin bịa ra các dữ kiện, con số, hoặc công thức Excel sai lệch hoàn toàn. Hiện tượng này được gọi là **Ảo giác** (Hallucination).

* **Nguyên tắc cốt lõi**: Không bao giờ tin tưởng hoàn toàn vào các số liệu quan trọng từ AI mà không kiểm chứng. Hãy xem câu trả lời của AI là bản nháp cần có sự rà soát từ chuyên môn của bạn.`
      }
    },
    {
      id: "structured-prompting",
      title: {
        en: "2. Crafting Your First Structured Prompt",
        vi: "2. Xây dựng câu lệnh đầu tiên của bạn"
      },
      content: {
        en: `### The Anatomy of an Effective Prompt
To get high-quality answers from any AI, you need to provide structure. A good prompt is like a clear project brief.

Use the **R-C-T-F** framework to write your prompts:
- **Role (Vai trò)**: Who should the AI act as? (e.g., Senior Architect, Excel Expert)
- **Context (Ngữ cảnh)**: What is the background story?
- **Task (Nhiệm vụ)**: What exactly do you want the AI to do?
- **Format / Constraints (Định dạng & Ràng buộc)**: How should the result look? (e.g., table, bullet points, tone of voice)

#### Comparison of Prompt Quality:

* **Vague Prompt (Dở)**:
\`\`\`text
Write an email to a client explaining a delay.
\`\`\`
*AI Response will be generic, verbose, and likely won't fit your business tone.*

* **Structured Prompt (Tốt)**:
\`\`\`text
Role: Act as a Senior Project Manager at an architecture firm.
Context: We are designing a residential condo project in Ho Chi Minh City. The structural drawings are delayed by 5 days due to coordinate checks.
Task: Write a professional, polite email to the Client Director.
Constraints: Keep the email under 150 words. Do not use overly defensive language. Suggest a concrete catch-up plan.
\`\`\`
*AI Response will be direct, professional, and ready to send with minimal editing.*`,
        vi: `### Cấu trúc của một Câu lệnh Hiệu quả
Để nhận được câu trả lời chất lượng cao từ bất kỳ mô hình AI nào, bạn cần cung cấp một cấu trúc rõ ràng. Một câu lệnh tốt giống như một bản mô tả công việc (brief) rõ ràng cho nhân viên.

Hãy áp dụng khung sườn **R-C-T-F** khi viết prompt:
- **Role (Vai trò)**: AI nên đóng vai là ai? (Ví dụ: Kiến trúc sư trưởng, Chuyên gia Excel)
- **Context (Ngữ cảnh)**: Bối cảnh hoặc thông tin nền là gì?
- **Task (Nhiệm vụ)**: Chính xác bạn muốn AI làm gì?
- **Format / Constraints (Định dạng & Ràng buộc)**: Kết quả trông như thế nào? (Ví dụ: dạng bảng, gạch đầu dòng, giới hạn số từ)

#### So sánh chất lượng Câu lệnh:

* **Câu lệnh mơ hồ (Dở)**:
\`\`\`text
Viết email gửi khách hàng giải thích việc chậm tiến độ.
\`\`\`
*Kết quả từ AI sẽ chung chung, dài dòng và thường không phù hợp với văn phong công việc thực tế.*

* **Câu lệnh có cấu trúc (Tốt)**:
\`\`\`text
Vai trò: Hãy đóng vai là Quản lý dự án cấp cao tại công ty kiến trúc.
Ngữ cảnh: Chúng tôi đang thực hiện thiết kế dự án căn hộ cao cấp tại TP.HCM. Hồ sơ thiết kế kết cấu bị chậm 5 ngày do đang rà soát lại tọa độ trục.
Nhiệm vụ: Viết một email chuyên nghiệp và lịch sự gửi đến Giám đốc dự án phía Chủ đầu tư.
Ràng buộc: Viết dưới 150 từ, văn phong đĩnh đạc, không ngụy biện đổ lỗi. Đề xuất kế hoạch bù tiến độ cụ thể.
\`\`\`
*Kết quả từ AI sẽ đi thẳng vào trọng tâm, chuyên nghiệp và có thể sử dụng ngay lập tức với rất ít chỉnh sửa.*`
      }
    },
    {
      id: "refinement-iteration",
      title: {
        en: "3. The Power of Refinement & Iteration",
        vi: "3. Sức mạnh của việc tinh chỉnh & Hội thoại liên tục"
      },
      content: {
        en: `### AI is a Conversation, Not a Search Engine
Many beginners give up on AI because the very first answer wasn't perfect. Realize that using AI is an **iterative dialogue**. You should chat with it to shape the output.

#### Interactive Techniques:

#### 1. The Multi-Turn Refinement
If the AI output is too long, ask it to shorten:
\`\`\`text
Make the third paragraph more concise and rewrite it using bullet points.
\`\`\`
If the tone is wrong, correct it:
\`\`\`text
This sounds too casual. Rewrite it to sound more formal and objective.
\`\`\`

#### 2. Few-Shot Prompting (Providing Examples)
The easiest way to teach AI your preferred style is to show it an example.
\`\`\`text
Here is an example of how we format site meeting minutes:
[Paste your example here]

Now, format the raw notes below in the exact same style:
[Paste your raw notes here]
\`\`\`

#### 3. Ask AI to Ask You Questions
Before giving a complex task, let the AI gather context:
\`\`\`text
I want to write a project proposal. Before you start writing, ask me 3 clarifying questions about the scope, target audience, and key deliverables.
\`\`\``,
        vi: `### AI là một cuộc hội thoại, không phải công cụ tìm kiếm
Nhiều người mới bắt đầu dễ nản lòng vì câu trả lời đầu tiên của AI chưa hoàn hảo. Thực tế, làm việc với AI là một **quá trình đối thoại lặp đi lặp lại**. Bạn nên trò chuyện để mài giũa kết quả đầu ra.

#### Các kỹ thuật tương tác hiệu quả:

#### 1. Tinh chỉnh nhiều lượt (Multi-Turn)
Nếu câu trả lời của AI quá dài, hãy yêu cầu nó rút gọn:
\`\`\`text
Hãy rút ngắn đoạn thứ ba và trình bày lại dưới dạng các gạch đầu dòng.
\`\`\`
Nếu tông giọng chưa phù hợp, hãy yêu cầu điều chỉnh:
\`\`\`text
Văn phong này hơi suồng sã. Hãy viết lại trang trọng và khách quan hơn.
\`\`\`

#### 2. Cung cấp ví dụ mẫu (Few-Shot Prompting)
Cách nhanh nhất để AI hiểu phong cách làm việc của bạn là cho nó xem một ví dụ thực tế.
\`\`\`text
Đây là ví dụ mẫu về cách chúng tôi tóm tắt biên bản họp công trường:
[Dán mẫu của bạn vào đây]

Bây giờ, hãy tóm tắt nội dung ghi chú thô dưới đây theo đúng phong cách và định dạng trên:
[Dán ghi chú thô của bạn vào đây]
\`\`\`

#### 3. Yêu cầu AI hỏi lại bạn trước khi làm
Đối với các nhiệm vụ phức tạp, hãy để AI chủ động khai thác thông tin:
\`\`\`text
Tôi muốn viết một đề xuất dự án. Trước khi bắt đầu viết, hãy đặt cho tôi 3 câu hỏi làm rõ về phạm vi dự án, đối tượng mục tiêu và các sản phẩm bàn giao chính.
\`\`\``
      }
    },
    {
      id: "safety-compliance",
      title: {
        en: "4. AI Safety & Corporate Guidelines",
        vi: "4. An toàn dữ liệu & Quy định của doanh nghiệp"
      },
      content: {
        en: `### Protecting Corporate Data
While AI tools make us incredibly productive, we must protect company secrets, client files, and personal data.

#### The Golden Rule of Data Privacy:
Never paste confidential, proprietary, or personally identifiable information (PII) into public AI platforms.

#### Critical Do's and Don'ts:

* **DO NOT** upload:
  - Confidential design drawings or tender pricing documents.
  - Client contracts, private emails, or contact databases.
  - Proprietary software code or internal server credentials.

* **DO**:
  - Generalize your data: Instead of pasting "Project Landmark 81 owned by Vingroup has a budget surplus of $2M", write "A large high-rise tower project has a budget surplus of $2M".
  - Turn off chat history training if your platform allows it (e.g., standard ChatGPT history controls).
  - Use corporate/enterprise accounts where data privacy agreements are explicitly signed.

#### final-check: The "Reviewer" Role
Always remember: **You are the author**. Any email sent, code run, or report generated with the help of AI is **your professional responsibility**. Double-check for accuracy, logic, and tone before hitting send.`,
        vi: `### Bảo vệ dữ liệu của doanh nghiệp
Mặc dù AI giúp nâng cao năng suất đáng kể, việc bảo vệ bí mật kinh doanh, tài liệu dự án của khách hàng và thông tin cá nhân là bắt buộc.

#### Nguyên tắc vàng về bảo mật dữ liệu:
Không bao giờ sao chép và dán thông tin mật, tài liệu nội bộ, hoặc thông tin cá nhân của khách hàng/đồng nghiệp vào các nền tảng AI công cộng.

#### Những việc nên và KHÔNG NÊN làm:

* **KHÔNG ĐƯỢC TẢI LÊN (DO NOT):**
  - Bản vẽ thiết kế chưa công bố hoặc tài liệu giá thầu bảo mật.
  - Hợp đồng với đối tác, email nội bộ chứa thông tin nhạy cảm.
  - Mã nguồn lập trình độc quyền của công ty hoặc thông tin đăng nhập hệ thống.

* **NÊN LÀM (DO):**
  - Khái quát hóa dữ liệu: Thay vì viết "Dự án Landmark 81 của Vingroup đang dư ngân sách 2 triệu USD", hãy đổi thành "Một dự án tòa nhà cao tầng quy mô lớn đang có số dư ngân sách 2 triệu USD".
  - Tắt tính năng huấn luyện lịch sử chat nếu nền tảng hỗ trợ (ví dụ cài đặt quyền riêng tư trong ChatGPT/Claude).
  - Sử dụng tài khoản doanh nghiệp (Enterprise/Workspace) được công ty cung cấp vì các tài khoản này thường có cam kết bảo vệ dữ liệu nghiêm ngặt hơn.

#### Kiểm tra cuối cùng: Vai trò "Người phê duyệt"
Luôn nhớ rằng: **Bạn là tác giả cuối cùng**. Mọi email được gửi đi, mọi đoạn code được chạy, hay mọi báo cáo được lập dưới sự hỗ trợ của AI đều là **trách nhiệm chuyên môn của chính bạn**. Hãy luôn kiểm tra tính chính xác, logic và văn phong trước khi sử dụng.`
      }
    },
    {
      id: "choosing-models",
      title: {
        en: "5. Selecting the Right AI Model",
        vi: "5. Hướng dẫn chọn và sử dụng các mô hình AI"
      },
      content: {
        en: `### The AI Landscape: Understanding Your Options
We have several state-of-the-art AI models available for our team. Choosing the right tool for the right job saves time and yields better results.

Our enterprise panel offers:
1. **Anthropic Claude 4.6 Sonnet**: The developer and writer favorite. Outstanding at coding (Python, Revit API, web), structured logic, and long reports.
2. **OpenAI GPT-5.4**: The highly creative generalist. Excellent for brainstorming, drafting marketing content, and highly complex logic tasks.
3. **Google Gemini 3.5 Flash & Gemini 3.1 Pro**: The context king. Has a massive context window, perfect for reading entire project folders, huge PDFs (hundreds of pages), and web research.
4. **DeepSeek V4 Pro**: Extremely cost-efficient and high-performance reasoning model. Superb at math, code debugging, and step-by-step logic.
5. **Qwen 3.6 Flash & Plus**: Ultra-fast and highly competent in bilingual/multilingual contexts (especially English-Vietnamese, Chinese-Vietnamese translation).
6. **xAI Grok 4.3**: Features real-time search capabilities. Perfect if you need up-to-the-minute news, trends, or recent tech releases.
7. **Moonshot AI Kimi K2.6**: Highly specialized in long-context document parsing, especially in reading and summarizing large Vietnamese text files and tables.

---

### Selection Cheat Sheet: What Model to Use When?

| Goal / Task | Recommended Model | Why? |
| :--- | :--- | :--- |
| **Writing Code / Debugging** | **Claude 4.6 Sonnet** / **DeepSeek V4 Pro** | They understand system architecture, Revit API constraints, and syntax errors best. |
| **Analyzing Large Documents** | **Gemini 3.1 Pro** / **Kimi K2.6** | They can process massive PDFs (e.g. 500-page Fire Codes) without forgetting details. |
| **Real-time Info & Trends** | **Grok 4.3** / **Gemini** | They have live access to the web and social feeds for recent news. |
| **Bilingual Translation** | **Qwen 3.6 Plus** / **Claude** | Excellent handling of local terms and translation flow. |
| **Fast Everyday Tasks** | **Qwen 3.6 Flash** / **Gemini 3.5 Flash** | Extremely fast response times for quick proofreading and drafts. |

---

### When to Switch Models (Pivot Strategy)
If you are chatting with one model and get stuck:
- **Case 1: "Code Loop"**: If Qwen or Gemini keeps generating code that fails, copy the error and code into **Claude Sonnet** or **DeepSeek Pro** for a fresh perspective.
- **Case 2: "Document Forgetfulness"**: If a model starts losing track of details from your uploaded files, switch to **Gemini Pro** or **Kimi** which are designed for huge files.
- **Case 3: "Stale Knowledge"**: If a model tells you it doesn't know about a tech release from last month, switch to **Grok 4.3** with real-time search enabled.`,
        vi: `### Bức tranh công nghệ AI: Lựa chọn công cụ phù hợp
Tại doanh nghiệp, chúng ta được trang bị nhiều mô hình AI tiên tiến nhất hiện nay. Việc chọn đúng mô hình cho từng tác vụ không chỉ giúp tiết kiệm thời gian mà còn mang lại kết quả tối ưu nhất.

Hệ thống của chúng ta tích hợp sẵn các mô hình sau:
1. **Anthropic Claude 4.6 Sonnet**: Sự lựa chọn hàng đầu cho lập trình và viết tài liệu. Cực kỳ mạnh về viết code (Python, Revit API, Web), phân tích logic chặt chẽ và soạn thảo văn bản chuyên môn sâu.
2. **OpenAI GPT-5.4**: Trợ lý đa năng, sáng tạo vượt trội. Rất tốt cho việc lên ý tưởng (brainstorming), viết nội dung marketing và giải quyết các bài toán logic phức tạp.
3. **Google Gemini 3.5 Flash & Gemini 3.1 Pro**: Vua của ngữ cảnh rộng. Có khả năng đọc hiểu hàng triệu từ, cực kỳ thích hợp khi tải lên cả thư mục dự án, tài liệu PDF dài hàng trăm trang và tìm kiếm thông tin trên Web.
4. **DeepSeek V4 Pro**: Mô hình suy luận hiệu năng cao với chi phí tối ưu. Rất giỏi toán học, gỡ lỗi lập trình (debugging) và tư duy suy luận từng bước.
5. **Qwen 3.6 Flash & Plus**: Tốc độ xử lý siêu nhanh, hiểu rất rõ ngữ cảnh song ngữ (đặc biệt là dịch thuật Anh-Việt, Trung-Việt).
6. **xAI Grok 4.3**: Tích hợp dữ liệu thời gian thực. Thích hợp nhất khi cần tra cứu các tin tức nóng hổi, xu hướng thị trường hoặc cập nhật kỹ thuật vừa ra mắt.
7. **Moonshot AI Kimi K2.6**: Chuyên gia xử lý tài liệu cực dài, đặc biệt tối ưu cho việc đọc hiểu, tóm tắt và trích xuất bảng biểu từ các văn bản tiếng Việt dung lượng lớn.

---

### Bảng tra cứu nhanh: Nên dùng AI nào?

| Mục tiêu / Tác vụ | Mô hình khuyên dùng | Lý do |
| :--- | :--- | :--- |
| **Viết code / Gỡ lỗi** | **Claude 4.6 Sonnet** / **DeepSeek V4 Pro** | Hiểu sâu về cấu trúc hệ thống, Revit API và cú pháp lập trình chuẩn xác nhất. |
| **Đọc tài liệu siêu dài** | **Gemini 3.1 Pro** / **Kimi K2.6** | Đọc được các file PDF hàng trăm trang (như Quy chuẩn PCCC) mà không bị "quên" chi tiết. |
| **Tra cứu tin tức mới** | **Grok 4.3** / **Gemini** | Kết nối internet thời gian thực để cập nhật các sự kiện vừa diễn ra. |
| **Dịch thuật song ngữ** | **Qwen 3.6 Plus** / **Claude** | Chuyển ngữ mượt mượt mà, giữ đúng thuật ngữ chuyên ngành và văn phong tự nhiên. |
| **Tác vụ nhanh thường nhật**| **Qwen 3.6 Flash** / **Gemini 3.5 Flash** | Phản hồi siêu tốc, thích hợp để sửa lỗi chính tả, viết mail ngắn. |

---

### Khi nào nên đổi mô hình? (Chiến thuật chuyển hướng)
Nếu bạn đang trò chuyện với một mô hình mà kết quả bị bế tắc:
- **Trường hợp 1: Vòng lặp lỗi code**: Nếu Qwen hoặc Gemini viết code chạy bị lỗi và sửa đi sửa lại vẫn sai, hãy copy đoạn code đó và mã lỗi sang **Claude Sonnet** hoặc **DeepSeek Pro**.
- **Trường hợp 2: Quên tài liệu**: Nếu một mô hình bắt đầu nhầm lẫn hoặc quên các thông tin trong file PDF bạn đã tải lên trước đó, hãy chuyển sang **Gemini Pro** hoặc **Kimi**.
- **Trường hợp 3: Kiến thức cũ**: Nếu mô hình báo rằng nó không biết về một sự kiện mới xảy ra tháng trước, hãy chuyển sang dùng **Grok 4.3** để tìm kiếm trực tiếp trên Web.`
      }
    }
  ]
};
