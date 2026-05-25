export const claude102Lessons = [
    {
      id: "starting-interface",
      title: {
        en: "2.1. Starting the Chat & Interface Overview",
        vi: "2.1. Khởi đầu & Tổng quan giao diện Claude"
      },
      content: {
        en: `### Opening the Blank Page with a Partner

  Imagine sitting down in front of a blank screen. A large, complex project awaits you, and you don't know where to start:
- Opening a complex rebar schedule spreadsheet.
- Researching unfamiliar local building codes for a bidding project.
- Starting a design concept for a high-rise.

This blank page is the ultimate point of friction in knowledge work. Not because you lack ideas, but because turning an idea into a first draft requires a massive amount of manual, tedious tasks.

Now, imagine having an intelligent, patient partner next to you. You speak your messy thoughts out loud; your partner helps organize them. You write a rough draft; your partner refines it. When you get stuck, they help unlock your thinking.

This is the "aha" moment of working with Claude. To reach it, you need to learn to communicate not by "commanding a machine," but by "briefing an exceptionally capable colleague."

---

### Navigating the Claude.ai Interface

When you open \`claude.ai\` for the first time, you will see a clean, distraction-free environment:

\`\`\`text
┌─────────────────────────────────────────────────────────────┐
│  ┌──────────┐                                               │
│  │ SIDEBAR  │              CHAT AREA                        │
│  │          │                                               │
│  │ + New    │         [Responses appear here]               │
│  │   chat   │                                               │
│  │          │                                               │
│  │ Recent:  │                                               │
│  │ • chat 1 │                                               │
│  │ • chat 2 │                                               │
│  │          │                                               │
│  │ Projects │                                               │
│  │ Artifacts│                                               │
│  │          │         ┌──────────────────────────────┐      │
│  │ Settings │         │  [Type your prompt here]     │      │
│  │          │         │                              │      │
│  │          │         │  📎 Upload  🔧 Tools  🧠 ▼    │      │
│  └──────────┘         └─────────────────────────────┘      │
│                                   [Model: Sonnet 4.6]       │
└─────────────────────────────────────────────────────────────┘
\`\`\`

#### The Sidebar (Navigation Center)
- **+ New chat**: Start a completely fresh conversation and reset Claude's temporary memory.
- **Recent chats**: Access your history to resume past conversations.
- **Projects**: Specialized workspaces with persistent context and documents (detailed in Lesson 5).
- **Artifacts**: Dedicated space for viewing code, documents, or designs Claude has built for you (detailed in Lesson 6).
- **Settings**: Manage your profile, memory entries, custom styles, and billing details.

#### The Chat Area (Workplace)
- **Text Input**: Type your prompt or copy-paste text here.
- **📎 Attachment**: Upload spreadsheets, PDFs, code, or images.
- **🔧 Search & Tools**: Turn on web search or connectors like Google Drive, Notion, or Slack.
- **🧠 Extended thinking**: Toggle Claude's step-by-step reasoning logs (available in Sonnet and Opus).
- **Model selector**: Switch between models (Sonnet, Opus, and Haiku) depending on your needs.`,
        vi: `### Đối mặt với trang giấy trắng cùng một cộng sự

  Hãy tưởng tượng bạn đang nhìn vào một màn hình trống. Một dự án lớn, phức tạp đang chờ đợi và bạn không biết bắt đầu từ đâu:
- Mở một bảng thống kê cốt thép phức tạp.
- Tra cứu quy chuẩn/tiêu chuẩn xây dựng địa phương của một dự án đấu thầu.
- Khởi động phương án thiết kế ý tưởng cho một tòa nhà cao tầng.

Trang giấy trắng chính là điểm ma sát lớn nhất trong công việc tri thức. Không phải vì bạn thiếu ý tưởng, mà vì việc chuyển hóa một ý tưởng thô thành bản nháp đầu tiên đòi hỏi lượng công việc chân tay cực kỳ tốn thời gian.

Bây giờ, hãy hình dung bên cạnh bạn là một cộng sự thông minh, kiên nhẫn. Bạn nói ra những suy nghĩ lộn xộn; cộng sự giúp bạn hệ thống hóa. Bạn viết một bản nháp thô; cộng sự tinh chỉnh lại. Khi bạn bế tắc, cộng sự sẽ mở khóa tư duy cho bạn.

Đó chính là khoảnh khắc "aha" khi làm việc với Claude. Để đạt được điều đó, bạn cần học cách giao tiếp không phải là "ra lệnh cho máy tính", mà là "giao việc cho một đồng nghiệp có năng lực xuất sắc".

---

### Tìm hiểu giao diện Claude.ai

Khi mở \`claude.ai\` lần đầu, bạn sẽ thấy một giao diện cực kỳ sạch sẽ và tối giản:

\`\`\`text
┌─────────────────────────────────────────────────────────────┐
│  ┌──────────┐                                               │
│  │ SIDEBAR  │              CHAT AREA                        │
│  │          │                                               │
│  │ + New    │         [Phản hồi xuất hiện ở đây]            │
│  │   chat   │                                               │
│  │          │                                               │
│  │ Recent:  │                                               │
│  │ • chat 1 │                                               │
│  │ • chat 2 │                                               │
│  │          │                                               │
│  │ Projects │                                               │
│  │ Artifacts│                                               │
│  │          │         ┌──────────────────────────────┐      │
│  │ Settings │         │  [Bạn nhập câu lệnh ở đây]   │      │
│  │          │         │                              │      │
│  │          │         │  📎 Tệp đính kèm 🔧 Tools  🧠 ▼│      │
│  └──────────┘         └─────────────────────────────┘      │
│                                   [Model: Sonnet 4.6]       │
└─────────────────────────────────────────────────────────────┘
\`\`\`

#### Sidebar (Trung tâm điều hướng)
- **+ New chat**: Bắt đầu một cuộc trò chuyện hoàn toàn mới để xóa bộ nhớ tạm thời của Claude.
- **Recent chats**: Lịch sử trò chuyện gần đây, giúp bạn dễ dàng tiếp tục công việc cũ.
- **Projects**: Không gian làm việc chuyên biệt chứa các tài liệu cố định (chi tiết tại Bài 5).
- **Artifacts**: Khu vực hiển thị code, slide, sơ đồ hoặc tài liệu tương tác Claude đã tạo (chi tiết tại Bài 6).
- **Settings**: Nơi quản lý thông tin cá nhân, cài đặt bộ nhớ (Memory) và phong cách viết (Styles).

#### Chat Area (Không gian làm việc chính)
- **Khung nhập liệu**: Nơi bạn viết câu lệnh (prompt) hoặc dán văn bản.
- **📎 Đính kèm (Clip)**: Nơi tải lên Excel, PDF, code hoặc hình ảnh.
- **🔧 Search & Tools**: Nơi kích hoạt tính năng tìm kiếm Web hoặc liên kết Google Drive, Notion, Slack.
- **🧠 Extended thinking**: Nút bật chế độ suy luận từng bước chi tiết (có trên Sonnet và Opus).
- **Model selector**: Chọn mô hình sử dụng (Sonnet, Opus hoặc Haiku) phù hợp với nhu cầu.`
      },
      slides: {
        en: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 2.1</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Starting Your First Conversation</h2>
             <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Break the blank page barrier by treat Claude as your virtual colleague.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">The Blank Page Friction</h3>
             <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Drafting, researching, and organizing are the biggest hurdles. Claude handles the manual load, letting you focus on direction.</p>
             <div class="grid grid-cols-3 gap-3 pt-2 text-center text-slate-700">
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-lg">✍️</span>
                 <h4 class="text-xs font-bold mt-1">Drafting</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">Draft structural calculation reports or RFIs from raw notes.</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-lg">🔍</span>
                 <h4 class="text-xs font-bold mt-1">Researching</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">Synthesize building codes and structural standards.</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-lg">📊</span>
                 <h4 class="text-xs font-bold mt-1">Organizing</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">Parse rebar weight schedules or structural member tables.</p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Claude.ai Interface Highlights</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
                 <h4 class="font-bold text-amber-800">Sidebar (Management)</h4>
                 <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-600 text-[11px] md:text-xs">
                   <li><strong>New Chat</strong> starts fresh</li>
                   <li><strong>Recent</strong> resumes history</li>
                   <li><strong>Projects</strong> holds context files</li>
                   <li><strong>Artifacts</strong> views code/designs</li>
                 </ul>
               </div>
               <div class="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                 <h4 class="font-bold text-blue-800">Chat Area (Execution)</h4>
                 <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-600 text-[11px] md:text-xs">
                   <li><strong>📎 Attachment</strong> for file/image uploads</li>
                   <li><strong>🔧 Tools</strong> for web search & app integrations</li>
                   <li><strong>🧠 Extended Thinking</strong> for step-by-step reasoning</li>
                   <li><strong>Model Selection</strong> for Sonnet/Opus/Haiku</li>
                 </ul>
               </div>
             </div>
           </div>`
        ],
        vi: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 2.1</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Khởi đầu cuộc hội thoại đầu tiên</h2>
             <p class="text-slate-500 max-w-md mx-auto font-light text-sm md:text-base">Mở khóa trang giấy trắng bằng cách làm việc với Claude như một cộng sự đắc lực.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Rào cản trang giấy trắng</h3>
             <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Viết nháp, nghiên cứu và tổ chức thông tin là những điểm mất thời gian nhất. Claude hỗ trợ giải quyết phần việc chân tay, giúp bạn tập trung vào định hướng chính.</p>
             <div class="grid grid-cols-3 gap-3 pt-2 text-center text-slate-700">
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-lg">✍️</span>
                 <h4 class="text-xs font-bold mt-1">Soạn thảo</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">Viết thuyết minh tính toán kết cấu hoặc RFI từ ghi chú thô.</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-lg">🔍</span>
                 <h4 class="text-xs font-bold mt-1">Nghiên cứu</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">Tra cứu, tổng hợp các tiêu chuẩn và quy chuẩn xây dựng.</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-lg">📊</span>
                 <h4 class="text-xs font-bold mt-1">Tổ chức</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">Trích xuất bảng thống kê cốt thép hoặc dầm cột thành bảng.</p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Các thành phần chính trên Giao diện</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
                 <h4 class="font-bold text-amber-800">Sidebar (Quản lý)</h4>
                 <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-600 text-[11px] md:text-xs">
                   <li><strong>New Chat</strong> làm sạch ngữ cảnh</li>
                   <li><strong>Recent</strong> xem lại lịch sử trò chuyện</li>
                   <li><strong>Projects</strong> chứa tài liệu cố định</li>
                   <li><strong>Artifacts</strong> quản lý code/slide đã tạo</li>
                 </ul>
               </div>
               <div class="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                 <h4 class="font-bold text-blue-800">Chat Area (Thực thi)</h4>
                 <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-600 text-[11px] md:text-xs">
                   <li><strong>📎 Attachment</strong> để đính kèm file, ảnh</li>
                   <li><strong>🔧 Tools</strong> bật web search & connectors</li>
                   <li><strong>🧠 Extended Thinking</strong> bật suy luận từng bước</li>
                   <li><strong>Chọn mô hình</strong> Sonnet, Opus hoặc Haiku</li>
                 </ul>
               </div>
             </div>
           </div>`
        ]
      }
    },
    {
      id: "writing-prompts-ctr",
      title: {
        en: "2.2. Writing Effective Prompts: The C-T-R Formula",
        vi: "2.2. Viết prompt hiệu quả: Công thức C-T-R"
      },
      content: {
        en: `### The Core Philosophy of Prompting

All interactions with Claude begin with a prompt. A great prompt is not magic—it is simply a clear project brief. 

The gold standard rule: **Talk to Claude like you would a smart, newly hired coworker—naturally, concisely, and conversationally.** There is no need for artificial code words or complex keyword hacks.

---

### The C-T-R Prompting Framework

To consistently get high-quality responses that you can use immediately, build your prompts using three elements:

\`\`\`text
┌────────────────────────────────────────────────────────┐
│                                                        │
│       CONTEXT     +      TASK       +      RULES       │
│     (Who you are,      (What exact       (Format, style│
│    the situation,     action should     length, constraints)│
│     your goal)        Claude take)                     │
│                                                        │
└────────────────────────────────────────────────────────┘
\`\`\`

#### 1. CONTEXT (Set the Stage)
Give Claude background information so it understands the stakes and target audience:
- What is your role or industry?
- Who is the final user/reader?
- What are the background constraints?

* *Weak Context*: "Write an email about a design delay."
* *Strong Context*: "I am a Senior Project Manager at an architecture firm. We are working on a commercial center project in Singapore. Our structural drawing submissions are delayed by 5 days because the team is resolving a grid line conflict."

#### 2. TASK (Define the Action)
Instruct Claude exactly what to execute, using clear action verbs (e.g., Draft, Compare, Extract, Analyze):
- What is the primary output?
- What should be included in the analysis?

* *Weak Task*: "Help me explain the issue."
* *Strong Task*: "Draft an email to the client's project director to notify them of this 5-day delay, explain the root cause clearly without sounding defensive, and outline our concrete recovery plan."

#### 3. RULES (Specify Constraints)
Ensure the style, tone, format, and boundaries match your exact requirements:
- What is the tone (e.g., empathetic, formal, concise)?
- What is the exact length or format (e.g., 2 paragraphs, a table, under 150 words)?
- Are there things Claude must avoid doing?

* *Weak Rules*: "Make it professional and polite."
* *Strong Rules*: "Keep it under 150 words. Tone should be professional, reassuring, and objective. Do not promise a specific makeup date yet, but state we will provide a revised schedule at the next weekly meeting. Write in English."

---

### Case Study: Evolving a Prompt

* **Level 1 (Poor)**:
  "Research sustainable concrete materials."
  *Outcome*: Claude outputs a general, encyclopedia-style page because it has no context.

* **Level 2 (Moderate)**:
  "Research sustainable concrete materials. I am a Structural Engineer preparing a design proposal. Identify options and structural properties."
  *Outcome*: Better, but Claude still guesses the format, code standards, and target applications.

* **Level 3 (Professional C-T-R)**:
  "I am a Senior Structural Engineer preparing a technical proposal for a sustainable high-rise building. Please research low-carbon concrete options (like fly ash, slag, or geopolymer concrete) available in the Southeast Asian market. Identify their compressive strength ranges, curing times, and CO2 reduction percentages compared to standard Portland cement (OPC). Output a structured comparison table with a summary of structural performance recommendations. Use web search with citations. Language: English."
  *Outcome*: A structured, citation-backed report that is ready to drop straight into your design proposal planning.

---

### The 4D Framework for AI Fluency

The C-T-R formula is built on the **4D Framework**, developed in collaboration with academic researchers:

- **Delegation**: Determining which tasks to give to AI and which require human judgment.
- **Description**: Communicating clearly with the AI (this is where C-T-R fits).
- **Discernment**: Critically evaluating the quality, accuracy, and compliance of the output.
- **Diligence**: Practicing responsible, transparent, and ethical AI usage.`,
        vi: `### Triết lý cốt lõi khi viết Prompt

Mọi tương tác với Claude bắt đầu bằng một câu lệnh (prompt). Một prompt tốt không phải là phép thuật — nó đơn giản là một bản mô tả công việc rõ ràng.

Nguyên tắc vàng: **Nói chuyện với Claude giống như nói chuyện với một đồng nghiệp mới thông minh — tự nhiên, ngắn gọn và có tính đối thoại.** Không cần dùng các từ khóa thần kỳ hay cú pháp lập trình phức tạp.

---

### Khung sườn Viết Prompt: C-T-R

Để nhận được câu trả lời chất lượng cao và dùng được ngay lập tức, hãy cấu trúc prompt của bạn theo công thức 3 phần sau:

\`\`\`text
┌────────────────────────────────────────────────────────┐
│                                                        │
│       CONTEXT     +      TASK       +      RULES       │
│     (Ngữ cảnh,         (Nhiệm vụ         (Định dạng,   │
│      vai trò,          cụ thể cần        tông giọng,   │
│      tình huống)        AI thực thi)     ràng buộc)    │
│                                                        │
└────────────────────────────────────────────────────────┘
\`\`\`

#### 1. CONTEXT (Ngữ cảnh - Set the stage)
Cung cấp cho Claude thông tin nền để AI hiểu bối cảnh và đối tượng mục tiêu:
- Vai trò của bạn hoặc lĩnh vực hoạt động là gì?
- Ai sẽ là người xem/đọc kết quả cuối cùng?
- Bối cảnh cụ thể nào dẫn đến yêu cầu này?

* *Ví dụ yếu*: "Viết email báo chậm tiến độ thiết kế."
* *Ví dụ mạnh*: "Tôi là Quản lý dự án cấp cao tại công ty kiến trúc. Chúng tôi đang thực hiện thiết kế dự án trung tâm thương mại tại Singapore. Hồ sơ thiết kế kết cấu đang bị chậm 5 ngày do đội kỹ thuật đang xử lý xung đột tọa độ trục."

#### 2. TASK (Nhiệm vụ - Define clearly)
Chỉ ra chính xác hành động bạn muốn Claude thực thi bằng các động từ cụ thể (ví dụ: Soạn thảo, So sánh, Trích xuất, Phân tích):
- Sản phẩm đầu ra chính là gì?
- Những nội dung cụ thể nào cần xuất hiện trong kết quả?

* *Ví dụ yếu*: "Giúp tôi giải thích vấn đề này."
* *Ví dụ mạnh*: "Hãy viết một email gửi cho Giám đốc dự án phía chủ đầu tư để thông báo về việc chậm tiến độ 5 ngày này, giải thích rõ nguyên nhân cốt lõi nhưng không biện hộ, và nêu hướng khắc phục."

#### 3. RULES (Ràng buộc - Specify constraints)
Định rõ văn phong, định dạng, độ dài và các giới hạn mà Claude phải tuân thủ:
- Tông giọng mong muốn là gì (ví dụ: lịch sự, trang trọng, đồng cảm, ngắn gọn)?
- Định dạng và độ dài chính xác ra sao (ví dụ: 2 đoạn văn, dạng bảng, dưới 150 từ)?
- Những điểm gì Claude tuyệt đối không được làm?

* *Ví dụ yếu*: "Viết lịch sự và chuyên nghiệp nhé."
* *Ví dụ mạnh*: "Độ dài dưới 150 từ. Tông giọng chuyên nghiệp, khách quan và mang tính trấn an. Không hứa mốc thời gian cụ thể bù tiến độ vào lúc này, chỉ ghi là sẽ cập nhật tiến độ chi tiết tại cuộc họp tuần tới. Viết bằng tiếng Anh."

---

### Ví dụ Thực tế: Quá trình Tinh chỉnh Prompt

* **Cấp độ 1 (Yếu)**:
  "Nghiên cứu các vật liệu bê tông bền vững."
  *Kết quả*: Claude đưa ra một bài viết chung chung như trang Wikipedia vì thiếu ngữ cảnh.

* **Cấp độ 2 (Khá hơn)**:
  "Nghiên cứu các vật liệu bê tông bền vững. Tôi là Kỹ sư kết cấu đang chuẩn bị đề xuất thiết kế. Hãy chỉ ra các phương án và đặc tính cơ lý."
  *Kết quả*: Kết quả tốt hơn nhưng Claude vẫn phải đoán định dạng, tiêu chuẩn áp dụng và ứng dụng mục tiêu.

* **Cấp độ 3 (Đầy đủ C-T-R)**:
  "Tôi là Kỹ sư kết cấu chính đang lập đề xuất kỹ thuật cho một tòa nhà cao tầng bền vững. Hãy nghiên cứu các giải pháp bê tông hàm lượng carbon thấp (như bê tông tro bay, bê tông xỉ lò cao, hoặc bê tông geopolymer) có sẵn tại thị trường Đông Nam Á. Xác định dải cường độ chịu nén, thời gian đông kết và tỷ lệ giảm phát thải CO2 so với bê tông xi măng Portland thông thường (OPC). Trình bày kết quả dưới dạng bảng so sánh kèm tóm tắt các khuyến nghị về hiệu năng kết cấu. Hãy tìm kiếm trên Web và dẫn nguồn cụ thể. Viết bằng tiếng Anh."
  *Kết quả*: Claude tạo ra một báo cáo có cấu trúc chặt chẽ, số liệu thực tế kèm nguồn dẫn, sẵn sàng để bạn sử dụng.

---

### Khung năng lực 4D Framework về AI Fluency

Công thức C-T-R là biểu hiện thực tế của kỹ năng giao tiếp trong khung 4D:

- **Delegation (Ủy thác)**: Xác định phần việc nào giao cho AI, phần việc nào con người giữ lại.
- **Description (Mô tả)**: Cách truyền đạt yêu cầu rõ ràng cho AI (chính là công thức C-T-R).
- **Discernment (Đánh giá)**: Khả năng phản biện, đánh giá tính chính xác và chất lượng của kết quả.
- **Diligence (Cần mẫn)**: Sử dụng AI một cách có trách nhiệm, minh bạch và an toàn.`
      },
      slides: {
        en: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 2.2</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Writing Effective Prompts</h2>
             <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Mastering the C-T-R Framework to brief Claude like an expert colleague.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">The C-T-R Prompting Formula</h3>
             <div class="grid grid-cols-3 gap-3 pt-2 text-slate-700 text-xs leading-normal">
               <div class="p-3.5 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">1. Context</h4>
                 <p class="text-[11px] text-slate-650 mt-1">Set the stage. State your role, project background, and final audience.</p>
               </div>
               <div class="p-3.5 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">2. Task</h4>
                 <p class="text-[11px] text-slate-650 mt-1">Define the action. Use verbs: write, compare, summarize, analyze, write script.</p>
               </div>
               <div class="p-3.5 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">3. Rules</h4>
                 <p class="text-[11px] text-slate-650 mt-1">Specify constraints. Set tone, formatting, length limits, language, or warnings.</p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">From Vague to Professional Prompt</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                 <h4 class="font-bold text-red-800">❌ Vague (Google Style)</h4>
                 <p class="text-[11px] text-slate-650 mt-2 font-mono bg-white/50 p-2 rounded border border-black/5">"Write an email about a project delay."</p>
                 <p class="text-[10px] text-red-700 mt-2 leading-relaxed">Returns a generic, wordy email that doesn't fit firm requirements or tone.</p>
               </div>
               <div class="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                 <h4 class="font-bold text-emerald-800">✅ Structured C-T-R</h4>
                 <p class="text-[11px] text-slate-650 mt-2 font-mono bg-white/50 p-2 rounded border border-black/5">"I'm PM at firm X. Structural drawings are late by 5 days. Write client email explaining cause. Keep under 150 words."</p>
                 <p class="text-[10px] text-emerald-700 mt-2 leading-relaxed">Returns a polished, direct email ready to review and send immediately.</p>
               </div>
             </div>
           </div>`
        ],
        vi: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 2.2</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Viết Prompt Hiệu Quả</h2>
             <p class="text-slate-500 max-w-md mx-auto font-light text-sm md:text-base">Làm chủ công thức C-T-R để giao việc cho Claude chuẩn xác như một chuyên gia.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Công thức Prompt C-T-R</h3>
             <div class="grid grid-cols-3 gap-3 pt-2 text-slate-700 text-xs leading-normal">
               <div class="p-3.5 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">1. Context (Ngữ cảnh)</h4>
                 <p class="text-[11px] text-slate-650 mt-1">Đặt bối cảnh. Cho biết vai trò của bạn, tình huống và đối tượng tiếp nhận.</p>
               </div>
               <div class="p-3.5 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">2. Task (Nhiệm vụ)</h4>
                 <p class="text-[11px] text-slate-650 mt-1">Định nghĩa hành động. Dùng động từ: soạn thảo, so sánh, tóm tắt, viết mã.</p>
               </div>
               <div class="p-3.5 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">3. Rules (Ràng buộc)</h4>
                 <p class="text-[11px] text-slate-650 mt-1">Thiết lập giới hạn. Định rõ định dạng, tông giọng, độ dài và các điểm cần tránh.</p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Từ Câu Lệnh Mơ Hồ → Có Cấu Trúc</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                 <h4 class="font-bold text-red-800">❌ Mơ hồ (Kiểu tìm Google)</h4>
                 <p class="text-[11px] text-slate-650 mt-2 font-mono bg-white/50 p-2 rounded border border-black/5">"Viết email báo chậm tiến độ thiết kế."</p>
                 <p class="text-[10px] text-red-700 mt-2 leading-relaxed">AI sẽ viết một email chung chung, dài dòng, không đúng bối cảnh thực tế của doanh nghiệp.</p>
               </div>
               <div class="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                 <h4 class="font-bold text-emerald-800">✅ Công thức C-T-R</h4>
                 <p class="text-[11px] text-slate-650 mt-2 font-mono bg-white/50 p-2 rounded border border-black/5">"Tôi là PM dự án X. Hồ sơ kết cấu trễ 5 ngày do lệch trục. Viết email báo chủ đầu tư. Giới hạn 150 từ."</p>
                 <p class="text-[10px] text-emerald-700 mt-2 leading-relaxed">AI sẽ tạo ra email đúng trọng tâm, văn phong chuyên nghiệp và có thể dùng được ngay.</p>
               </div>
             </div>
           </div>`
        ]
      }
    },
    {
      id: "adding-context",
      title: {
        en: "2.3. Adding Context: Files, Tools, & Selecting Models",
        vi: "2.3. Thêm ngữ cảnh: Tải tệp, Công cụ & Chọn mô hình"
      },
      content: {
        en: `### The Power of Uploading Files

Prompts are just the entry point. When you upload files, Claude gains direct access to your local data, guidelines, and style examples, making its output highly customized.

Claude parses text, structure, tables, and images.

#### Supported File Formats:
- **Text & Docs**: PDF, DOCX, TXT, MD (ideal for contracts, meeting minutes, company guidelines).
- **Spreadsheets**: CSV, XLSX (ideal for calculations, data reconciliation).
- **Images**: PNG, JPEG, GIF (ideal for screenshots, hand-drawn wireframes, floor plans).
- **Code files**: \`.py\`, \`.js\`, \`.ts\`, \`.go\`, \`.json\` (ideal for code audits and bug fixes).

#### Pro Tip: Name Your Files descriptively
Claude reads the filename to organize its attention. \`Document_final_v2.pdf\` gives Claude zero guidance. \`Rebar-Schedule-GridA.xlsx\` tells Claude exactly what context this file represents.

---

### Extending Capabilities with Search & Tools

Under the text input box, you can turn on supplementary tools to assist Claude:

1. **Web Search**:
   By default, Claude relies on its training data (with a cutoff usually 6-12 months ago). Enable web search when you need to research live market prices, verify breaking news, or search recent documentation.
2. **Connectors**:
   Safely link Claude to your company's Google Drive, Slack channels, or Notion workspaces to pull data dynamically (detailed in Lesson 8).

---

### Choosing the Right Model & Extended Thinking

Selecting the right model balances response speed, costs, and quality:

| Model | Recommended Use Case | Characteristics |
| :--- | :--- | :--- |
| **Claude Opus** | Extremely complex tasks | Deep multi-step reasoning, mathematical proofing, architecture code. |
| **Claude Sonnet** | Default daily assistant | Balanced. SOP writing, code development, contract analysis. |
| **Claude Haiku** | Fast, simple tasks | Very quick responses. Ideal for quick translations, short summaries. |

#### Extended Thinking Mode (The 🧠 Icon)
Available in Sonnet and Opus models, this mode lets Claude think step-by-step before answering.
- **Enable when**: Analyzing a structural failure scenario (cracks on slab), optimizing load transfer paths for cantilever structures, resolving complex geometric clashes in BIM models.
- **Disable when**: Doing quick brainstorms, drafting simple RFIs, translating short notes.
*Note: Extended thinking increases latency but dramatically improves output quality.*`,
        vi: `### Sức mạnh của việc Đính kèm Tệp tin

Viết câu lệnh mới chỉ là bước khởi đầu. Khi tải lên tệp tin, bạn cung cấp cho Claude dữ liệu thực tế, mẫu hướng dẫn hoặc ví dụ phong cách để AI tạo ra các câu trả lời mang tính tùy biến cao nhất.

Claude có khả năng phân tích chữ viết, cấu trúc trang, bảng biểu và cả hình ảnh.

#### Định dạng tệp hỗ trợ:
- **Tài liệu văn bản**: PDF, DOCX, TXT, MD (rất tốt để phân tích hợp đồng, biên bản họp, quy chế nội bộ).
- **Bảng tính**: CSV, XLSX (thích hợp xử lý số liệu, đối soát báo cáo tài chính).
- **Hình ảnh**: PNG, JPEG, GIF (dùng để phân tích ảnh chụp màn hình thiết kế, sơ đồ bản vẽ phác thảo).
- **Mã nguồn**: \`.py\`, \`.js\`, \`.ts\`, \`.go\`, \`.json\` (phục vụ kiểm duyệt lỗi code và lập trình).

#### Mẹo nhỏ: Đặt tên file rõ ràng
Claude sử dụng tên tệp tin để hiểu ngữ cảnh tài liệu. Một tệp có tên \`tailieu_final.pdf\` không mang lại thông tin gì. Đổi tên thành \`Bang-thong-ke-cot-thep-trucA.xlsx\` giúp Claude nắm bắt bối cảnh lập tức.

---

### Mở rộng Năng lực qua Search & Tools

Bên dưới khung nhập liệu, bạn có thể kích hoạt các công cụ hỗ trợ để tăng cường khả năng cho Claude:

1. **Web Search (Tìm kiếm Web)**:
   Mặc định Claude sử dụng tri thức đã được học khi huấn luyện (có độ trễ 6-12 tháng). Bật Web Search để Claude tra cứu giá cổ phiếu hôm nay, đọc tin tức mới nhất hoặc kiểm chứng thông số kỹ thuật mới ra mắt.
2. **Connectors (Bộ kết nối)**:
   Kết nối an toàn Claude với các tài khoản Google Drive, Slack, Notion hoặc Gmail của công ty bạn để trích xuất dữ liệu trực tiếp (chi tiết tại Bài 8).

---

### Chọn Mô hình Phù hợp & Chế độ Suy luận Sâu

Chọn đúng mô hình giúp cân bằng giữa chất lượng câu trả lời, tốc độ phản hồi và tài nguyên sử dụng:

| Mô hình | Trường hợp Khuyên dùng | Đặc điểm |
| :--- | :--- | :--- |
| **Claude Opus** | Tác vụ phức tạp nhất | Suy luận đa bước chuyên sâu, toán chứng minh, lập trình hệ thống. |
| **Claude Sonnet** | Mặc định hàng ngày | Cân bằng tốt giữa tốc độ và độ thông minh. Viết SOP, phân tích hợp đồng. |
| **Claude Haiku** | Tác vụ nhanh, đơn giản | Phản hồi siêu tốc, tiết kiệm. Thích hợp tóm tắt ngắn, dịch nhanh. |

#### Chế độ Extended Thinking (Biểu tượng 🧠)
Chế độ này cho phép Sonnet và Opus suy luận logic từng bước một cách công khai trước khi đưa ra câu trả lời cuối cùng.
- **Nên bật khi**: Phân tích kịch bản sự cố kết cấu (nứt sàn bê tông), tối ưu hóa đường truyền lực cho kết cấu công-xôn, giải quyết xung đột không gian phức tạp trong mô hình BIM.
- **Nên tắt khi**: Brainstorm nhanh ý tưởng, viết email phản hồi nhanh, dịch thuật cơ bản.
*Lưu ý: Extended thinking sẽ làm tăng thời gian chờ phản hồi nhưng chất lượng suy luận sẽ vượt trội.*`
      },
      slides: {
        en: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 2.3</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Files, Tools, & Selecting Models</h2>
             <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Feeding structured data, activating web tools, and balancing speed vs. logic.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">File Upload Best Practices</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-3 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">Supported Formats</h4>
                 <p class="text-[11px] text-slate-600 mt-1">PDFs (text/tables), DOCX (prose), CSV/XLSX (data tables), PNG/JPG (diagrams/dashboards).</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">Descriptive Names</h4>
                 <p class="text-[11px] text-slate-600 mt-1">Always rename files before uploading. Use <code>Rebar-Schedule-GridA.xlsx</code> instead of <code>sheet1.xlsx</code>.</p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Selecting The Right AI Tier</h3>
             <div class="grid grid-cols-3 gap-2.5 text-center text-slate-750 text-xs">
               <div class="p-3 bg-purple-500/5 rounded-xl border border-purple-500/10">
                 <h4 class="font-bold text-purple-900">Opus</h4>
                 <p class="text-[10px] text-slate-650 mt-1">High logic, code systems, complex policy checks.</p>
               </div>
               <div class="p-3 bg-amber-500/5 rounded-xl border border-amber-500/10">
                 <h4 class="font-bold text-amber-900">Sonnet</h4>
                 <p class="text-[10px] text-slate-650 mt-1">Everyday default. Great balance of speed & smarts.</p>
               </div>
               <div class="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
                 <h4 class="font-bold text-blue-900">Haiku</h4>
                 <p class="text-[10px] text-slate-650 mt-1">Ultra-fast. Good for translations and brief checks.</p>
               </div>
             </div>
           </div>`
        ],
        vi: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 2.3</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">File, Công cụ & Chọn mô hình</h2>
             <p class="text-slate-500 max-w-md mx-auto font-light text-sm md:text-base">Cách nạp dữ liệu cấu trúc, kích hoạt tìm kiếm trực tuyến và cân bằng tốc độ - tư duy.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Nguyên tắc tải tài liệu lên Claude</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-3 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">Định dạng hỗ trợ</h4>
                 <p class="text-[11px] text-slate-600 mt-1">PDF (chữ/bảng), DOCX (văn bản), CSV/XLSX (dữ liệu số), PNG/JPG (hình ảnh sơ đồ).</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl border border-black/5">
                 <h4 class="font-bold text-slate-850">Đặt tên file gợi nhớ</h4>
                 <p class="text-[11px] text-slate-600 mt-1">Nên đặt tên rõ ràng trước khi tải lên. Sử dụng <code>Bang-thong-ke-cot-thep-trucA.xlsx</code> thay vì <code>sheet1.xlsx</code>.</p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Chọn cấp độ mô hình AI</h3>
             <div class="grid grid-cols-3 gap-2.5 text-center text-slate-755 text-xs">
               <div class="p-3 bg-purple-500/5 rounded-xl border border-purple-500/10">
                 <h4 class="font-bold text-purple-900">Opus</h4>
                 <p class="text-[10px] text-slate-650 mt-1">Tư duy logic cao, code hệ thống phức tạp, thẩm định hợp đồng.</p>
               </div>
               <div class="p-3 bg-amber-500/5 rounded-xl border border-amber-500/10">
                 <h4 class="font-bold text-amber-900">Sonnet</h4>
                 <p class="text-[10px] text-slate-650 mt-1">Mặc định hàng ngày. Cân bằng tốt giữa tốc độ và tư duy.</p>
               </div>
               <div class="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
                 <h4 class="font-bold text-blue-900">Haiku</h4>
                 <p class="text-[10px] text-slate-650 mt-1">Tốc độ phản hồi cực nhanh. Rất tốt để dịch thuật hoặc tóm tắt nhanh.</p>
               </div>
             </div>
           </div>`
        ]
      }
    },
    {
      id: "iteration-personalization",
      title: {
        en: "2.4. Refinement: Iteration & Personalization",
        vi: "2.4. Tinh chỉnh: Hội thoại liên tục & Cá nhân hóa"
      },
      content: {
        en: `### Iterating for Excellence: The Dialogue Mindset

The real power of Claude comes with continued, frequent communication, not just one-off prompts. Treat the first prompt as a starting point, not the final word.

If Claude's initial draft isn't perfect, you have several quick ways to redirect it:

- **Ask follow-up questions**: Build on its logic. 
  *Examples*: "Can you expand on the second point?" / "Explain the rationale behind the third recommendation."
- **Provide direct corrective feedback**: Refine style or constraints.
  *Examples*: "This draft is too formal. Make it conversational, like an email to a peer." / "Replace technical jargon with simpler terms."
- **Edit and Resubmit**:
  Click the **pencil icon** on your own prompt. Modify the rules and resubmit. Claude will recalculate the response from that point onwards, preventing the chat history from getting cluttered.
- **Open a New Chat (Ctrl+K)**:
  Start fresh if the conversation has shifted topics completely or has gone on for 15+ messages (which can make the context cluttered and slow down response time).

---

### Personalizing Claude: Memory, Styles, & Preferences

Instead of repeating your role and rules in every new chat, set up personalization profiles once to apply them automatically:

#### 1. Memory (Persistent Knowledge)
Claude automatically remembers key details from your chats—such as your role, your team size, or your writing preferences.
- Memory syncs across all of your devices.
- Review and delete stored memories at any time under **Settings > Memory**.

#### 2. Custom Styles
Create custom communication presets:
- Select preset communication tones (e.g., Concise, Explanatory, Formal).
- Create a **Custom Style** by describing your unique tone or uploading 3-4 examples of your past work (e.g., "Casual B2B blogger, short sentences, active voice").

#### 3. Personal Preferences
Set general rules under **Settings > General > Preferences**:
- *Example*: "Always respond in Vietnamese unless I type in English."
- *Example*: "When writing code, output brief comments inside the code block."`,
        vi: `### Tinh chỉnh kết quả: Tư duy Hội thoại Liên tục

Sức mạnh thực sự của Claude nằm ở khả năng đối thoại liên tục để gọt giũa kết quả, chứ không chỉ dừng lại ở câu lệnh đầu tiên. Hãy coi prompt đầu tiên là một điểm khởi đầu.

Nếu bản thảo đầu tiên của Claude chưa đạt yêu cầu, bạn có nhiều cách để điều hướng:

- **Đặt câu hỏi tiếp nối (Follow-up)**: Đào sâu thêm thông tin.
  *Ví dụ*: "Hãy mở rộng ý thứ 2" / "Giải thích rõ hơn tại sao chọn phương án 3."
- **Cung cấp phản hồi trực tiếp (Feedback)**: Yêu cầu sửa văn phong hoặc cấu trúc.
  *Ví dụ*: "Văn phong hơi quá trang trọng. Hãy viết lại tự nhiên như trao đổi với đồng nghiệp." / "Thay thế các từ ngữ kỹ thuật phức tạp bằng từ ngữ dễ hiểu hơn."
- **Sửa câu lệnh gốc (Edit & Resubmit)**:
  Bấm vào biểu tượng **cây bút (pencil)** trên chính tin nhắn của bạn. Sửa lại câu lệnh và lưu. Claude sẽ tính toán lại phản hồi mới từ điểm đó, giúp mạch chat không bị dài dòng vô ích.
- **Bắt đầu cuộc chat mới (Ctrl+K)**:
  Nên mở chat mới khi cuộc hội thoại đã quá dài (trên 15 lượt chat) hoặc chủ đề công việc đã thay đổi hoàn toàn, giúp Claude không bị loãng ngữ cảnh và phản hồi nhanh hơn.

---

### Cá nhân hóa Claude: Memory, Styles & Preferences

Thay vì phải nhắc lại vai trò và yêu cầu của bạn ở mỗi cuộc trò chuyện mới, hãy thiết lập các tính năng cá nhân hóa một lần để áp dụng tự động:

#### 1. Bộ nhớ Memory (Lưu trữ thông tin cố định)
Claude tự động ghi nhớ các chi tiết quan trọng trong quá trình trò chuyện như chức danh công việc, sở thích viết lách hay thói quen định dạng dữ liệu của bạn.
- Dữ liệu Memory tự động đồng bộ trên tất cả thiết bị.
- Bạn có thể xem, chỉnh sửa hoặc xóa các bộ nhớ này bất cứ lúc nào trong mục **Settings > Memory**.

#### 2. Cài đặt phong cách (Styles)
Tạo phong cách giao tiếp riêng biệt cho Claude:
- Chọn các phong cách có sẵn (Concise - Ngắn gọn, Explanatory - Giải thích chi tiết, Formal - Trang trọng).
- Tạo **Custom Style** bằng cách mô tả tông giọng bạn muốn hoặc tải lên 3-4 bài viết mẫu của bạn (ví dụ: "Viết như bài blog chia sẻ kinh nghiệm, câu ngắn, dùng thể chủ động").

#### 3. Tùy chọn chung (Preferences)
Thiết lập các quy tắc mặc định trong mục **Settings > General > Preferences**:
- *Ví dụ*: "Luôn trả lời bằng tiếng Việt trừ khi tôi viết bằng tiếng Anh."
- *Ví dụ*: "Khi viết code, hãy luôn chú thích ngắn gọn trong các khối mã."`
      },
      slides: {
        en: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 2.4</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Refinement & Personalization</h2>
             <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Leveraging the power of multi-turn dialogues and setting custom style guides.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">The Multi-Turn Power Move</h3>
             <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Treat Claude as a collaborator. Never walk away from a prompt that is 80% correct; guide it to the finish line.</p>
             <div class="grid grid-cols-3 gap-3 pt-2 text-center text-slate-700 text-xs font-medium">
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-base">🔄</span>
                 <h4 class="mt-1">Follow-up</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">"Add details to step 3."</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-base">🖊️</span>
                 <h4 class="mt-1">Pencil Tool</h4>
                 <p class="text-[10px] text-slate-650 font-light mt-0.5">Edit prompt to avoid bloating chat.</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-base">🆕</span>
                 <h4 class="mt-1">New Chat</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">Use Ctrl+K to clear bias and start fresh.</p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Customizing Your AI</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-3.5 bg-amber-500/5 border border-amber-500/10 rounded-xl">
                 <h4 class="font-bold text-amber-900">🧠 Claude Memory</h4>
                 <p class="text-[11px] text-slate-650 mt-1 leading-relaxed">Claude automatically remembers your context (e.g. your role, team details). You can review or delete memories in settings.</p>
               </div>
               <div class="p-3.5 bg-blue-500/5 border border-blue-500/10 rounded-xl">
                 <h4 class="font-bold text-blue-900">✍️ Writing Styles</h4>
                 <p class="text-[11px] text-slate-650 mt-1 leading-relaxed">Set preset write-styles or design your own style by describing it or uploading past text files.</p>
               </div>
             </div>
           </div>`
        ],
        vi: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 2.4</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Tinh chỉnh & Cá nhân hóa</h2>
             <p class="text-slate-500 max-w-md mx-auto font-light text-sm md:text-base">Khai thác sức mạnh hội thoại nhiều lượt và thiết lập phong cách làm việc riêng.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Sức mạnh của hội thoại nhiều lượt</h3>
             <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Hãy coi Claude là cộng sự. Đừng bỏ cuộc khi câu lệnh đầu tiên chỉ đúng 80%. Hãy tiếp tục hướng dẫn AI hoàn thành 20% còn lại.</p>
             <div class="grid grid-cols-3 gap-3 pt-2 text-center text-slate-700 text-xs font-medium">
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-base">🔄</span>
                 <h4 class="mt-1">Follow-up</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">"Thêm thông tin chi tiết vào bước 3."</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-base">🖊️</span>
                 <h4 class="mt-1">Nút sửa lệnh</h4>
                 <p class="text-[10px] text-slate-650 font-light mt-0.5">Sửa lại prompt gốc tránh làm dài lịch sử chat.</p>
               </div>
               <div class="p-3 bg-black/5 rounded-xl">
                 <span class="text-base">🆕</span>
                 <h4 class="mt-1">Chat mới</h4>
                 <p class="text-[10px] text-slate-600 font-light mt-0.5">Dùng Ctrl+K để tránh loãng ngữ cảnh cũ.</p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Tự cấu hình phong cách AI</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-3.5 bg-amber-500/5 border border-amber-500/10 rounded-xl">
                 <h4 class="font-bold text-amber-900">🧠 Bộ nhớ Memory</h4>
                 <p class="text-[11px] text-slate-650 mt-1 leading-relaxed">Claude tự ghi nhớ ngữ cảnh (vai trò, đặc thù công ty). Xem và chỉnh sửa bộ nhớ dễ dàng trong phần cài đặt.</p>
               </div>
               <div class="p-3.5 bg-blue-500/5 border border-blue-500/10 rounded-xl">
                 <h4 class="font-bold text-blue-900">✍️ Phong cách Styles</h4>
                 <p class="text-[11px] text-slate-650 mt-1 leading-relaxed">Chọn các tông viết có sẵn hoặc tự tạo phong cách riêng bằng cách dán các bài viết cũ của bạn.</p>
               </div>
             </div>
           </div>`
        ]
      }
    },
    {
      id: "antipatterns-exercises-2",
      title: {
        en: "2.5. Industry Examples & Practice Exercises",
        vi: "2.5. Ví dụ thực tế theo ngành & Bài thực hành"
      },
      content: {
        en: `### Construction Domain Prompt Templates

Explore these practical prompts tailored for structural engineers, architects, and BIM coordinators to save hours of manual setup:

#### 🏗️ Structural Engineer (Wind Load Calculation Review)
\`\`\`text
Role: Act as a Senior Structural Engineer specializing in reinforced concrete design.
Context: I am designing a 20-story office building in Da Nang, Vietnam. Wind loads are computed per TCVN 2737:2023. I have uploaded the wind load calculation spreadsheet and the building geometry PDF.
Task: Review my step-by-step wind pressure computation. Flag any deviations from TCVN 2737:2023 requirements — particularly aerodynamic coefficients and pressure height correction factors.
Rules: Output a checklist table with columns: (Clause Reference | My Value | Standard Requirement | Status: ✅/⚠️ | Recommendation). Flag all non-conforming items in red. Length: one A4 page.
\`\`\`

#### 📐 Architect (Facade Material Comparison)
\`\`\`text
Role: Act as a Lead Architect experienced in sustainable building envelopes.
Context: I am designing the facade for a commercial complex in Ho Chi Minh City. The client wants a balance between aesthetics, thermal performance, and budget. Three shortlisted options: (1) Aluminum Composite Panel (ACP), (2) Terracotta cladding, (3) Double-skin glass curtain wall.
Task: Compare the three facade systems across these criteria: unit cost (USD/m²), U-value (W/m²K), maintenance cycle, local supplier availability, and current architectural trend alignment.
Rules: Format as a comparison table. Add a final recommendation paragraph with clear reasoning. Keep under 400 words. Language: English.
\`\`\`

#### 💻 BIM Coordinator (Clash Detection Report)
\`\`\`text
Role: Act as a BIM Coordination Specialist.
Context: I have uploaded the Navisworks clash detection XML export from the latest structural-MEP coordination round for Level 3 to Level 7 of the Landmark Tower project.
Task: Parse the clash report. Group clashes by discipline pair (e.g., Structural Beam vs. HVAC Duct) and by floor level. Identify the top 3 recurring clash clusters by coordinate proximity.
Rules: Output: (1) Summary table (Floor | Clash Pair | Count | Severity), (2) A draft coordination action email to the MEP Lead requesting resolution within 5 working days. Use formal engineering language.
\`\`\`

---

### Anti-Patterns to Avoid

- **❌ Expecting magic from single-sentence prompts**:
  *Avoid*: "Calculate wind load for my building."
  *Fix*: Spend 1-2 minutes typing out C-T-R elements. The ROI is saving 20 minutes of endless revisions.
- **❌ Copy-pasting instead of uploading**:
  *Avoid*: Copying and pasting hundreds of rows of rebar schedules directly into the chat prompt.
  *Fix*: Upload files directly. Claude preserves table matrices and headers much better.
- **❌ Not telling Claude when it makes a mistake**:
  *Avoid*: Opening a new chat immediately when Claude outputs an incorrect structural draft.
  *Fix*: Give constructive feedback: "That is good, but please add the rebar lap length calculation per TCVN 5574:2018."

---

### Practical Exercises

#### Exercise 1: Write a C-T-R Prompt (15 minutes)
1. Pick a task you must do this week (e.g., writing an RFI, drafting a structural review email, or analyzing a rebar schedule).
2. Write a prompt structuring it explicitly under the headers: **Context**, **Task**, and **Rules**.
3. Submit it to Claude and note if the very first response is usable. If not, write one follow-up feedback message to refine it.

#### Exercise 2: Set Up Personalization (10 minutes)
1. Go to **Settings > Memory**. Introduce yourself to Claude: "I am a Senior Structural Engineer in the Design Department. I mainly write structural calculation reports and review reinforcement drawings per TCVN 5574:2018. Save this role."
2. Go to **Settings > Styles** and choose a default preset, or set up a custom writing style (e.g., "Precise engineering language, cite clause numbers from Vietnamese standards when relevant").
3. Start a new chat, write a simple technical question, and notice how Claude automatically adjusts its tone to fit your setup.`,
        vi: `### Mẫu câu lệnh thực tế cho Kỹ sư xây dựng & Kiến trúc sư

Hãy tham khảo và tùy chỉnh các mẫu câu lệnh dưới đây để áp dụng trực tiếp vào công việc hàng ngày:

#### 🏗️ Kỹ sư kết cấu (Rà soát tải trọng gió)
\`\`\`text
Vai trò: Hãy đóng vai là Kỹ sư kết cấu chuyên về bê tông cốt thép.
Ngữ cảnh: Tôi đang thiết kế tòa nhà văn phòng 20 tầng tại Đà Nẵng. Tải trọng gió áp dụng theo TCVN 2737:2023. Tôi đã tải lên bảng tính tải trọng gió và file PDF hình học công trình.
Nhiệm vụ: Rà soát các bước tính áp lực gió của tôi. Gắn cờ mọi sai lệch so với yêu cầu TCVN 2737:2023, đặc biệt là hệ số khí động và hệ số điều chỉnh áp lực theo chiều cao.
Ràng buộc: Xuất bảng checklist gồm: (Điều khoản | Giá trị của tôi | Yêu cầu tiêu chuẩn | Trạng thái ✅/⚠️ | Khuyến nghị). Đánh dấu đỏ các mục chưa đạt. Độ dài: 1 trang A4.
\`\`\`

#### 📐 Kiến trúc sư (So sánh phương án mặt dựng)
\`\`\`text
Vai trò: Hãy đóng vai là Kiến trúc sư chủ trì có kinh nghiệm về vỏ bao che công trình bền vững.
Ngữ cảnh: Tôi đang thiết kế mặt dựng cho công trình thương mại tại TP. Hồ Chí Minh. Chủ đầu tư yêu cầu cân bằng giữa thẩm mỹ, hiệu năng nhiệt và chi phí. Ba phương án lọc vào: (1) Tấm ốp nhôm composite (ACP), (2) Gạch thẻ ngoại thất, (3) Mặt kính đôi (double-skin curtain wall).
Nhiệm vụ: So sánh ba hệ mặt dựng theo: đơn giá (USD/m²), hệ số U-value (W/m²K), chu kỳ bảo trì, sự sẵn có của nhà cung cấp trong nước và xu hướng kiến trúc hiện đại.
Ràng buộc: Định dạng bảng so sánh. Thêm đoạn văn kiến nghị cuối với lý giải rõ ràng. Dưới 400 từ. Ngôn ngữ: tiếng Việt.
\`\`\`

#### 💻 Điều phối viên BIM (Báo cáo va chạm mô hình)
\`\`\`text
Vai trò: Hãy đóng vai là Chuyên gia điều phối BIM.
Ngữ cảnh: Tôi đã tải lên file XML báo cáo va chạm (clash detection) xuất từ Navisworks, từ vòng phối hợp kết cấu - cơ điện (MEP) mới nhất, từ Tầng 3 đến Tầng 7 dự án Landmark Tower.
Nhiệm vụ: Phân tích báo cáo va chạm. Nhóm các va chạm theo cặp bộ môn (ví dụ: Dầm kết cấu vs. Ống gió HVAC) và theo tầng. Xác định 3 cụm va chạm lặp lại nhiều nhất theo tọa độ.
Ràng buộc: Xuất: (1) Bảng tóm tắt (Tầng | Cặp va chạm | Số lượng | Mức độ nghiêm trọng), (2) Bản thảo email điều phối gửi Trưởng nhóm MEP yêu cầu xử lý trong 5 ngày làm việc. Dùng văn phong kỹ thuật trang trọng.
\`\`\`

---

### Sai lầm cần tránh (Anti-Patterns)

- **❌ Mong chờ kết quả hoàn hảo từ câu lệnh một dòng**:
  *Tránh*: "Tính tải trọng gió cho tòa nhà của tôi."
  *Khắc phục*: Dành 1-2 phút viết đủ ngữ cảnh, nhiệm vụ và ràng buộc (C-T-R). Thời gian đó sẽ tiết kiệm 20 phút chỉnh sửa sau.
- **❌ Sao chép dữ liệu thô thay vì đính kèm tệp**:
  *Tránh*: Sao chép hàng trăm dòng bảng thống kê thép và dán trực tiếp vào ô chat.
  *Khắc phục*: Bấm đính kèm file Excel. Claude xử lý cấu trúc bảng cực kỳ tốt khi file được đính kèm trực tiếp.
- **❌ Bỏ cuộc ngay khi AI trả lời sai lần đầu**:
  *Tránh*: Đóng chat và mở chat mới ngay khi Claude soạn một bản thuyết minh chưa đúng tiêu chuẩn.
  *Khắc phục*: Hãy nói cho Claude biết điểm chưa đạt: "Bản thảo này khá tốt, nhưng cần bổ sung chiều dài nối chồng cốt thép theo TCVN 5574:2018."

---

### Bài tập thực hành áp dụng

#### Bài tập 1: Viết câu lệnh theo công thức C-T-R (15 phút)
1. Chọn một công việc thiết kế hoặc kỹ thuật thực tế bạn cần làm tuần này (ví dụ: viết RFI, soạn email báo chủ đầu tư, hoặc rà soát bảng thống kê thép).
2. Viết câu lệnh chứa đủ 3 phần được phân tách bằng tiêu đề: **Ngữ cảnh** (tôi là ai, dự án gì), **Nhiệm vụ** (cần làm gì cụ thể), và **Ràng buộc** (tông giọng, độ dài, tiêu chuẩn áp dụng).
3. Gửi cho Claude và đánh giá xem kết quả lần đầu có dùng được ngay hay không. Nếu chưa, hãy gửi thêm 1 tin nhắn phản hồi tinh chỉnh.

#### Bài tập 2: Cài đặt Cá nhân hóa (10 phút)
1. Truy cập **Settings > Memory**. Giới thiệu bản thân với Claude: "Tôi là Kỹ sư kết cấu chính thuộc Phòng Thiết kế. Tôi thường xuyên viết thuyết minh tính toán kết cấu và rà soát bản vẽ cốt thép theo TCVN 5574:2018. Hãy lưu thông tin này."
2. Truy cập **Settings > Styles**, chọn một phong cách viết mặc định hoặc tự tạo phong cách tùy chọn (ví dụ: "Văn phong kỹ thuật, ngắn gọn, chính xác số liệu, dẫn chiếu điều khoản tiêu chuẩn khi cần").
3. Mở một cuộc trò chuyện mới, viết một câu hỏi đơn giản và cảm nhận sự thay đổi trong cách hành văn của Claude.`
      },
      slides: {
        en: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 2.5</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Examples & Exercises</h2>
             <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Real templates across sales, marketing, and finance. Practical exercises to build prompt habits.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Common Prompt Anti-Patterns</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
                 <h4 class="font-bold text-red-800">❌ Copy-Pasting Data Matrices</h4>
                 <p class="text-[11px] text-slate-600 mt-1">Copying hundreds of spreadsheet rows destroys headers and spacing. <strong>Fix: Upload file directly.</strong></p>
               </div>
               <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
                 <h4 class="font-bold text-red-800">❌ Silent Abandonment</h4>
                 <p class="text-[11px] text-slate-600 mt-1">Giving up or starting a new chat if the first draft is slightly off. <strong>Fix: Give specific correction feedback.</strong></p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Hands-on Practice Checklist</h3>
             <div class="text-xs md:text-sm space-y-2.5 font-light text-slate-700">
               <div class="flex items-center gap-2.5 p-2 bg-black/5 rounded-xl">
                 <span class="text-base">📝</span>
                 <div><strong>Exercise 1: C-T-R Prompting</strong> - Draft a real work task prompt with Context, Task, and Rules. Submit and iterate once.</div>
               </div>
               <div class="flex items-center gap-2.5 p-2 bg-black/5 rounded-xl">
                 <span class="text-base">⚙️</span>
                 <div><strong>Exercise 2: Personalization</strong> - Save your job role in Settings > Memory. Build a custom writing style under Settings > Styles.</div>
               </div>
             </div>
           </div>`
        ],
        vi: [
          `<div class="text-center space-y-4 font-sans">
             <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 2.5</div>
             <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Mẫu câu lệnh & Bài thực hành</h2>
             <p class="text-slate-500 max-w-md mx-auto font-light text-sm md:text-base">Mẫu prompt thực chiến cho Sales, Marketing, Tài chính. Các bài tập nhỏ giúp hình thành thói quen sử dụng AI.</p>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Các lỗi sai phổ biến (Anti-Patterns)</h3>
             <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
               <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
                 <h4 class="font-bold text-red-800">❌ Dán Excel thô vào ô chat</h4>
                 <p class="text-[11px] text-slate-600 mt-1">Dán trực tiếp dữ liệu thô làm mất cột và tiêu đề. <strong>Cách sửa: Hãy đính kèm tệp trực tiếp.</strong></p>
               </div>
               <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
                 <h4 class="font-bold text-red-800">❌ Bỏ cuộc giữa chừng</h4>
                 <p class="text-[11px] text-slate-600 mt-1">Mở chat mới ngay khi bản dịch hoặc bản nháp đầu tiên chưa hoàn hảo. <strong>Cách sửa: Phản hồi cụ thể điểm cần sửa đổi.</strong></p>
               </div>
             </div>
           </div>`,
          `<div class="space-y-4 font-sans">
             <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Bài tập rèn luyện kỹ năng</h3>
             <div class="text-xs md:text-sm space-y-2.5 font-light text-slate-700">
               <div class="flex items-center gap-2.5 p-2 bg-black/5 rounded-xl">
                 <span class="text-base">📝</span>
                 <div><strong>Bài tập 1: Thực hành C-T-R</strong> - Soạn thảo 1 câu lệnh công việc thực tế đầy đủ Ngữ cảnh, Nhiệm vụ, Ràng buộc. Gửi và tinh chỉnh 1 lần.</div>
               </div>
               <div class="flex items-center gap-2.5 p-2 bg-black/5 rounded-xl">
                 <span class="text-base">⚙️</span>
                 <div><strong>Bài tập 2: Cấu hình cá nhân</strong> - Lưu chức danh của bạn vào Memory. Cài đặt phong cách viết Custom Style trong Settings.</div>
               </div>
             </div>
           </div>`
        ]
      }
    }
];
