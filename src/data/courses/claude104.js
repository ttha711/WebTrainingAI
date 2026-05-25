export const claude104Lessons = [
  {
    id: "claude-projects-intro",
    title: {
      en: "1.5. Projects (Complete Guide)",
      vi: "1.5. Sử dụng Projects hiệu quả"
    },
    content: {
      en: `### Introduction to Projects
Estimated time: 30 minutes

#### Learning objectives
By the end of this lesson, you will be able to:
- Explain what projects are and when to use them
- Identify how projects solve context repetitive fatigue
- Set up a project, build a knowledge base, and write effective instructions
- Share and collaborate on projects with your team

---

#### 1.5.1. What are Projects?
Projects are self-contained workspaces with their own memory, chat histories, knowledge bases, and customized instructions.
Instead of copy-pasting the same guidelines or design specifications for every new chat, you upload them once to the project. All conversations started within that project automatically inherit this shared context.

**When to use Projects:**
- **Reference materials you'll use repeatedly:** Structural codes (TCVN 5574:2018, TCVN 2737:2023), company CAD standards, client design briefs, geotech reports.
- **Consistent output guidelines:** Requirements to always cite specific code sections, use official structural calculation formats, or follow specific drafting conventions.
- **Team collaboration:** Shared workspaces where structural engineers, architects, and BIM coordinators can work from the same set of project guidelines.

---

#### 1.5.2. Creating and Building Projects
1. Hover over the left sidebar in Claude and click "Projects", or go directly to \`claude.ai/projects\`.
2. Click "+ New Project" in the upper right corner. Name it descriptively (e.g., "Landmark Tower Structural Design" or "Company AutoCAD Standards").
3. **Build your knowledge base:** Upload files on the right sidebar. Claude supports PDF, DOCX, CSV, TXT, HTML, MD, and direct Google Drive links.
4. **Auto-RAG Mode:** When your project files exceed standard context limits, Claude dynamically enables Auto-RAG (Retrieval Augmented Generation) to search and retrieve only the most relevant sections of your documents for each prompt, scaling capacity up to 10x with zero quality loss.

*Pro tip: Name files descriptively.* Use \`TCVN-2737-2023-Wind-Loads.pdf\` instead of \`document1.pdf\` so Claude can find the reference easily.

---

#### 1.5.3. Writing Effective Project Instructions
Project instructions program Claude's behavior for all chats in this project. A solid instruction follows a 4-part framework:
1. **Context:** "This project is for reviewing structural concrete design and verifying load path compliance against TCVN 5574:2018."
2. **Workflow:** "When I upload geotech borehole coordinates, extract the soil parameters and format them into the company's geotech summary template."
3. **Tone & Style:** "Use formal engineering terminology. Avoid vague statements like 'sufficiently strong'; always report safety margin ratios and cite specific clauses."
4. **Rules & Limits:** "Always check both ultimate limit state (ULS) and serviceability limit state (SLS) conditions. Highlight any safety factors below 1.2 in red."

---

#### 1.5.4. Sharing and Collaboration
With Claude for Work, you can share projects as shared workspaces:
- **Permission levels:** Owner (full control), Can Edit (modify instructions, files, and members), and Can View (read-only reference and chat).
- **Visibility:** Keep it private to yourself or share with "Everyone in organization" to list it in the public company directory.

**Anti-patterns to avoid:**
- ❌ **Project "Dump Yard":** Uploading unrelated architectural specs and structural calcs to a single project. Keep projects focused.
- ❌ **Outdated Standards:** Forgetting to update building codes. Outdated standards will cause Claude to output non-compliant structural guidelines.`,
      vi: `### 1.5. Sử dụng Projects hiệu quả
Thời gian ước tính: 30 phút

#### Mục tiêu học tập
Sau bài học này, bạn sẽ có thể:
- ✅ Hiểu rõ Projects là gì và cách giải quyết sự mệt mỏi của việc lặp ngữ cảnh (context fatigue)
- ✅ Biết cách tạo dự án, xây dựng kho tri thức tham khảo định kỳ
- ✅ Viết các chỉ dẫn (instructions) lập trình hành vi của Claude cho dự án
- ✅ Phân quyền và cộng tác thiết kế với các thành viên khác trong công ty

---

#### 1.5.1. Giới thiệu về Projects
Project là không gian làm việc chuyên dụng tích hợp sẵn bộ nhớ vĩnh viễn (persistent memory), kho tri thức (knowledge base) và chỉ dẫn tùy chỉnh (custom instructions).
Nghĩa là thay vì mỗi lần mở chat mới bạn phải copy-paste lại 150 từ quy chuẩn thiết kế hay bảng CAD standards, bạn chỉ cần tải chúng lên project một lần duy nhất. Tất cả các đoạn chat được bắt đầu bên trong project đó sẽ tự động thừa hưởng toàn bộ ngữ cảnh này.

**Khi nào nên dùng Projects:**
- **Tài liệu tham khảo dùng đi dùng lại:** Tiêu chuẩn thiết kế (TCVN 5574:2018, TCVN 2737:2023), CAD standards của công ty, quy chuẩn phòng cháy chữa cháy (QCVN 06), hồ sơ khảo sát địa chất.
- **Yêu cầu nhất quán về cách phản hồi:** Luôn yêu cầu dẫn chiếu điều khoản tiêu chuẩn Việt Nam, tính toán hệ số an toàn lớn hơn 1.2, sử dụng đúng biểu mẫu thuyết minh kết cấu.
- **Cộng tác nhóm thiết kế:** Kiến trúc sư, kỹ sư kết cấu và kỹ sư MEP cùng làm việc trên một nền tảng tri thức thiết kế dùng chung.

---

#### 1.5.2. Tạo và Thiết lập Project
1. Di chuột qua sidebar trái trong Claude → click "Projects", hoặc truy cập trực tiếp \`claude.ai/projects\`.
2. Click "+ New Project" ở góc trên bên phải. Đặt tên gợi nhớ (ví dụ: "Thiết kế kết cấu Landmark Tower" hoặc "Tiêu chuẩn Kiến trúc Công ty").
3. **Xây dựng kho tri thức (Knowledge Base):** Upload tài liệu ở bảng bên phải. Claude hỗ trợ PDF, DOCX, CSV, TXT, HTML, MD và Google Drive.
4. **Cơ chế Auto-RAG:** Khi khối lượng tài liệu tải lên vượt quá giới hạn bộ nhớ ngữ cảnh, Claude tự động kích hoạt chế độ Auto-RAG để tìm kiếm và trích xuất phân đoạn thông tin phù hợp nhất trước khi trả lời, giúp mở rộng dung lượng chứa tài liệu lên gấp 10 lần.

*Mẹo: Đặt tên file rõ ràng.* Hãy đặt tên kiểu \`TCVN-2737-2023-Wind-Loads.pdf\` thay vì \`tailieu1.pdf\` để giúp Claude định vị tài liệu tham chiếu nhanh hơn.

---

#### 1.5.3. Viết Chỉ dẫn Project Hiệu quả
Instructions là nơi lập trình tư duy của Claude trong dự án. Cấu trúc instruction tốt gồm 4 phần:
1. **Ngữ cảnh (Context):** "Dự án này dùng để kiểm tra và thẩm định thiết kế kết cấu bê tông cốt thép cho các công trình cao tầng theo TCVN 5574:2018."
2. **Quy trình (Workflow):** "Khi tôi tải lên bảng tọa độ hố khoan địa chất, hãy tự động trích xuất các chỉ tiêu cơ lý và lập bảng tổng hợp theo đúng biểu mẫu thiết kế của công ty."
3. **Văn phong (Tone & Style):** "Văn phong: chuẩn xác, khoa học và sử dụng đúng thuật ngữ kỹ thuật xây dựng. Tránh dùng từ mơ hồ như 'khá bền', 'tương đối cứng'. Phải dẫn chiếu đúng số hiệu điều khoản tiêu chuẩn."
4. **Ràng buộc (Rules & Limits):** "Luôn kiểm tra điều kiện cường độ và độ võng. Đưa ra cảnh báo đỏ nếu hệ số an toàn tính toán nhỏ hơn 1.2."

---

#### 1.5.4. Chia sẻ và Hợp tác trong Projects
Với tài khoản Claude cho Doanh nghiệp, bạn có thể biến dự án thành không gian làm việc chung:
- **3 Cấp độ phân quyền:** Chủ sở hữu (Owner - toàn quyền), Quyền Sửa (Can edit - sửa đổi instructions, files, thành viên), Quyền Xem (Can view - chỉ đọc và chat).
- **Chế độ hiển thị:** Đặt chế độ Private (chỉ riêng bạn) hoặc chia sẻ với "Everyone at [organization]" để hiển thị trong thư viện dự án chung của công ty.

**Anti-patterns cần tránh:**
- ❌ **Dự án "kho rác":** Nạp lẫn lộn bản vẽ cơ điện, bản vẽ kiến trúc và kết cấu của 3 dự án khác nhau vào cùng 1 project.
- ❌ **Không cập nhật tiêu chuẩn:** Sử dụng tiêu chuẩn cũ (như tiêu chuẩn gió TCVN 2737:1995 thay vì 2023) dẫn đến kết quả thiết kế không hợp chuẩn.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 5.1</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Introduction to Projects</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Dedicated workspaces with persistent memory, custom instructions, and shared knowledge bases.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">The Context Fatigue Problem</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Pasting the same instructions, guidelines, and context files into every new chat costs hours and cognitive load.</p>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-750 pt-1">
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-850">❌ Without Projects</h4>
      <p class="text-[11px] text-slate-600 mt-1 font-sans">Copy-pasting design codes on every prompt. Claude outputs inconsistent styles if you forget to paste context.</p>
    </div>
    <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
      <h4 class="font-bold text-emerald-850">✅ With Projects</h4>
      <p class="text-[11px] text-slate-600 mt-1 font-sans">Upload once. Every conversation started inside the project automatically inherits your guidelines and documents.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Key Elements of a Project</h3>
  <div class="grid grid-cols-3 gap-3 pt-2 text-slate-700">
    <div class="p-3 bg-amber-500/5 border border-amber-550/10 rounded-xl">
      <span class="text-lg">📁</span>
      <h4 class="text-xs font-bold mt-1 text-amber-850">Knowledge Base</h4>
      <p class="text-[10px] text-slate-605 font-light mt-0.5">Upload specs, codes, and geotech data once.</p>
    </div>
    <div class="p-3 bg-blue-500/5 border border-blue-555/10 rounded-xl">
      <span class="text-lg">📝</span>
      <h4 class="text-xs font-bold mt-1 text-blue-850">Custom Rules</h4>
      <p class="text-[10px] text-slate-605 font-light mt-0.5">Configure style parameters, code references, and design safety rules.</p>
    </div>
    <div class="p-3 bg-indigo-500/5 border border-indigo-550/10 rounded-xl">
      <span class="text-lg">💬</span>
      <h4 class="text-xs font-bold mt-1 text-indigo-850">Isolated Chats</h4>
      <p class="text-[10px] text-slate-605 font-light mt-0.5">Keep design discussions organized without leaking topics.</p>
    </div>
  </div>
</div>`,
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 5.2</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Creating & Building Projects</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Step-by-step setup of your custom environment, from workspace naming to document ingestion.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Workspace File Guidelines</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Name your files descriptively. Claude uses filenames and proximity to find relevant information.</p>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-750 pt-1">
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-850">❌ Poor Naming</h4>
      <ul class="list-disc pl-4 mt-1 text-[11px] text-slate-600 space-y-0.5 font-sans">
        <li><code>document_final.pdf</code></li>
        <li><code>report1.xlsx</code></li>
        <li><code>notes.txt</code></li>
      </ul>
    </div>
    <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
      <h4 class="font-bold text-emerald-850">✅ Descriptive Naming</h4>
      <ul class="list-disc pl-4 mt-1 text-[11px] text-slate-600 space-y-0.5 font-sans">
        <li><code>TCVN-2737-2023-Wind-Loads.pdf</code></li>
        <li><code>Landmark-Rebar-Schedule.xlsx</code></li>
        <li><code>2026-05-25-Design-Coordination.txt</code></li>
      </ul>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Scaling Knowledge with Auto-RAG</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Claude scales dynamically when your file uploads exceed memory limits, switching to search-on-demand mode.</p>
  <div class="grid grid-cols-2 gap-3 text-slate-700 text-xs font-light">
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
      <h4 class="font-bold text-slate-800 font-sans">Standard Mode</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Loads all files in context. Best for small projects (< 5 files, < 100 pages).</p>
    </div>
    <div class="p-3 rounded-xl bg-violet-50 border border-violet-100">
      <h4 class="font-bold text-violet-850 font-sans">Auto RAG Mode</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Searches & retrieves relevant chunks. Expands capacity up to 10x with zero quality loss.</p>
    </div>
  </div>
</div>`,
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 5.3</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Writing Project Instructions</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Mastering the 4-part instruction framework to program Claude's role and rules once.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">The 4-Part Instruction Framework</h3>
  <div class="grid grid-cols-2 gap-3 text-slate-700 text-xs">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900 font-sans">1. Context</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Specify structural design scope, geotech conditions, or drawing requirements.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900 font-sans">2. Workflow</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Provide clear step-by-step audit steps or data extraction checklists.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900 font-sans">3. Tone & Style</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Define engineering vocabulary rules, preferred syntax, and code citations.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900 font-sans">4. Rules & Limits</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Define strict safety check factors (like ULS/SLS checks and limit warning ratios).</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Think Like a Programmer</h3>
  <p class="text-slate-750 text-xs md:text-sm font-light">Do not give vague descriptions. Use strict logic to steer responses.</p>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700 pt-1">
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-850">❌ Vague Guideline</h4>
      <p class="text-[11px] text-slate-605 mt-1 font-sans">"Review the design carefully and warn me if there are any issues."</p>
    </div>
    <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
      <h4 class="font-bold text-emerald-850">✅ Logical Instruction</h4>
      <p class="text-[11px] text-slate-605 mt-1 font-sans">"Always verify concrete strength grade CB300-V/CB400-V. Flag if reinforcement ratio falls outside 0.15% - 2.0%."</p>
    </div>
  </div>
</div>`,
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 5.4</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Sharing & Collaboration</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Coordinating with team members using shared context and explicit permission levels.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Permission Management</h3>
  <div class="grid grid-cols-3 gap-3 pt-2 text-slate-700 text-xs">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <span class="text-lg">👀</span>
      <h4 class="font-bold mt-1 text-slate-800">Can View</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light font-sans">Read-only access. Can read design codes and start chats but cannot edit instructions or change files.</p>
    </div>
    <div class="p-3 bg-blue-50/5 border border-blue-200/20 rounded-xl">
      <span class="text-lg">✏️</span>
      <h4 class="font-bold mt-1 text-blue-900">Can Edit</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light font-sans">Full contributor rights. Modify instructions, update knowledge base files, and manage settings.</p>
    </div>
    <div class="p-3 bg-violet-50/5 border border-violet-200/20 rounded-xl">
      <span class="text-lg">👑</span>
      <h4 class="font-bold mt-1 text-violet-900">Owner</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light font-sans">Full control. Manage permissions, configure visibility, and delete the project if needed.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Ongoing Project Audit Checklist</h3>
  <ul class="list-disc pl-5 text-xs md:text-sm font-light text-slate-700 space-y-1.5">
    <li><strong>Keep files current:</strong> Replace old spreadsheets and guidelines to prevent hallucinated out-of-date answers.</li>
    <li><strong>Keep project scope narrow:</strong> Do not build a massive single project. Create multiple mini-projects.</li>
    <li><strong>Protect sensitive data:</strong> Check guidelines on sharing corporate data before sharing projects.</li>
  </ul>
</div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 5.1</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Giới thiệu về Projects</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Không gian làm việc chuyên dụng tích hợp sẵn bộ nhớ tri thức, chỉ dẫn tùy chỉnh và các đoạn chat riêng biệt.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Vấn đề: Mệt mỏi vì lặp ngữ cảnh</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Việc sao chép đi sao chép lại cùng một chỉ dẫn, tài liệu hướng dẫn vào mỗi đoạn chat mới gây tốn thời gian và mệt mỏi tinh thần.</p>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-750 pt-1">
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-850">❌ Khi không có Projects</h4>
      <p class="text-[11px] text-slate-600 mt-1 font-sans">Copy-paste luật và tiêu chuẩn thiết kế ở mỗi câu lệnh. Văn phong không nhất quán nếu lỡ quên không paste.</p>
    </div>
    <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
      <h4 class="font-bold text-emerald-850">✅ Khi sử dụng Projects</h4>
      <p class="text-[11px] text-slate-600 mt-1 font-sans">Tải lên một lần duy nhất. Mọi cuộc trò chuyện trong dự án sẽ tự động thừa hưởng dữ liệu và chỉ dẫn.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Ba Trụ Cột của Project</h3>
  <div class="grid grid-cols-3 gap-3 pt-2 text-slate-700">
    <div class="p-3 bg-amber-500/5 border border-amber-550/10 rounded-xl">
      <span class="text-lg">📁</span>
      <h4 class="text-xs font-bold mt-1 text-amber-850">Kho tri thức</h4>
      <p class="text-[10px] text-slate-600 font-light mt-0.5 font-sans">Tải lên quy chuẩn thiết kế, địa chất hố khoan, CAD standards.</p>
    </div>
    <div class="p-3 bg-blue-500/5 border border-blue-550/10 rounded-xl">
      <span class="text-lg">📝</span>
      <h4 class="text-xs font-bold mt-1 text-blue-850">Luật tùy chỉnh</h4>
      <p class="text-[10px] text-slate-600 font-light mt-0.5 font-sans">Cấu hình quy tắc kết cấu, mác bê tông và hạn chế thiết kế.</p>
    </div>
    <div class="p-3 bg-indigo-500/5 border border-indigo-550/10 rounded-xl">
      <span class="text-lg">💬</span>
      <h4 class="text-xs font-bold mt-1 text-indigo-850">Đoạn chat riêng</h4>
      <p class="text-[10px] text-slate-600 font-light mt-0.5 font-sans">Giữ các thảo luận ngăn nắp, không bị lẫn ngữ cảnh công việc.</p>
    </div>
  </div>
</div>`,
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 5.2</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Tạo & Thiết lập Project</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Các bước thiết lập không gian làm việc chuyên biệt, từ việc đặt tên đến việc nạp tài liệu khoa học.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Quy tắc đặt tên file trong Project</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Đặt tên file mô tả chi tiết. Claude sử dụng tên file và khoảng cách thông tin để tìm kiếm ngữ cảnh.</p>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-750 pt-1">
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-850">❌ Đặt tên cẩu thả</h4>
      <ul class="list-disc pl-4 mt-1 text-[11px] text-slate-600 space-y-0.5 font-sans">
        <li><code>document_final.pdf</code></li>
        <li><code>report1.xlsx</code></li>
        <li><code>notes.txt</code></li>
      </ul>
    </div>
    <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
      <h4 class="font-bold text-emerald-850">✅ Đặt tên rõ ràng</h4>
      <ul class="list-disc pl-4 mt-1 text-[11px] text-slate-600 space-y-0.5 font-sans">
        <li><code>TCVN-2737-2023-Wind-Loads.pdf</code></li>
        <li><code>Landmark-Rebar-Schedule.xlsx</code></li>
        <li><code>2026-05-25-Design-Coordination.txt</code></li>
      </ul>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Tự động chuyển đổi Auto-RAG</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Claude tự điều chỉnh linh hoạt khi dung lượng tài liệu vượt quá bộ nhớ ngữ cảnh.</p>
  <div class="grid grid-cols-2 gap-3 text-slate-700 text-xs font-light">
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
      <h4 class="font-bold text-slate-800 font-sans">Standard Mode (Tiêu chuẩn)</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Nạp toàn bộ file vào ngữ cảnh. Phù hợp dự án nhỏ (&lt; 5 files, &lt; 100 trang).</p>
    </div>
    <div class="p-3 rounded-xl bg-violet-50 border border-violet-100">
      <h4 class="font-bold text-violet-850 font-sans">Auto RAG Mode (Tự động RAG)</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Tìm kiếm & trích xuất đoạn phù hợp nhất. Tăng dung lượng lên 10 lần với chất lượng không đổi.</p>
    </div>
  </div>
</div>`,
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 5.3</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Viết Chỉ dẫn Project</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Làm chủ bộ khung hướng dẫn 4 phần để thiết lập vai trò và nguyên tắc ứng xử cho Claude.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Cấu trúc 4 Phần của Chỉ dẫn</h3>
  <div class="grid grid-cols-2 gap-3 text-slate-700 text-xs">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900 font-sans">1. Ngữ cảnh (Context)</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Chỉ rõ phạm vi thiết kế kết cấu, khảo sát địa chất, quy chuẩn xây dựng.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900 font-sans">2. Quy trình (Workflow)</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Các bước thẩm tra hồ sơ kết cấu hoặc quy trình trích xuất số liệu cơ lý đất đá.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900 font-sans">3. Văn phong (Style)</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-sans">Thuật ngữ kỹ thuật chuẩn ngành xây dựng Việt Nam, dẫn chiếu số hiệu điều khoản TCVN.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900 font-sans">4. Ràng buộc (Limits)</h4>
      <p class="text-[10px] text-slate-605 mt-1 font-sans">Giới hạn thép chịu lực, hệ số độ tin cậy và cảnh báo vượt tải trọng an toàn.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Tư duy logic như lập trình</h3>
  <p class="text-slate-750 text-xs md:text-sm font-light">Không đưa ra các mô tả mơ hồ. Dùng tư duy logic để định hình phản hồi của AI.</p>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700 pt-1">
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-850 font-sans">❌ Mơ hồ chung chung</h4>
      <p class="text-[11px] text-slate-605 mt-1 font-sans">"Kiểm tra bản thiết kế kết cấu cẩn thận và báo tôi nếu có lỗi."</p>
    </div>
    <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
      <h4 class="font-bold text-emerald-850 font-sans">✅ Logic chặt chẽ</h4>
      <p class="text-[11px] text-slate-605 mt-1 font-sans">"Kiểm tra hàm lượng cốt thép dọc dầm CB400-V. Báo lỗi nếu tỷ lệ thép nhỏ hơn 0.15% hoặc vượt quá 2.0%."</p>
    </div>
  </div>
</div>`,
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 5.4</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Chia sẻ & Hợp tác dự án</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Làm việc nhóm hiệu quả nhờ bộ ngữ cảnh dùng chung và phân quyền bảo mật chặt chẽ.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Hệ thống phân quyền dự án</h3>
  <div class="grid grid-cols-3 gap-3 pt-2 text-slate-700 text-xs">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <span class="text-lg">👀</span>
      <h4 class="font-bold mt-1 text-slate-800 font-sans">Quyền Xem</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light font-sans">Chỉ đọc tài liệu và trò chuyện với Claude. Không thể sửa file hay instructions.</p>
    </div>
    <div class="p-3 bg-blue-50/5 border border-blue-200/20 rounded-xl">
      <span class="text-lg">✏️</span>
      <h4 class="font-bold mt-1 text-blue-900 font-sans">Quyền Sửa</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light font-sans">Quyền cộng tác đầy đủ. Sửa instructions, cập nhật kho tài liệu và quản lý cài đặt.</p>
    </div>
    <div class="p-3 bg-violet-50/5 border border-violet-200/20 rounded-xl">
      <span class="text-lg">👑</span>
      <h4 class="font-bold mt-1 text-violet-900 font-sans">Chủ sở hữu</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light font-sans">Toàn quyền quản trị. Thay đổi tính hiển thị công khai/nội bộ hoặc xóa dự án.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Danh sách rà soát định kỳ Project</h3>
  <ul class="list-disc pl-5 text-xs md:text-sm font-light text-slate-700 space-y-1.5">
    <li><strong>Cập nhật tri thức:</strong> Xóa các báo cáo và hướng dẫn cũ để tránh Claude đưa ra thông tin lỗi thời.</li>
    <li><strong>Giữ quy mô tập trung:</strong> Không gộp mọi thứ vào một project khổng lồ. Hãy chia nhỏ dự án.</li>
    <li><strong>Bảo mật dữ liệu:</strong> Kiểm tra các quy định chia sẻ dữ liệu nhạy cảm trước khi công khai dự án.</li>
  </ul>
</div>`
      ]
    }
  },
{
    id: "claude-artifacts-what-is",
    title: {
      en: "1.6.1. Introduction to Artifacts",
      vi: "1.6.1. Giới thiệu về Artifacts"
    },
    content: {
      en: `### Introduction to Artifacts
Estimated time: 10 minutes

#### What are Artifacts?
Artifacts are standalone, interactive outputs that Claude creates in a dedicated window alongside your conversation. Instead of getting a long block of code or text buried in the chat, you see your content rendered and ready to use—whether that's a working website, an interactive chart, or a document you can immediately download.

#### When Claude Creates Artifacts
Claude automatically creates an artifact when content meets certain criteria:
- It's significant and self-contained, typically over 15 lines of code or text.
- It's something you're likely to want to edit, iterate on, or reuse.
- It represents complex content that stands on its own without needing the surrounding conversation.
- It's content you'll want to reference or use later.

---

#### 6 Common Artifact Types
- **Documents:** Markdown files, reports, presentations, or spreadsheets. Great for export.
- **Code snippets:** Working code in Python, JavaScript, C++, and more.
- **HTML pages:** Complete web pages (HTML, CSS, JS) that render live. Perfect for landing pages and prototypes.
- **SVG images:** Scalable vector graphics for logos, icons, and illustrations.
- **Mermaid diagrams:** Flowcharts, Gantt charts, org charts, or mindmaps.
- **React components:** Interactive UI elements with real logic (calculators, dashboards, games).`,
      vi: `### 1.6.1. Giới thiệu về Artifacts
Thời gian ước tính: 10 phút

#### Mở đầu: Output không chỉ là text
Hình dung bạn nói với đồng nghiệp: "Làm cho tôi một công cụ tính toán diện tích cốt thép dầm bê tông cốt thép, có biểu đồ tương tác hiển thị mặt cắt dầm và tự động cảnh báo đỏ nếu hàm lượng cốt thép vượt quá giới hạn tối đa theo TCVN 5574:2018."
Nếu đồng nghiệp là designer → họ vẽ hình mockup tĩnh. Nếu là developer → họ gửi 300 dòng code React bạn không chạy thử được. Nếu là kỹ sư khác → họ gửi một bảng Excel cồng kềnh đầy lỗi macro.
Sau đó bạn phải chỉnh sửa và phản hồi lặp lại nhiều lần, mất cả buổi chiều.

Giờ thử với Claude + Artifacts: Bạn mô tả công cụ mong muốn. Ngay lập tức, Claude mở một cửa sổ riêng, tạo ra một ứng dụng tính toán cốt thép dầm tương tác đang chạy thật. Bạn nhập kích thước dầm và mô-men uốn → diện tích thép tính toán và hình vẽ mặt cắt cập nhật lập tức → thấy cảnh báo trực quan. Bạn có thể yêu cầu đổi vị trí cốt thép hoặc thêm các điều kiện kiểm tra độ võng và tải về file HTML chạy độc lập chỉ trong vài phút.

---

#### Artifacts là gì?
Artifact = output standalone, interactive, Claude tạo trong một cửa sổ riêng cạnh cuộc trò chuyện.
Thay vì phản hồi là đống code block dài 300 dòng chìm ngập trong chat, bạn thấy nội dung đã được kết xuất sẵn sàng sử dụng.

Claude tự động tạo Artifact khi nội dung đạt các tiêu chí:
- Có tính chất độc lập và đáng kể (thường trên 15 dòng)
- Nội dung bạn có khả năng muốn chỉnh sửa, cải tiến hoặc dùng lại
- Cấu trúc phức tạp đứng riêng được mà không cần đoạn hội thoại đi kèm
- Nội dung bạn sẽ muốn tham chiếu hoặc dùng sau này

---

#### 6 Loại Artifacts Phổ Biến
1. **Documents:** Tài liệu văn bản (.md, .txt, .docx, .pdf, .pptx, .xlsx) để chỉnh sửa và xuất bản.
2. **Code snippets:** Đoạn mã nguồn có thể sao chép, tải về (Python, JS, Go...).
3. **HTML pages:** Trang web hoàn chỉnh (HTML/CSS/JS trong 1 file) chạy trực tiếp trên trình duyệt.
4. **SVG images:** Ảnh vector có thể co giãn (logo, icon, minh họa) hiển thị trực tiếp.
5. **Mermaid diagrams:** Sơ đồ quy trình, Gantt chart, sơ đồ tổ chức tạo bằng văn bản.
6. **React components:** Ứng dụng mini có đầy đủ logic hoạt động (máy tính, bảng dữ liệu, biểu đồ tương tác).`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 6.1</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Introduction to Artifacts</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Experience interactive outputs that display alongside your chat, from visual diagrams to functional web apps.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">When Claude Uses Artifacts</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Claude auto-detects when information is better managed in its own sandbox environment.</p>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs font-light">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850">📏 Length</h4>
      <p class="text-[10px] text-slate-600 mt-1">Typically over 15 lines of code, markup, or text.</p>
    </div>
    <div class="p-3 bg-amber-500/5 border border-amber-550/10 rounded-xl">
      <h4 class="font-bold text-amber-900">✏️ Reuse</h4>
      <p class="text-[10px] text-slate-655 mt-1">Content that you are likely to edit, iterate on, or export.</p>
    </div>
    <div class="p-3 bg-indigo-50/5 border border-indigo-200/20 rounded-xl">
      <h4 class="font-bold text-indigo-900">📦 Self-Contained</h4>
      <p class="text-[10px] text-slate-655 mt-1">Stands on its own without needing the surrounding chat logs.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">6 Core Formats</h3>
  <div class="grid grid-cols-3 gap-2 text-slate-700 text-[11px] font-light">
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>📄 Docs:</strong> Markdown documents, text files, Excel.</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>💻 Code:</strong> Raw Python, JS, C++ snippets.</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>🌐 HTML:</strong> Complete single-file web pages.</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>🎨 SVG:</strong> Vector illustrations and icons.</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>📊 Diagrams:</strong> Mermaid flowcharts and organograms.</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>⚛️ React:</strong> Fully dynamic functional dashboards.</div>
  </div>
</div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 6.1</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Giới thiệu về Artifacts</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Trải nghiệm các kết quả tương tác trực quan hiển thị ngay bên cạnh cuộc trò chuyện của bạn.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Khi nào Claude dùng Artifacts?</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Claude tự phát hiện thông tin nào nên được đưa vào không gian hiển thị độc lập.</p>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs font-light">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850">📏 Độ dài</h4>
      <p class="text-[10px] text-slate-600 mt-1">Thông thường có độ dài trên 15 dòng code hoặc văn bản.</p>
    </div>
    <div class="p-3 bg-amber-500/5 border border-amber-550/10 rounded-xl">
      <h4 class="font-bold text-amber-900">✏️ Tái sử dụng</h4>
      <p class="text-[10px] text-slate-655 mt-1">Nội dung bạn có thể muốn chỉnh sửa, tinh chỉnh hoặc tải về.</p>
    </div>
    <div class="p-3 bg-indigo-50/5 border border-indigo-200/20 rounded-xl">
      <h4 class="font-bold text-indigo-900">📦 Độc lập</h4>
      <p class="text-[10px] text-slate-655 mt-1">Tài liệu đứng độc lập được mà không cần đoạn hội thoại đi kèm.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">6 Định dạng cốt lõi</h3>
  <div class="grid grid-cols-3 gap-2 text-slate-700 text-[11px] font-light">
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>📄 Docs:</strong> Văn bản Markdown, file Excel, báo cáo.</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>💻 Code:</strong> Các đoạn mã Python, JS, C++...</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>🌐 HTML:</strong> Trang Web chạy độc lập (single-file).</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>🎨 SVG:</strong> Bản vẽ vector, icons, hình minh họa.</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>📊 Diagrams:</strong> Sơ đồ Mermaid, lưu đồ quy trình.</div>
    <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>⚛️ React:</strong> Ứng dụng mini có đầy đủ logic thực thi.</div>
  </div>
</div>`
      ]
    }
  },
{
    id: "claude-artifacts-ui-actions",
    title: {
      en: "1.6.2. Using and Interacting with Artifacts",
      vi: "1.6.2. Sử dụng và Tương tác với Artifacts"
    },
    content: {
      en: `### Using and Interacting with Artifacts
Estimated time: 10 minutes

#### Creating your first artifact
Just describe what you want, and Claude will determine whether to present it as an artifact.
- *Process Flowchart:* "Create a flowchart showing the architectural schematic design and permit review process."
- *Interactive Calculator:* "Build an interactive HTML utility letting me input beam dimensions, concrete grade, and bending moment, to calculate the required reinforcement area."
- *Material Spec Sheet:* "Create a clean, interactive material specification dashboard for UHPC concrete."
- *Reusable Template:* "Write a structural calculation report template according to TCVN 5574:2018."

*Tip:* If Claude doesn't automatically create an artifact when you expect one, you can explicitly ask: "Create this as an artifact" or "Show me this in an artifact."

---

#### UI Controls within the Artifact window
When Claude generates an artifact, you have several controls:
- **Preview / Code Toggle:** Switch between viewing the rendered output (e.g. the running webpage or diagram) and the raw source code.
- **Copy:** Click the copy icon in the lower right to grab the content.
- **Download:** Download the artifact as a local file (e.g. \`index.html\`, \`diagram.svg\`, \`script.js\`) to use directly.

---

#### Sharing and Publishing
- **Share within organization (Claude for Work):** Team and Enterprise users can share artifacts internally with colleagues. The shared artifact stays within your organization and requires team authentication to access.
- **Publish publicly:** Free, Pro, and Max users can publish artifacts to make them accessible via a link. Anyone can view and interact with the artifact, and "remix" it inside their own Claude conversations. Link sharing is private and not indexed by search engines.`,
      vi: `### 1.6.2. Sử dụng và Tương tác với Artifacts
Thời gian ước tính: 10 phút

#### Tạo Artifact đầu tiên
Hãy mô tả chi tiết thứ bạn cần trong cửa sổ chat:
- *Lưu đồ quy trình:* "Vẽ sơ đồ quy trình duyệt thiết kế phương án kiến trúc và xin cấp phép xây dựng."
- *Dashboard tương tác:* "Xây dựng ứng dụng tính toán diện tích cốt thép dầm, cho phép nhập kích thước dầm, mác bê tông, và mô-men uốn."
- *Landing page:* "Thiết kế bảng tra cứu tương tác đặc tính vật liệu bê tông siêu cao năng (UHPC)."
- *Mẫu tái sử dụng:* "Viết mẫu thuyết minh tính toán kết cấu bê tông cốt thép có thể dùng lại cho nhiều công trình."

*Mẹo:* Nếu muốn bắt buộc Claude tạo, hãy thêm yêu cầu trong prompt: "Create this as an artifact" hoặc "Show me this in an artifact."

---

#### Thao tác trên giao diện Artifacts
Khi Claude tạo ra một Artifact, bạn có thể tương tác qua các công cụ:
- **Nút Preview / Code:** Chuyển đổi giữa chế độ xem trực quan ứng dụng đang chạy và xem mã nguồn chi tiết.
- **Sao chép (Copy):** Copy nhanh toàn bộ code/văn bản để dán sang công cụ khác.
- **Tải về (Download):** Tải file trực tiếp về máy (.html, .svg, .py...) để mở độc lập trên máy của bạn.

---

#### Chia sẻ & Phát hành
- **Share in Organization (Team/Enterprise):** Chia sẻ nội bộ an toàn, chỉ đồng nghiệp đã đăng nhập công ty mới xem được.
- **Publish publicly:** Chia sẻ công khai qua liên kết. Người nhận không cần tài khoản Claude vẫn có thể xem và tương tác, hoặc chọn "remix" (sao chép về cuộc trò chuyện cá nhân của họ để phát triển tiếp). Các link public không bị Google index để đảm bảo tính riêng tư.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 6.2</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Interacting & Exporting</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Toggle code views, download assets locally, and share public links for instant collaboration.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">The Preview & Code Workspaces</h3>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-750 pt-1">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">🖥️ Preview Tab</h4>
      <p class="text-[11px] text-slate-600 mt-1">Interacts with live code. Click buttons, slide charts, and view SVG graphics in real-time.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">⚙️ Code Tab</h4>
      <p class="text-[11px] text-slate-600 mt-1">Inspects HTML, CSS, JavaScript, or Markdown code. Easily copy to local editors.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Sharing & Remixing</h3>
  <div class="grid grid-cols-2 gap-3 text-slate-750 text-xs font-light">
    <div class="p-3 rounded-xl bg-blue-50/10 border border-blue-200/20">
      <h4 class="font-bold text-blue-900">Work Share (Team)</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Internal secure sharing. Restricts access to team domain members only.</p>
    </div>
    <div class="p-3 rounded-xl bg-violet-50/10 border border-violet-200/20">
      <h4 class="font-bold text-violet-900">Public Publish</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Creates a public link. Enables readers to "remix" the code in their own chats.</p>
    </div>
  </div>
</div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 6.2</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Tương tác & Xuất bản</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Chuyển đổi mã nguồn, tải tài nguyên về máy và chia sẻ liên kết tức thì cho đồng nghiệp.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Không gian Preview & Code</h3>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-750 pt-1">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">🖥️ Tab Preview (Xem trước)</h4>
      <p class="text-[11px] text-slate-600 mt-1">Tương tác trực tiếp ứng dụng đang chạy. Click nút, kéo biểu đồ và xem đồ họa SVG.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">⚙️ Tab Code (Mã nguồn)</h4>
      <p class="text-[11px] text-slate-600 mt-1">Kiểm tra code HTML, CSS, JS hoặc Markdown. Dễ dàng sao chép sang IDE cá nhân.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Chia sẻ & Remix</h3>
  <div class="grid grid-cols-2 gap-3 text-slate-750 text-xs font-light">
    <div class="p-3 rounded-xl bg-blue-50/10 border border-blue-200/20">
      <h4 class="font-bold text-blue-900">Chia sẻ Nội bộ (Team)</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Bảo mật cao. Chỉ các thành viên cùng domain công ty mới được truy cập.</p>
    </div>
    <div class="p-3 rounded-xl bg-violet-50/10 border border-violet-200/20">
      <h4 class="font-bold text-violet-900">Phát hành Công khai</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Tạo link chia sẻ. Cho phép người nhận "remix" (sao chép code) về chat riêng.</p>
    </div>
  </div>
</div>`
      ]
    }
  },
  {
    id: "claude-artifacts-versions",
    title: {
      en: "1.6.3. Iterating and Managing Artifact Versions",
      vi: "1.6.3. Tinh chỉnh và Quản lý phiên bản Artifacts"
    },
    content: {
      en: `### Iterating and Managing Artifact Versions
Estimated time: 10 minutes

#### Iterating on Artifacts
One of the most powerful features of Artifacts is the ability to iterate on them. If the first output isn't perfect, you don't need to start over. Just tell Claude what changes to make, and it will update the artifact.

Each modification creates a **new version** of the artifact. You can see the version history controls in the bottom bar of the artifact window.

#### Rules for effective iteration:
1. **One change at a time:** Focus on adding one feature or making one style adjustment in each prompt. This makes debugging much easier.
2. **Be specific:** Instead of saying "make it prettier," say "increase the card padding, use a dark-blue header, and add subtle drop shadows."
3. **Build incrementally:** Start with the basic structure first, then implement interactive logic, and finally refine the visual styles.
4. **Use version control history:** You can click the left/right arrows next to the version indicator to view previous versions and switch back if a change breaks the behavior.`,
      vi: `### 1.6.3. Tinh chỉnh và Quản lý phiên bản Artifacts
Thời gian ước tính: 10 phút

#### Tinh chỉnh (Iterate) trên Artifacts
Một trong những tính năng mạnh nhất của Artifacts là khả năng nâng cấp chúng trực tiếp. Nếu sản phẩm đầu tiên chưa hoàn hảo, bạn không cần làm lại từ đầu. Chỉ cần nói với Claude cần sửa đổi gì, và nó sẽ cập nhật Artifact.

Mỗi lượt thay đổi sẽ tạo ra một **phiên bản mới (new version)**. Bạn có thể xem lịch sử phiên bản ở thanh điều khiển phía dưới cửa sổ Artifact.

#### Quy tắc tinh chỉnh hiệu quả:
1. **Thay đổi từng chi tiết một (One change at a time):** Chỉ yêu cầu thêm một tính năng hoặc chỉnh một điểm thiết kế trong mỗi prompt. Điều này giúp dễ tìm lỗi nếu có vấn đề phát sinh.
2. **Phản hồi cụ thể:** Thay vì nói "Làm đẹp hơn", hãy nói "Tăng khoảng cách giữa các thẻ (padding), dùng header màu xanh thẫm, thêm bóng đổ mờ".
3. **Xây dựng tăng dần (Build incrementally):** Thiết kế bố cục khung trước → Lập trình tính năng tương tác → Chỉnh văn phong phong cách → Xử lý lỗi biên.
4. **Lịch sử phiên bản:** Bạn có thể bấm các nút mũi tên cạnh số phiên bản để xem lại code và giao diện của các phiên bản cũ, giúp dễ dàng đối chiếu.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 6.3</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Iterating & Version Control</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Learn to modify, undo, and upgrade artifacts dynamically through simple chat feedback loops.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">The Incremental Loop</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Don't try to get a perfect dashboard in one prompt. Build in layers for complex applications.</p>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs font-light">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850">1. Structure First</h4>
      <p class="text-[10px] text-slate-605 mt-1 font-sans">Get the columns, tables, and raw items set up.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850">2. Add Logic</h4>
      <p class="text-[10px] text-slate-605 mt-1 font-sans">Inject dynamic math calculations and safety warnings.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850">3. Style Polish</h4>
      <p class="text-[10px] text-slate-605 mt-1 font-sans">Refine colors, hover styles, and font sizes.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Version Management Controls</h3>
  <ul class="list-disc pl-5 text-xs md:text-sm font-light text-slate-700 space-y-1.5">
    <li><strong>Version Toggle:</strong> Use bottom-bar arrows to jump back and forth to previous builds.</li>
    <li><strong>Zero Code Loss:</strong> Reverting does not lose your changes. You can copy historical scripts and restore them.</li>
    <li><strong>Visual Comparison:</strong> Compare the differences between current and past versions to trace edits.</li>
  </ul>
</div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 6.3</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Tinh chỉnh & Quản lý phiên bản</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Tìm hiểu cách sửa đổi, hoàn tác và nâng cấp Artifacts trực tiếp thông qua phản hồi dạng chat.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Quy trình Nâng cấp Dần</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Đừng cố tạo ra một công cụ hoàn hảo ngay lập tức. Hãy xây dựng theo từng lớp đối với các công cụ phức tạp.</p>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs font-light">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850">1. Dựng khung trước</h4>
      <p class="text-[10px] text-slate-600 mt-1">Thiết kế bảng biểu, các cột và ô nhập liệu thô.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850">2. Lập trình logic</h4>
      <p class="text-[10px] text-slate-600 mt-1">Cài đặt công thức tính toán và các cảnh báo an toàn động.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850">3. Trau chuốt thẩm mỹ</h4>
      <p class="text-[10px] text-slate-600 mt-1">Tinh chỉnh màu sắc, hiệu ứng hover và cỡ chữ.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Hệ thống quản lý phiên bản</h3>
  <ul class="list-disc pl-5 text-xs md:text-sm font-light text-slate-700 space-y-1.5">
    <li><strong>Chuyển đổi phiên bản:</strong> Dùng các nút mũi tên ở thanh dưới cùng để quay lại phiên bản cũ hoặc đi tới phiên bản mới.</li>
    <li><strong>Không mất mã nguồn:</strong> Hoàn tác phiên bản cũ không làm mất các thay đổi hiện tại. Bạn có thể copy code cũ bất kỳ lúc nào.</li>
    <li><strong>So sánh trực quan:</strong> Đối chiếu giao diện và mã nguồn giữa các phiên bản để theo dõi tiến độ tinh chỉnh.</li>
  </ul>
</div>`
      ]
    }
  },
  {
    id: "claude-artifacts-exercises",
    title: {
      en: "1.6.4. Artifact Best Practices and Exercises",
      vi: "1.6.4. Thực hành và Nguyên tắc tối ưu Artifacts"
    },
    content: {
      en: `### Artifact Best Practices and Exercises
Estimated time: 10 minutes

#### Tips for getting the most from artifacts
- **Be specific about what you want:** Describe concrete strength grades (B25, B30), steel groups (CB400-V), and exact calculation formulas.
- **Describe the end user:** Design choices change based on target audience. Site inspectors need clean tables; design managers need dashboards.
- **Iterate incrementally:** Focus on one layout issue or load formula per prompt.
- **Request artifacts when needed:** Ask Claude to "output this tool as an interactive React artifact" to get a clean dedicated interface.

---

#### Anti-patterns with Artifacts
- **Over-stuffing:** Packing the calculations of an entire high-rise building into a single React file. Keep them focused and split.
- **Leaking Secrets:** Publishing public links of artifacts containing private project drawings or client budgets.
- **Static Templates:** Hardcoding member dimensions instead of building customizable input sliders.

---

#### Exercises
1. **Flowchart Challenge (5 mins):** Ask Claude to generate a flowchart for the design change order approval pipeline between the site engineer, BIM coordinator, and lead structural engineer using Mermaid.
2. **Rebar Calculator Prototype (10 mins):** Ask Claude: "Create an interactive React component that allows me to input concrete compressive strength (B25, B30, etc.), steel grade (CB300-V, CB400-V), beam height/width, and calculates the minimum and maximum rebar area limits." Iterate on the design and styling.`,
      vi: `### 1.6.4. Thực hành và Nguyên tắc tối ưu Artifacts
Thời gian ước tính: 10 phút

#### 5 Tips để tăng ROI Artifacts
1. **Mô tả cụ thể thông số vật liệu:** Cung cấp rõ ràng công thức, mác bê tông (B25, B30), nhóm thép (CB300-V, CB400-V) và quy chuẩn áp dụng.
2. **Xác định đối tượng sử dụng:** Thiết kế giao diện và chức năng sẽ thay đổi nếu người dùng là kỹ sư công trường (cần bảng biểu đối chiếu nhanh) hay khách hàng (cần mô hình trực quan).
3. **Chỉnh sửa từng bước nhỏ:** Chỉ yêu cầu thêm một công thức tải trọng hoặc chỉnh sửa một nút bấm trong mỗi lượt chat.
4. **Chủ động yêu cầu tạo Artifact:** Nhập thêm cụm từ "dưới dạng React artifact tương tác" để buộc Claude xuất ra bảng tính riêng.
5. **Đóng gói biểu mẫu dầm sàn mẫu:** Đóng gói các form thuyết minh tính toán hoặc bảng tổng hợp khối lượng thành reusable templates để dùng lâu dài.

---

#### Anti-patterns cần tránh
- ❌ **Nhồi nhét quá nhiều tính năng:** Cố nén toàn bộ hệ thống dầm sàn của một công trình lớn vào một trang HTML. Hãy chia nhỏ cấu kiện.
- ❌ **Phát hành dữ liệu nhạy cảm:** Bấm publish public các Artifacts chứa thông tin bản vẽ bảo mật hoặc dự toán ngân sách của công ty.
- ❌ **Cố định (hardcode) các thông số:** Không thiết kế các ô nhập chiều cao, chiều rộng dầm mà ghi thẳng số cố định vào code.

---

#### Bài tập thực hành
- **Bài tập 1 (5 phút):** Yêu cầu Claude tạo sơ đồ (flowchart) quy trình phê duyệt yêu cầu thay đổi thiết kế (Design Change Order) giữa kỹ sư công trường, điều phối viên BIM và kỹ sư kết cấu chính bằng Mermaid.
- **Bài tập 2 (10 phút):** Chat lệnh: "Build an interactive React dashboard letting me input concrete grade (B30), rebar grade (CB400-V), beam dimensions, and calculate required rebar area, showing warnings if reinforcement ratio violates TCVN standards." Thực hành chỉnh sửa màu sắc và lưu lại công cụ tương tác.`
  },
  slides: {
    en: [
      `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 6.4</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Best Practices & Practice</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Master common pitfalls and complete live exercises to unlock the maximum utility of Artifacts.</p>
</div>`,
      `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Anti-patterns to Avoid</h3>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs">
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-950 font-sans">📦 Giant Monoliths</h4>
      <p class="text-[10px] text-slate-605 mt-1 font-light font-sans">Avoid bundling too many features into one file. Split complex structural apps into separate modules.</p>
    </div>
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-950 font-sans">🔑 Leaking Keys</h4>
      <p class="text-[10px] text-slate-605 mt-1 font-light font-sans">Never write sensitive project drawings or database credentials inside published artifacts.</p>
    </div>
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-950 font-sans">📌 Static Code</h4>
      <p class="text-[10px] text-slate-605 mt-1 font-light font-sans">Do not hardcode parameters. Build input sliders so other engineers can customize dimensions.</p>
    </div>
  </div>
</div>`,
      `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Hands-on Exercises</h3>
  <p class="text-slate-750 text-xs md:text-sm font-light">Complete these exercises inside your workspace:</p>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700 pt-1">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850 font-sans">Task 1: Design Change flow</h4>
      <p class="text-[11px] text-slate-600 mt-1 font-sans">Prompt Claude to diagram your design change order pipeline between site, BIM, and structural teams using Mermaid.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-850 font-sans">Task 2: Rebar App</h4>
      <p class="text-[11px] text-slate-605 mt-1 font-sans">Build an app to calculate reinforcement areas. Customize the UI styles and warning thresholds.</p>
    </div>
  </div>
</div>`
    ],
    vi: [
      `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 6.4</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Thực hành & Tối ưu hóa</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Tránh các lỗi lập trình phổ biến và thực hiện các thử thách thực hành để tối đa hóa hiệu suất.</p>
</div>`,
      `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Anti-patterns cần tránh</h3>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs">
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-950 font-sans">📦 Khối đơn bản</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light font-sans">Không nhồi nhét quá nhiều tính năng. Hãy chia nhỏ cấu kiện dầm sàn thành các module riêng.</p>
    </div>
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-950 font-sans">🔑 Lộ mã bảo mật</h4>
      <p class="text-[10px] text-slate-605 mt-1 font-light font-sans">Tuyệt đối không lưu trữ bản vẽ thiết kế nhạy cảm hoặc API keys trong mã nguồn phát hành.</p>
    </div>
    <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
      <h4 class="font-bold text-red-950 font-sans">📌 Dữ liệu tĩnh</h4>
      <p class="text-[10px] text-slate-605 mt-1 font-light font-sans">Hạn chế ghi cứng các thông số hình học. Hãy thiết kế các thanh trượt nhập liệu linh hoạt.</p>
    </div>
  </div>
</div>`,
      `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Thử thách thực hành</h3>
  <p class="text-slate-750 text-xs md:text-sm font-light">Thực hành trực tiếp trong phiên chat của bạn:</p>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700 pt-1">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800 font-sans">Bài 1: Sơ đồ Thay đổi Thiết kế</h4>
      <p class="text-[11px] text-slate-600 mt-1 font-sans">Vẽ sơ đồ quy trình duyệt thay đổi thiết kế giữa công trường, BIM coordinator và kỹ sư kết cấu bằng Mermaid.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800 font-sans">Bài 2: Tính diện tích cốt thép</h4>
      <p class="text-[11px] text-slate-605 mt-1 font-sans">Xây dựng React component tính diện tích thép dầm chịu lực. Tùy biến CSS giao diện và các ngưỡng cảnh báo.</p>
    </div>
  </div>
</div>`
    ]
  }
},
{
    id: "claude-skills-intro",
    title: {
      en: "1.7.1. Introduction to Skills",
      vi: "1.7.1. Giới thiệu về Skills"
    },
    content: {
      en: `### Introduction to Skills
Estimated time: 10 minutes

#### What are Skills?
A Skill is a folder of instructions, scripts, and resources that Claude dynamically loads to improve performance on a specialized task.
Think of Skills as expertise packages — they teach Claude how to complete specific tasks in a repeatable, standardized way.

---

#### How Skills Work — Progressive Disclosure
This is the magic of Skills: they load progressively as needed, not all-at-once.
1. **STARTUP:** The name and description of each installed skill is loaded into the system prompt. Cost: ~30-50 tokens/skill. Claude "knows" the skill exists.
2. **USER PROMPT:** When a user prompt matches the description of a skill, Claude dynamically loads the full \`SKILL.md\` file into the active context.
3. **NESTED LOADING:** If the skill references other files (\`references/\`, \`assets/\`, \`scripts/\`), they are progressively loaded and run when needed.

This allows you to install dozens of skills without bloating your context window. Claude will only "wake up" the matching skill when the task fits.

---

#### Two Types of Skills
1. **Anthropic Skills (Built-in):** Skills created and maintained by Anthropic. Available to all paid users. Claude invokes them automatically when relevant:
   - **Excel (xlsx):** Create spreadsheets with formulas, models, and analysis.
   - **PowerPoint (pptx):** Create presentation decks.
   - **Word (docx):** Create reports and documents with formatting.
   - **PDF (pdf):** Generate PDF reports.
2. **Custom Skills:** Skills created by you or your organization for specialized workflows and domain-specific tasks. E.g., \`brand-voice-review\`, \`quarterly-variance-analysis\`, \`compliance-checklist\`.

---

#### Enabling Skills
Skills are in Feature Preview for Pro, Max, Team, and Enterprise users.
1. Go to **Settings** → **Capabilities**.
2. Toggle on **Code execution and file creation**.
3. Scroll down to the **Skills** section and toggle individual skills on/off.`,
      vi: `### 1.7.1. Giới thiệu về Skills
Thời gian ước tính: 10 phút

#### Mở đầu: Từ "biết" đến "làm đúng mỗi lần"
Bạn đã làm quarterly variance analysis ở công ty được 3 năm. Quy trình:
1. Pull số P&L từ ERP
2. So với budget sheet
3. Flag variance > 15% của revenue, > 10% của expenses
4. Categorize nguyên nhân (volume / price / mix / timing)
5. Viết summary memo cho CFO theo template specific

Mỗi quý lặp lại. Bạn có SOP 15 trang và nhớ rất rõ. Nhưng một đồng nghiệp mới vào sẽ phải mất tới 3 quý để có thể làm ra được một bản ghi chú giống bạn. Họ liên tục hỏi: "định dạng này đúng chưa?", "độ lệch 8% có cần flag không?".
Bạn dùng thử Claude. Quý 1 chạy tốt. Quý 2 Claude quên định dạng cũ. Quý 3 bạn lại phải tải lại 15 trang SOP lên.

Có kiến thức là một chuyện, nhưng luôn thực thi chuẩn xác theo quy trình là chuyện hoàn toàn khác.
Đây là lúc Skills phát huy tác dụng. Kỹ năng đóng gói toàn bộ các bước, biểu mẫu, tài liệu hướng dẫn và quy tắc văn phong thành một khối độc lập để Claude tự kích hoạt mỗi khi gặp tác vụ tương đồng.

---

#### Skills là gì?
Skill = folder của instructions, scripts, và resources mà Claude dynamically load để cải thiện hiệu suất trên các tác vụ chuyên biệt.
Hãy nghĩ về Skills giống như các gói chuyên môn nghiệp vụ được lưu trữ sẵn để hướng dẫn Claude làm việc nhất quán.

##### Cách Skills hoạt động — progressive disclosure
Đây là điểm đặc sắc của Skills: tải thông tin lũy tiến theo nhu cầu, tránh quá tải dữ liệu:
1. **STARTUP (Khởi động):** Tên + mô tả ngắn của từng Skill được nạp vào system prompt (chỉ tốn khoảng 30-50 tokens/skill). Claude nhận biết sự tồn tại của skill.
2. **USER PROMPT (Người dùng yêu cầu):** Khi yêu cầu của bạn khớp với mô tả của một kỹ năng, Claude tự động nạp toàn bộ file \`SKILL.md\` vào ngữ cảnh chat.
3. **NESTED LOADING (Nạp phân tầng):** Nếu kỹ năng cần liên kết các file bổ trợ khác (\`references/\`, \`assets/\`...), Claude sẽ tự động đọc và chạy chúng khi cần.

Nhờ đó, bạn có thể cài 50 kỹ năng cùng lúc mà không làm phình dung lượng chat. Claude chỉ thức tỉnh kỹ năng phù hợp nhất.

---

#### 2 Loại Skills
1. **Anthropic Skills (Tích hợp sẵn):** Do Anthropic xây dựng và quản lý, có sẵn cho mọi tài khoản trả phí. Claude tự kích hoạt khi phát hiện yêu cầu tạo file:
   - **Excel (xlsx):** Thiết lập bảng tính Excel có sẵn công thức tính và biểu đồ.
   - **PowerPoint (pptx):** Tạo slide thuyết trình hoàn chỉnh.
   - **Word (docx):** Thiết lập báo cáo văn bản có định dạng chuyên nghiệp.
   - **PDF (pdf):** Xuất bản báo cáo định dạng PDF.
2. **Custom Skills (Kỹ năng tùy chỉnh):** Do bạn hoặc tổ chức của bạn xây dựng để phục vụ các quy trình riêng biệt.

---

#### Kích hoạt Skills (Enable Skills)
Skills hiện đang ở chế độ Feature Preview cho Pro, Max, Team và Enterprise.
1. Vào **Settings** → **Capabilities**.
2. Bật tính năng **Code execution and file creation**.
3. Cuộn xuống phần **Skills** và bật/tắt các kỹ năng tương ứng.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 7.1</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Introduction to Skills</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Packaging workflows, resource assets, and runtime logic into modular expertise packets.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Progressive Disclosure</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">How Claude loads massive skills directories incrementally without overloading your context window.</p>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs font-light">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">1. Startup</h4>
      <p class="text-[10px] text-slate-600 mt-1">Loads name + description into system prompt (~30 tokens).</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">2. Match</h4>
      <p class="text-[10px] text-slate-600 mt-1">If the user prompt matches, the main <code>SKILL.md</code> gets loaded.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">3. Run</h4>
      <p class="text-[10px] text-slate-600 mt-1">Claude executes scripts and opens files in the sandbox dynamically.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Standard Built-in Abilities</h3>
  <div class="grid grid-cols-4 gap-2 pt-1 text-slate-750 text-xs">
    <div class="p-2.5 bg-blue-50/10 border border-blue-200/20 rounded-xl text-center">
      <span class="text-lg">📊</span>
      <h4 class="font-bold text-blue-900 mt-1">Excel</h4>
      <p class="text-[9px] text-slate-600 font-light mt-0.5">Models & Formulas</p>
    </div>
    <div class="p-2.5 bg-blue-50/10 border border-blue-200/20 rounded-xl text-center">
      <span class="text-lg">📝</span>
      <h4 class="font-bold text-blue-900 mt-1">Word</h4>
      <p class="text-[9px] text-slate-600 font-light mt-0.5">Formatted Docs</p>
    </div>
    <div class="p-2.5 bg-blue-50/10 border border-blue-200/20 rounded-xl text-center">
      <span class="text-lg">📺</span>
      <h4 class="font-bold text-blue-900 mt-1">PowerPoint</h4>
      <p class="text-[9px] text-slate-600 font-light mt-0.5">Presentations</p>
    </div>
    <div class="p-2.5 bg-blue-50/10 border border-blue-200/20 rounded-xl text-center">
      <span class="text-lg">📕</span>
      <h4 class="font-bold text-blue-900 mt-1">PDF</h4>
      <p class="text-[9px] text-slate-600 font-light mt-0.5">Static Reports</p>
    </div>
  </div>
</div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 7.1</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Giới thiệu về Skills</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Đóng gói quy trình xử lý, tài liệu bổ trợ và logic thực thi thành các khối kỹ năng mô-đun hóa.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Cơ chế Tải Lũy tiến</h3>
  <p class="text-slate-700 text-xs md:text-sm font-light leading-relaxed">Cách Claude nạp các thư mục kỹ năng dung lượng lớn mà không làm tràn bộ nhớ ngữ cảnh của bạn.</p>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs font-light">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">1. Khởi động</h4>
      <p class="text-[10px] text-slate-600 mt-1">Nạp tên + mô tả ngắn vào system prompt để Claude biết sự tồn tại (~30 tokens).</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">2. So khớp</h4>
      <p class="text-[10px] text-slate-600 mt-1">Khi yêu cầu khớp mô tả, file cấu trúc <code>SKILL.md</code> chính sẽ được nạp.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">3. Thực thi</h4>
      <p class="text-[10px] text-slate-600 mt-1">Claude chạy các script hoặc mở tài liệu bổ trợ trong sandbox khi cần.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Kỹ năng Tích hợp Sẵn có</h3>
  <div class="grid grid-cols-4 gap-2 pt-1 text-slate-750 text-xs">
    <div class="p-2.5 bg-blue-50/10 border border-blue-200/20 rounded-xl text-center">
      <span class="text-lg">📊</span>
      <h4 class="font-bold text-blue-900 mt-1">Excel</h4>
      <p class="text-[9px] text-slate-600 font-light mt-0.5">Bảng tính & Hàm</p>
    </div>
    <div class="p-2.5 bg-blue-50/10 border border-blue-200/20 rounded-xl text-center">
      <span class="text-lg">📝</span>
      <h4 class="font-bold text-blue-900 mt-1">Word</h4>
      <p class="text-[9px] text-slate-600 font-light mt-0.5">Tài liệu văn bản</p>
    </div>
    <div class="p-2.5 bg-blue-50/10 border border-blue-200/20 rounded-xl text-center">
      <span class="text-lg">📺</span>
      <h4 class="font-bold text-blue-900 mt-1">PPT</h4>
      <p class="text-[9px] text-slate-600 font-light mt-0.5">Slide thuyết trình</p>
    </div>
    <div class="p-2.5 bg-blue-50/10 border border-blue-200/20 rounded-xl text-center">
      <span class="text-lg">📕</span>
      <h4 class="font-bold text-blue-900 mt-1">PDF</h4>
      <p class="text-[9px] text-slate-600 font-light mt-0.5">Báo cáo tĩnh</p>
    </div>
  </div>
</div>`
      ]
    }
  },
{
    id: "claude-skills-packaging",
    title: {
      en: "1.7.2. Packaging Workflows with Custom Skills",
      vi: "1.7.2. Đóng gói quy trình với Custom Skills"
    },
    content: {
      en: `### Packaging Workflows with Custom Skills
Estimated time: 10 minutes

The real power of Skills comes from creating your own. The easiest way is to create them through a conversation with Claude. Claude handles the technical structure.

#### The 4-Step Process:
1. **Start a new chat and declare your intent:** E.g., "I want to create a skill for calculating wind loads according to TCVN 2737:2023."
2. **Answer Claude's questions:** Claude will interview you about building parameters (height, location, terrain category, aerodynamic coefficients, etc.).
3. **Upload reference materials:** Upload the wind load code, building geometry templates, or past calculation reports you are proud of.
4. **Save the skill:** Claude will generate a file containing the properly structured skill. Save it and it is ready.

You can view your skills in the **Customize** tab in the left sidebar.

---

#### Custom Skill File Structure
When generated, a Skill is packaged in a structured directory:
\`\`\`text
calculate-wind-loads/
├── SKILL.md                           (instructions + entry point description)
├── references/
│   ├── tcvn-2737-2023-wind.md         (wind zone pressure definitions)
│   └── terrain-roughness.md           (terrain coefficients k(z) rules)
├── assets/
│   ├── calculation-report-template.docx
│   └── wind-load-calculator.xlsx
└── scripts/
    └── calculate_wind_pressure.py     (aerodynamic and height calculations script)
\`\`\`

---

#### Case Study: Custom Skill "calculate-wind-loads"
**Setup Conversation:**
- *User:* "I want to create a skill for calculating wind loads according to TCVN 2737:2023."
- *Claude:* "Great. Let me understand your workflow. Some questions: [building height, geographic location, terrain category (A, B, or C), aerodynamic coefficient Ce, etc.]"
- *User (answers):* "Building height 45m. Location: Hanoi (Zone II-B, Wo = 0.95 kPa). Terrain category B. Aerodynamic coefficient Ce = +0.8 (windward) and -0.5 (leeward)."

Next time, the user uploads building geometry data and types: "Calculate wind load for Landmark Tower." Claude matches the skill, loads the TCVN 2737:2023 references, executes the Python script to compute height-varying wind pressure, and generates a formatted calculation sheet.`,
      vi: `### 1.7.2. Đóng gói quy trình với Custom Skills
Thời gian ước tính: 10 phút

Sức mạnh thực tế của Skills nằm ở việc bạn tự thiết lập kỹ năng tùy chỉnh để tự động hóa công việc chuyên môn xây dựng của mình.

#### Quy trình 4 bước tạo Kỹ năng:
1. **Khai báo mục tiêu trong chat mới:** "Tôi muốn tạo một kỹ năng giúp tính toán tải trọng gió cho công trình cao tầng theo TCVN 2737:2023."
2. **Trả lời phỏng vấn của Claude:** Claude sẽ hỏi bạn về các thông số hình học công trình (chiều cao, mặt bằng), địa điểm xây dựng (để xác định phân vùng áp lực gió), dạng địa hình (A, B, hay C), hệ số khí động Ce, v.v.
3. **Upload tài liệu tham khảo:** Tải lên tiêu chuẩn TCVN 2737:2023 (hoặc các trích lục liên quan), file thuyết minh tính toán mẫu đã được duyệt hoặc bảng tính mẫu.
4. **Lưu kỹ năng:** Claude sẽ tự đóng gói các file thành một thư mục chuẩn hóa và lưu vào hệ thống của bạn.

---

#### Cấu trúc thư mục Kỹ năng (Skill Directory)
Một Kỹ năng khi được tạo ra sẽ có cấu trúc thư mục như sau:
\`\`\`text
calculate-wind-loads/
├── SKILL.md                           (chỉ dẫn chính + mô tả kỹ năng)
├── references/
│   ├── tcvn-2737-2023-wind.md         (định nghĩa phân vùng áp lực gió theo địa giới)
│   └── terrain-roughness.md           (quy chuẩn xác định hệ số k(z) theo dạng địa hình A, B, C)
├── assets/
│   ├── calculation-report-template.docx (mẫu thuyết minh tính toán)
│   └── wind-load-calculator.xlsx      (bảng tính Excel mẫu)
└── scripts/
    └── calculate_wind_pressure.py     (code python tự động hóa tính toán hệ số khí động và áp lực gió)
\`\`\`

---

#### Case Study: Custom Skill "calculate-wind-loads"
**Hội thoại cài đặt ban đầu:**
- *User:* "Tôi muốn tạo một kỹ năng tính toán tải trọng gió theo TCVN 2737:2023."
- *Claude:* "Rất sẵn lòng. Hãy giúp tôi hiểu quy trình của bạn: [chiều cao công trình, địa điểm, dạng địa hình, hệ số khí động...]"
- *User (trả lời):* "Công trình cao 45m. Địa điểm tại Hà Nội (Vùng II-B, Wo = 0.95 kPa). Dạng địa hình B. Hệ số khí động Ce = +0.8 (mặt đón gió) và -0.5 (mặt khuất gió)."

Lần tính toán tiếp theo, user chỉ cần tải lên file dữ liệu hình học tòa nhà Landmark Tower rồi gõ: "Tính toán tải trọng gió Landmark Tower". Claude tự so khớp kỹ năng → nạp tri thức tiêu chuẩn TCVN 2737:2023 → gọi script Python thực thi tính toán phân bố áp lực gió theo chiều cao và xuất file thuyết minh kết quả chuẩn chỉnh.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 7.2</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Building Custom Skills</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Convert standard operating procedures (SOPs) into executable code sandboxes via conversation.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">The 4-Step Creation Pipeline</h3>
  <div class="grid grid-cols-4 gap-2 pt-1 text-slate-700 text-xs">
    <div class="p-2 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">1. Declare</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Tell Claude: "I want to create a skill for [workflow]."</p>
    </div>
    <div class="p-2 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">2. Interview</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Answer Claude's questions about logic, tone, and goals.</p>
    </div>
    <div class="p-2 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">3. Ingest</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Upload successful historical reports or templates.</p>
    </div>
    <div class="p-2 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">4. Compile</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Save the generated packages into your Customize panel.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Anatomy of a Skill Package</h3>
  <p class="text-slate-700 text-xs font-light">A Skill directory organizes procedural code, instructions, and templates:</p>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs font-light">
    <div class="p-3 bg-violet-500/5 border border-violet-550/10 rounded-xl">
      <h4 class="font-bold text-violet-900">SKILL.md</h4>
      <p class="text-[10px] text-slate-600 mt-1">Main instructions, constraints, and process flow directives.</p>
    </div>
    <div class="p-3 bg-emerald-500/5 border border-emerald-555/10 rounded-xl">
      <h4 class="font-bold text-emerald-900">assets/ & references/</h4>
      <p class="text-[10px] text-slate-600 mt-1">Templates (.docx, .xlsx) and background manuals (.md).</p>
    </div>
    <div class="p-3 bg-blue-500/5 border border-blue-555/10 rounded-xl">
      <h4 class="font-bold text-blue-900">scripts/</h4>
      <p class="text-[10px] text-slate-600 mt-1">Executable code scripts (Python/JS) to automate math or reports.</p>
    </div>
  </div>
</div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 7.2</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Thiết lập Custom Skills</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Chuyển đổi các quy trình vận hành tiêu chuẩn (SOP) thành gói kỹ năng thực thi thông qua trò chuyện tự nhiên.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Quy trình 4 bước kiến tạo Kỹ năng</h3>
  <div class="grid grid-cols-4 gap-2 pt-1 text-slate-700 text-xs">
    <div class="p-2 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">1. Khai báo</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Nói với Claude: "Tôi muốn tạo một kỹ năng cho [tên nghiệp vụ]."</p>
    </div>
    <div class="p-2 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">2. Phỏng vấn</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Trả lời các câu hỏi làm rõ logic, định dạng và mục tiêu.</p>
    </div>
    <div class="p-2 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">3. Nạp mẫu</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Upload các file văn bản, template hoặc báo cáo mẫu đạt chuẩn.</p>
    </div>
    <div class="p-2 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-800">4. Đóng gói</h4>
      <p class="text-[10px] text-slate-600 mt-1 font-light">Lưu gói kỹ năng vừa tạo vào tài khoản trong tab Customize.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Cấu trúc của một Gói Kỹ năng</h3>
  <p class="text-slate-700 text-xs font-light">Một thư mục kỹ năng quản lý chặt chẽ các tài liệu bổ trợ và mã thực thi:</p>
  <div class="grid grid-cols-3 gap-2.5 pt-1 text-slate-700 text-xs font-light">
    <div class="p-3 bg-violet-500/5 border border-violet-550/10 rounded-xl">
      <h4 class="font-bold text-violet-900">SKILL.md</h4>
      <p class="text-[10px] text-slate-600 mt-1">Hướng dẫn chính, các bước nghiệp vụ và điều kiện ràng buộc.</p>
    </div>
    <div class="p-3 bg-emerald-500/5 border border-emerald-555/10 rounded-xl">
      <h4 class="font-bold text-emerald-900">assets/ & references/</h4>
      <p class="text-[10px] text-slate-600 mt-1">Các file biểu mẫu chuẩn (.xlsx, .docx) và hướng dẫn chi tiết (.md).</p>
    </div>
    <div class="p-3 bg-blue-500/5 border border-blue-555/10 rounded-xl">
      <h4 class="font-bold text-blue-900">scripts/</h4>
      <p class="text-[10px] text-slate-600 mt-1">Đoạn code lập trình (Python/JS) để tự động hóa các phép toán khó.</p>
    </div>
  </div>
</div>`
      ]
    }
  },
{
    id: "claude-skills-execution",
    title: {
      en: "1.7.3. File Execution, Security, and Projects vs. Skills",
      vi: "1.7.3. Thực thi file, Bảo mật và So sánh Projects vs. Skills"
    },
    content: {
      en: `### File Execution, Security, and Projects vs. Skills
Estimated time: 15 minutes

#### File Execution — Working with Real Files
Skills allow Claude to work with your actual files in a sandboxed environment. Upload slides, spreadsheets, or contracts, and Claude can:
- Create slides based on data.
- Perform calculations and analysis.
- Generate formatted document versions.

*Note: In Chat, Claude creates a new version of the document instead of editing the original file in place.*

##### Requirement: Network Access Toggle
To use these capabilities, allow Claude to access external data sources by toggling "Allow limited network access" on when prompted.

---

#### Security Considerations
Skills can contain executable code. Use them thoughtfully.
- **Safe Practices:** Only install custom Skills from trusted sources (your organization, verified developers). Anthropic's built-in Skills are thoroughly tested and maintained. Custom Skills you upload are private to your individual account.
- **Red Flags When Installing Custom Skills:** Unknown sources or anonymous GitHub repositories; code containing obfuscated logic; network calls to external servers that are not clearly explained.

---

#### Skills vs. Projects — When to Use Which?
Simple rule: **Projects store knowledge. Skills perform tasks.**

| Feature | Projects (Knowledge Hubs) | Skills (Procedural Engines) |
| :--- | :--- | :--- |
| **Primary Purpose** | Store the **WHAT** (context, templates, guidelines) | Define the **HOW** (rules, workflow orders, actions) |
| **Scope** | Shared across chats within a project container | Portable across environments (web, API, Claude Code) |
| **Content** | Static PDFs, TXT, CSV, Google Drive links | Executable \`SKILL.md\`, code scripts, document templates |

##### Combined Use Case:
- **Project "Customer Hub"** contains customer profiles, transcripts, and account metrics.
- **Custom Skill "customer-qbr-prep"** defines the process of generating QBR slides.
- **Flow:** You start a chat in the Project, say "Prep QBR for Acme Corp," the skill triggers, pulls Acme Corp profile from the project knowledge, and outputs QBR slides.

---

#### Anti-patterns with Skills
- **Creating too narrow skills:** 15 skills for 15 slight variations of the same task. Use parameters instead.
- **Too generic skills:** A "write content" skill with no specific guidelines provides no extra value.
- **Installing untrusted skills** without auditing their code.
- **Confusing Skills with Projects:** Do not use a skill purely to store static reference PDFs.`,
      vi: `### 1.7.3. Thực thi file, Bảo mật và So sánh Projects vs. Skills
Thời gian ước tính: 15 phút

#### Thực thi file — Làm việc với tài liệu thực tế
Claude có khả năng tương tác trực tiếp với các file bạn gửi lên trong môi trường sandbox: đọc dữ liệu bảng tính, chèn thêm slide mới, gợi ý các chỉnh sửa trên file Word, trích xuất báo cáo PDF. Claude sẽ tạo ra một phiên bản mới của file để bạn tải về, giữ nguyên file gốc của bạn.

*Yêu cầu:* Bạn cần bật tùy chọn "Allow limited network access" khi được nhắc để Claude có thể kết nối các nguồn lực tương tác bên ngoài.

---

#### Lưu ý về bảo mật (Security)
Vì các kỹ năng có thể chạy code lập trình, bạn cần lưu ý:
- **Thực hành an toàn:** Chỉ cài đặt Custom Skills từ các nguồn đáng tin cậy. Các kỹ năng có sẵn của Anthropic đã được kiểm duyệt nghiêm ngặt. Các kỹ năng bạn tự tạo là hoàn toàn riêng tư cho tài khoản của bạn.
- **Dấu hiệu đáng ngờ (Red flags):** Kỹ năng từ GitHub không rõ nguồn gốc, chứa mã nguồn mã hóa hoặc đòi hỏi kết nối với server bên ngoài không rõ lý do.
- *Lời khuyên:* Hãy bắt đầu với kỹ năng có sẵn của Anthropic hoặc kỹ năng bạn tự tạo cho mình.

---

#### Phân biệt Projects và Skills
Quy tắc đơn giản: **Projects lưu trữ thông tin. Skills thực hiện quy trình.**

| Tính năng | Projects (Kho thông tin) | Skills (Quy trình thực thi) |
| :--- | :--- | :--- |
| **Mục đích chính** | Lưu trữ cái **GÌ** (ngữ cảnh, file tài liệu, dữ liệu nền) | Định nghĩa làm **NHƯ THẾ NÀO** (các bước, quy chuẩn, hành động) |
| **Phạm vi hoạt động** | Chỉ có giá trị trong không gian chat của dự án đó | Có thể mang đi chạy ở nhiều môi trường (web, API, Claude Code) |
| **Dạng nội dung** | PDFs tĩnh, CSV, TXT, liên kết Google Drive | Thư mục gồm \`SKILL.md\`, code python/JS, file mẫu |

*Sự kết hợp hoàn hảo:* Kỹ sư kết cấu tạo Project "Landmark Tower" chứa hồ sơ bản vẽ kiến trúc và khảo sát địa chất, kết hợp Custom Skill "calculate-wind-loads" để khi gõ "Tính toán tải trọng gió Landmark Tower", kỹ năng sẽ tự động lấy thông tin kích thước từ Project để tính toán và điền kết quả vào file thuyết minh mẫu.

---

#### Anti-patterns với Skills
- ❌ **Tạo kỹ năng quá hẹp:** Tạo 15 kỹ năng riêng biệt cho 15 loại dầm khác nhau. Thay vào đó, hãy viết một kỹ năng tính dầm linh hoạt nhận tham số đầu vào.
- ❌ **Kỹ năng quá chung chung:** Tạo kỹ năng "Thiết kế kết cấu" nhưng không có quy tắc, công thức hay dẫn chiếu tiêu chuẩn cụ thể sẽ không mang lại kết quả chính xác hơn Claude mặc định.
- ❌ **Cài đặt kỹ năng trôi nổi trên internet** mà không rà soát mã nguồn code Python/JS chạy trong sandbox.
- ❌ **Nhầm lẫn giữa Skills và Projects:** Tạo một kỹ năng chỉ để lưu trữ file PDF tiêu chuẩn xây dựng tĩnh thay vì lập dự án để lưu trữ.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 7.3</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">File Execution, Security & Projects vs. Skills</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Understand security sandboxing, network access, and the ultimate synergy of WHAT vs. HOW.</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Projects vs. Skills</h3>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-750 pt-1">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900">📂 Projects (The WHAT)</h4>
      <p class="text-[11px] text-slate-600 mt-1">Information container. Holds guidelines, client history, specs, and specific document archives.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900">⚙️ Skills (The HOW)</h4>
      <p class="text-[11px] text-slate-600 mt-1">Procedural engine. Holds the workflow steps, scripts, and template output generation engines.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Security Rules of Engagement</h3>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700 pt-1">
    <div class="p-3 bg-emerald-50/5 border border-emerald-250/20 rounded-xl">
      <h4 class="font-bold text-emerald-850">✅ Trusted Zone</h4>
      <ul class="list-disc pl-4 mt-1 text-[10px] text-slate-600 space-y-0.5">
        <li>Official Anthropic Built-ins.</li>
        <li>Custom Skills created by yourself.</li>
        <li>Admin-approved enterprise folders.</li>
      </ul>
    </div>
    <div class="p-3 bg-red-50/5 border border-red-250/20 rounded-xl">
      <h4 class="font-bold text-red-850">⚠️ Risk Zone (Red Flags)</h4>
      <ul class="list-disc pl-4 mt-1 text-[10px] text-slate-655 space-y-0.5">
        <li>Obfuscated code/scripts.</li>
        <li>Unverified GitHub repositories.</li>
        <li>Unnecessary external network requests.</li>
      </ul>
    </div>
  </div>
</div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 7.3</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Thực thi, Bảo mật & So sánh Projects vs. Skills</h2>
  <p class="text-slate-655 max-w-md mx-auto font-light text-sm md:text-base">Nắm rõ cơ chế chạy thử nghiệm an toàn, phân biệt giữa lưu trữ tri thức (Cái gì) và thực thi quy trình (Thế nào).</p>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">So sánh Projects vs. Skills</h3>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-750 pt-1">
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900">📂 Projects (Cái GÌ)</h4>
      <p class="text-[11px] text-slate-600 mt-1">Nơi lưu trữ thông tin nền, guideline, lịch sử tài liệu, specs và ghi chú trao đổi của khách hàng.</p>
    </div>
    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
      <h4 class="font-bold text-slate-900">⚙️ Skills (Làm THẾ NÀO)</h4>
      <p class="text-[11px] text-slate-600 mt-1">Đóng gói quy trình, các bước hành động, đoạn code tính toán và biểu mẫu xuất file đầu ra.</p>
    </div>
  </div>
</div>`,
        `<div class="space-y-4 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Nguyên tắc Bảo mật Kỹ năng</h3>
  <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700 pt-1">
    <div class="p-3 bg-emerald-50/5 border border-emerald-250/20 rounded-xl">
      <h4 class="font-bold text-emerald-850">✅ Vùng An toàn</h4>
      <ul class="list-disc pl-4 mt-1 text-[10px] text-slate-600 space-y-0.5">
        <li>Các Kỹ năng mặc định của Anthropic.</li>
        <li>Kỹ năng tùy chỉnh do chính bạn viết.</li>
        <li>Kho tri thức được Admin phê duyệt.</li>
      </ul>
    </div>
    <div class="p-3 bg-red-50/5 border border-red-250/20 rounded-xl">
      <h4 class="font-bold text-red-850">⚠️ Vùng Cảnh giác (Red flags)</h4>
      <ul class="list-disc pl-4 mt-1 text-[10px] text-slate-655 space-y-0.5">
        <li>Mã lập trình bị mã hóa khó hiểu.</li>
        <li>Repository trôi nổi không rõ nguồn gốc.</li>
        <li>Yêu cầu gọi mạng ngoài bất thường.</li>
      </ul>
    </div>
  </div>
</div>`
      ]
    }
  }
];
