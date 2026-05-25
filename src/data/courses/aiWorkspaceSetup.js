export const aiWorkspaceSetup = {
  id: "ai-workspace-setup",
  categoryId: "fundamentals",
  title: {
    en: "AI Workspace & Settings Setup",
    vi: "Cài đặt & Sử dụng công cụ AI"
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
    en: "Learn how to use AI tools effectively: uploading files, enabling web search, customizing your system instructions, and setting up projects.",
    vi: "Học cách sử dụng công cụ AI: tải lên tài liệu, kích hoạt tìm kiếm mạng, cấu hình cá nhân hóa và quản lý dự án."
  },
  lessons: [
    {
      id: "file-uploads",
      title: {
        en: "1. File Uploads & Document Analysis",
        vi: "1. Tải file & Phân tích tài liệu"
      },
      content: {
        en: `### Leveraging File Attachments
Modern AI interfaces allow you to attach files like PDFs, Word documents, Excel spreadsheets, and images directly into the chat. This provides the AI with the exact context it needs.

#### Best File Formats for AI:
- **Text Documents (PDF, DOCX, TXT)**: Best if the PDF contains selectable text (OCR-ed). Avoid scanned PDFs that are just images, as the AI might fail to read them or make OCR errors.
- **Spreadsheets (CSV, XLSX)**: Keep sheets clean. Remove empty rows, merged cells, and complex formatting before uploading.
- **Images (PNG, JPG)**: Great for scanning handwritten whiteboard notes, sketches, or error screenshots.

#### Mẹo nhỏ cho dữ liệu số (Excel/CSV):
When uploading spreadsheets, **explicitly instruct the AI to use its Python environment** to read the data. Do not ask it to "read and calculate manually" because it will hallucinate row values.
* *Example prompt*: "Analyze the attached Excel sheet using your Python environment. Calculate the total variation cost for subcontractor John."`,
        vi: `### Khai thác tính năng đính kèm tệp tin
Giao diện AI hiện đại cho phép bạn đính kèm trực tiếp các tệp tin như PDF, Word, Excel và hình ảnh vào khung chat. Điều này cung cấp cho AI ngữ cảnh chính xác nhất để xử lý.

#### Định dạng tệp tin tối ưu cho AI:
- **Văn bản (PDF, DOCX, TXT)**: Tốt nhất là các file PDF có thể bôi đen/sao chép chữ được (đã chạy OCR). Tránh các file PDF scan dạng ảnh thô vì AI dễ nhận diện sai chữ.
- **Bảng tính (CSV, XLSX)**: Hãy dọn dẹp bảng tính sạch sẽ. Xóa các hàng trống, các ô gộp (merged cells) và các định dạng quá phức tạp trước khi tải lên.
- **Hình ảnh (PNG, JPG)**: Rất hữu ích để AI đọc các ghi chú viết tay trên bảng trắng, phác thảo thiết kế thô hoặc ảnh chụp màn hình bị báo lỗi.

#### Mẹo nhỏ cho dữ liệu số (Excel/CSV):
Khi tải lên các bảng tính, **hãy yêu cầu rõ AI sử dụng môi trường Python** để phân tích dữ liệu. Đừng để nó "đọc và tính toán thủ công" vì nó sẽ dễ nhìn lệch hàng và tính sai.
* *Prompt mẫu*: "Hãy dùng môi trường Python để phân tích file Excel đính kèm. Tính tổng chi phí phát sinh của nhà thầu John."`
      }
    },
    {
      id: "web-search-python",
      title: {
        en: "2. Web Search & Advanced Data Analysis (Python)",
        vi: "2. Sử dụng Tìm kiếm Web & Phân tích dữ liệu bằng Python"
      },
      content: {
        en: `### Activating AI Built-in Tools
Standard AI chat has a knowledge cutoff (e.g. they only know things up to a certain date). To overcome this, use built-in tools.

#### 1. Web Search (Tìm kiếm mạng)
Enable Web Search when you need:
- **Up-to-date information**: Recent building codes, material prices, or software updates.
- **Verification**: Cross-checking facts online.
* *Mẹo*: Instruct the AI to cite sources with links to ensure you can verify the information yourself.

#### 2. Advanced Data Analysis (Chạy Code Python)
When you ask for math, charts, or heavy calculations, look for a small status indicator like **"Analyzing"** or **"Running Code"** in the response.
- **Why it matters**: AI models are bad at mental math. When this tool is active, the AI writes a Python script, runs it in a secure sandbox, and returns the exact math result.
- **How to trigger it**: Simply ask the AI: "Write a script to calculate this..." or "Plot a bar chart of the variation costs listed in the table."`,
        vi: `### Kích hoạt các công cụ tích hợp của AI
Đoạn chat thông thường của AI bị giới hạn bởi thời điểm cập nhật dữ liệu. Để vượt qua giới hạn này, hãy sử dụng các công cụ tích hợp đi kèm.

#### 1. Tìm kiếm Web (Web Search)
Hãy bật tính năng Tìm kiếm Web khi bạn cần:
- **Thông tin mới nhất**: Các quy chuẩn xây dựng vừa ban hành, giá vật liệu hiện tại, hoặc các bản cập nhật phần mềm mới nhất.
- **Xác minh thông tin**: Đối chiếu nhanh các dữ kiện thực tế trực tuyến.
* *Mẹo*: Yêu cầu AI dẫn nguồn link trang web cụ thể để bạn tự kiểm chứng lại khi cần.

#### 2. Phân tích Dữ liệu Nâng cao (Chạy Code Python)
Khi bạn yêu cầu làm toán, vẽ biểu đồ hoặc tính toán phức tạp, hãy quan sát trạng thái **"Analyzing"** hoặc **"Running Code"** trong câu trả lời của AI.
- **Tầm quan trọng**: AI rất yếu khi tính nhẩm. Khi công cụ này hoạt động, AI sẽ tự viết một đoạn mã Python, chạy nó trong một môi trường an toàn và trả về kết quả số học chính xác tuyệt đối.
- **Cách kích hoạt**: Rất đơn giản, hãy ra lệnh: "Viết mã Python để tính..." hoặc "Vẽ biểu đồ cột thể hiện chi phí phát sinh từ bảng dữ liệu trên."`
      }
    },
    {
      id: "custom-instructions",
      title: {
        en: "3. Custom Instructions & Personalization",
        vi: "3. Cá nhân hóa AI bằng Custom Instructions"
      },
      content: {
        en: `### Avoid Repeating Yourself
If you find yourself starting every chat with "I am an architect at ONG&ONG, please write in Vietnamese...", you should use the **Custom Instructions** (ChatGPT) or **System Prompt** settings.

This feature saves a global instruction profile that is automatically appended to every new chat session you start.

#### How to configure:
In your AI profile settings, you will find two main prompts:
1. **Who are you? (Context)**: Tell the AI about your professional role.
2. **How do you want the AI to respond? (Response Style)**: Specify tone, formatting, and constraints.

#### Sample Configuration for ONG&ONG Staff:

* **Context setting**:
\`\`\`text
I am a Project Engineer at ONG&ONG/Rankine & Hill. I manage structural and civil engineering design projects in Southeast Asia.
\`\`\`

* **Response Style setting**:
\`\`\`text
- Response language: Default to Vietnamese unless English is requested.
- Tone: Professional, technical, concise.
- Formatting: Use markdown tables for list comparison. Always separate calculations step-by-step.
- Safety: If you don't know a fact or building clause, state it clearly. Do not make up reference codes.
\`\`\``,
        vi: `### Tránh việc lặp lại câu lệnh vai trò
Nếu mỗi khi mở chat mới, bạn đều phải viết: "Tôi là kiến trúc sư tại ONG&ONG, hãy trả lời bằng tiếng Việt...", bạn nên dùng tính năng **Custom Instructions** (trong ChatGPT), **System Prompt** (trong Claude) hoặc **Gems** (trong Gemini).

Tính năng này lưu lại một cấu hình cố định và tự động áp dụng vào đầu mỗi đoạn chat mới mà bạn không cần phải gõ lại.

#### Cách thiết lập:
Trong phần cài đặt tài khoản AI, bạn sẽ thấy hai khung thông tin chính:
1. **Bạn là ai? (Context)**: Cung cấp thông tin nghề nghiệp của bạn.
2. **Bạn muốn AI trả lời thế nào? (Response Style)**: Quy định tông giọng, định dạng và các ràng buộc.

#### Cấu hình mẫu đề xuất cho nhân sự ONG&ONG:

* **Khung thông tin cá nhân (Context)**:
\`\`\`text
Tôi là Kỹ sư dự án tại ONG&ONG / Rankine & Hill. Tôi quản lý và thiết kế các dự án kỹ thuật xây dựng tại khu vực Đông Nam Á.
\`\`\`

* **Khung quy định câu trả lời (Response Style)**:
\`\`\`text
- Ngôn ngữ: Mặc định trả lời bằng tiếng Việt (trừ khi tôi yêu cầu viết bằng tiếng Anh).
- Tông giọng: Chuyên nghiệp, kỹ thuật, đi thẳng vào vấn đề, ngắn gọn.
- Định dạng: Sử dụng bảng markdown khi so sánh danh sách. Luôn trình bày các phép tính từng bước rõ ràng.
- Ràng buộc an toàn: Nếu không chắc chắn về một quy chuẩn hoặc con số, hãy báo là bạn không biết. Không được tự bịa ra mã quy chuẩn xây dựng.
\`\`\``
      }
    },
    {
      id: "claude-projects-gpts",
      title: {
        en: "4. Claude Projects & Custom GPTs",
        vi: "4. Quản lý dự án với Claude Projects & Custom GPTs"
      },
      content: {
        en: `### Setting Up Dedicated Workspaces
When working on a specific long-term project (e.g. a hospital project with unique design standards), standard chats get cluttered and forget details. Use **Claude Projects** or **Custom GPTs**.

A Project allows you to bundle specific documents and custom prompts into a standalone workspace.

#### How to build a project workspace:
1. **Create a Project**: Click "New Project" in Claude or "Explore GPTs -> Create" in ChatGPT.
2. **Upload Knowledge Files**: Add relevant reference documents.
   - *Example*: Company layout templates, specific project specifications, material libraries.
3. **Set Project Instructions**: Write a system prompt that dictates the project rules.
   - *Example*: "You are the dedicated assistant for the Da Lat Eco-Resort Project. Always reference the building height limits of 12m from the attached local masterplan."

#### Benefits:
- **Long-term Memory**: The AI remembers the project rules and templates across multiple chat sessions.
- **Consistency**: All generated documents, emails, and code snippets use the exact same template and terminology.`,
        vi: `### Thiết lập không gian làm việc chuyên biệt
Khi bạn làm việc dài hạn cho một dự án cụ thể (ví dụ: dự án bệnh viện với hàng loạt tiêu chuẩn thiết kế riêng), các đoạn chat thông thường sẽ nhanh chóng bị quá tải và quên thông tin. Hãy dùng **Claude Projects** hoặc **Custom GPTs**.

Một Project (Dự án) cho phép bạn gom nhóm các tài liệu và câu lệnh cấu hình riêng vào một không gian làm việc độc lập.

#### Quy trình xây dựng không gian làm việc dự án:
1. **Tạo Dự án**: Nhấp chọn "New Project" trong Claude hoặc "Create a GPT" trong ChatGPT.
2. **Tải lên Tài liệu Tri thức (Knowledge)**: Đính kèm các tài liệu tham chiếu cốt lõi.
   - *Ví dụ*: Bản vẽ CAD tham khảo dạng PDF, quy chuẩn kỹ thuật cụ thể của dự án, danh mục vật liệu tiêu chuẩn của công ty.
3. **Thiết lập hướng dẫn dự án (Instructions)**: Viết câu lệnh định hình riêng cho không gian đó.
   - *Ví dụ*: "Bạn là trợ lý ảo chuyên trách Dự án Resort Sinh thái Đà Lạt. Luôn đối chiếu giới hạn chiều cao công trình 12m quy định trong file quy hoạch phân khu đính kèm."

#### Lợi ích vượt trội:
- **Trí nhớ dài hạn**: AI ghi nhớ toàn bộ tiêu chuẩn và tệp tri thức dự án qua nhiều ngày làm việc khác nhau mà không bị trôi thông tin.
- **Tính nhất quán**: Mọi văn bản, email, hay kịch bản code được tạo ra đều sử dụng chung một bộ mẫu và thuật ngữ thống nhất.`
      }
    }
  ]
};
