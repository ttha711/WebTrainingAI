export const claude101Lessons = [
  {
    id: "intro-constitutional-ai",
    title: {
  "en": "1.1. Intro & Constitutional AI Principles",
  "vi": "1.1. Mở đầu & Nguyên tắc Constitutional AI"
},
    content: {
      en: `### Introduction: Your Design & Engineering Partner

Imagine this scenario:
Yesterday, visiting a new site or reviewing a project brief, you had an idea — a long-span structural truss system to maximize column-free space? A sustainable green facade design that reduces thermal load? Something innovative enough to keep you awake. That night, you quickly jotted down 3 lines of sketch notes on your tablet and went to sleep.

This morning, you opened your laptop, planning to develop it. But immediately, the familiar barrier went up:
- "To turn this design concept into a proposal, I need to check feasibility. That needs cross-referencing building codes, researching similar span solutions, and compiling a material comparison."
- "But to research and calculate seriously, I need at least half a day. Who has half a day between 4 project coordination meetings today?"
- "Let's leave it for the weekend."

By the weekend, other site emergencies come up. Next week, the design concept has cooled down. Next month, you don't even remember what those 3 lines of sketch notes meant.

This is the silent death of 90% of good design ideas. Not because they are bad, but because between the "idea" and the "first draft proposal you can show a client" lies a massive gap of manual labor — researching standards, cross-referencing catalogs, drafting, doing preliminary calculations, and setting up coordinator alignments...

Now, reimagine. But this time, next to you is a thinking partner — a collaborator who:
- Remembers the sketch notes and truss dimensions you typed last night (Memory)
- Reads 20 pages of structural Eurocodes or TCVN standards with you, returning a compliance summary (Research)
- Already has your firm's drawing standards, Revit family libraries, and typical report templates (Projects)
- Turns the design concept into calculation reports, coordinate grids, or structural schedules in one chat (Artifacts + Skills)
- Follows you from office laptop to site mobile, BIM 360 to Slack, Google Drive to Autodesk (Connectors)
- And while you are doing site inspection, continues running wind-load calculations in the background (Cowork, scheduled tasks)

The design is still yours. Context, engineering judgment, and responsibility — still yours. But the working ceiling — the gap from "concept" to "first design proposal" — is lowered from weeks to days, from days to hours.

That is Claude.

---

### Claude — Technical Definition

Claude is an AI assistant built by Anthropic (an AI safety research company in San Francisco). Unlike simple "FAQ chatbots", Claude is designed to:
- Hold a large amount of information in mind at once (massive context window)
- Follow instructions regarding style, tone, and constraints (steerability)
- Maintain ethical values (alignment — not intending to harm, deceive, or assist in illegal activities)
- Use tools when needed (web search, connectors, code execution...)
- Work long-term (agentic — executing multi-step tasks and self-organizing)

#### Constitutional AI — The Ethical Foundation of Claude

Claude is trained using a method called **Constitutional AI**. Put simply: instead of just teaching the model "correct answers", Anthropic teaches the model a "constitution" — a set of principles about what it should and should not do.

3 core principles: Claude must be **Helpful, Harmless, and Honest**.

\`\`\`text
         ┌──────────────────────────────┐
         │        CONSTITUTIONAL AI     │
         │                              │
         │    ┌─────────┐  ┌─────────┐  │
         │    │ HELPFUL │  │HARMLESS │  │
         │    │ helpful │  │ do no   │  │
         │    │ & active│  │  harm   │  │
         │    └─────────┘  └─────────┘  │
         │          │          │        │
         │          └────┬─────┘        │
         │               ▼              │
         │          ┌─────────┐         │
         │          │ HONEST  │         │
         │          │truthful │         │
         │          │& honest │         │
         │          └─────────┘         │
         └──────────────────────────────┘
\`\`\`

What does this mean for you in practice?
- Claude will refuse explicitly (no corporate evasiveness) when you ask it to do something harmful, illegal, or biased.
- Claude will admit when it doesn't know rather than making up answers (honesty > sounding smart).
- Claude will explain the reason when refusing or when outputs are limited — transparency instead of a blackbox.

#### Steerable — Directional Control

This is an important point that is often overlooked. Claude is not an "independent AI" doing whatever it wants. Claude follows your instructions regarding:
- Tone of voice (formal / casual / empathetic / authoritative...)
- Output format (bullet points / prose / tables / JSON...)
- Length (1 sentence / 1 paragraph / 2 pages...)
- Persona (writing as a finance analyst, a teacher, a marketer...)
- Language (Vietnamese / English / mix)

If the response is not what you wanted, it's not because "the AI is broken" — it's a signal that your instructions weren't specific enough.`,
      vi: `### Mở đầu: Thiết kế và Kỹ thuật cần một đối tác

Hãy thử mường tượng cảnh này.
Hôm qua, khi đi khảo sát công trường hoặc xem xét hồ sơ nhiệm vụ thiết kế, bạn nảy ra một ý tưởng — một hệ giàn vì kèo nhịp lớn giúp tối ưu hóa không gian không cột? Hay một thiết kế mặt dựng xanh bền vững giúp giảm bức xạ nhiệt cho tòa nhà? Một ý tưởng đủ đột phá khiến bạn mất ngủ. Đêm đó, bạn nhanh chóng phác thảo vài dòng ghi chú trên máy tính bảng rồi đi ngủ.

Sáng nay, mở laptop định triển khai. Nhưng ngay lập tức, một rào cản quen thuộc dựng lên:
- "Để biến ý tưởng thiết kế này thành một đề xuất sơ bộ, mình cần đánh giá tính khả thi. Việc này đòi hỏi tra cứu tiêu chuẩn thiết kế, tham khảo các giải pháp nhịp tương tự, và lập bảng so sánh vật liệu."
- "Nhưng để nghiên cứu và tính toán nghiêm túc, mình cần ít nhất nửa ngày. Ai có thể rảnh nửa ngày giữa 4 cuộc họp giao ban dự án hôm nay cơ chứ?"
- "Thôi để cuối tuần vậy."

Đến cuối tuần, các sự cố phát sinh tại công trường lại ập đến. Tuần sau, ý tưởng thiết kế đã nguội. Tháng sau, bạn không còn nhớ vài dòng ghi chú trên máy tính bảng nói gì.

Đây là cái chết thầm lặng của 90% ý tưởng thiết kế tốt. Không phải vì chúng tệ. Mà vì giữa "ý tưởng thô" và "bản đề xuất đầu tiên có thể trình bày cho khách hàng" là một khoảng cách làm việc tay chân khổng lồ — tra cứu tiêu chuẩn, đối chiếu catalogue vật liệu, vẽ phác thảo sơ bộ, tính toán sơ bộ và điều phối mặt bằng các bộ môn...

Bây giờ thử mường tượng lại. Nhưng lần này, bên cạnh bạn có một thinking partner — một cộng sự chuyên môn:
- Ghi nhớ các ghi chú phác thảo và kích thước vì kèo bạn gõ tối qua (Memory)
- Đọc cùng bạn 20 trang tiêu chuẩn Eurocode hoặc TCVN, trả về báo cáo tóm tắt tính tuân thủ tiêu chuẩn (Research)
- Đã tích hợp sẵn tiêu chuẩn bản vẽ của công ty, thư viện Revit family, và mẫu báo cáo kỹ thuật tiêu chuẩn (Projects)
- Biến ý tưởng thiết kế thành báo cáo thuyết minh tính toán, sơ đồ lưới tọa độ hoặc bảng thống kê thép trong một cuộc trò chuyện (Artifacts + Skills)
- Đồng hành cùng bạn từ máy tính văn phòng đến thiết bị di động tại công trường, từ BIM 360 sang Slack, từ Google Drive sang Autodesk (Connectors)
- Và khi bạn đang đi nghiệm thu công trường, vẫn tiếp tục chạy các phép tính tải trọng gió ở chế độ nền (Cowork, scheduled tasks)

Thiết kế vẫn là của bạn. Ngữ cảnh, đánh giá chuyên môn kỹ thuật và trách nhiệm — vẫn của bạn. Nhưng cái trần làm việc — khoảng cách từ "ý tưởng" đến "bản đề xuất sơ bộ" — được hạ xuống từ tuần → ngày, từ ngày → giờ.

Đó là Claude.

---

### Claude — Định nghĩa kỹ thuật

Claude là một AI assistant được xây bởi Anthropic (một công ty nghiên cứu an toàn AI tại San Francisco). Không giống như "chatbot trả lời câu hỏi", Claude được thiết kế để:
- Giữ được một lượng lớn thông tin trong đầu cùng lúc (context window rất lớn)
- Tuân theo chỉ dẫn về style, tone, constraints (steerable — có thể điều hướng)
- Duy trì các giá trị đạo đức (aligned — không cố ý gây hại, lừa dối, hay làm việc bất hợp pháp)
- Dùng tools khi cần (web search, connectors, code execution…)
- Làm việc dài hơi (agentic — chạy nhiều bước, tự phân chia task)

#### Constitutional AI — Nền tảng đạo đức của Claude

Claude được huấn luyện theo phương pháp gọi là Constitutional AI. Nói đơn giản: thay vì chỉ dạy model "trả lời câu hỏi đúng", Anthropic dạy model một "hiến pháp" — một bộ nguyên tắc về việc gì nên và không nên.

3 nguyên tắc cốt lõi: Claude phải **helpful, harmless, honest**.

\`\`\`text
         ┌──────────────────────────────┐
         │        CONSTITUTIONAL AI     │
         │                              │
         │    ┌─────────┐  ┌─────────┐  │
         │    │ HELPFUL │  │HARMLESS │  │
         │    │ có ích  │  │ không   │  │
         │    │ thiết   │  │ gây hại │  │
         │    │ thực    │  │         │  │
         │    └─────────┘  └─────────┘  │
         │          │          │        │
         │          └────┬─────┘        │
         │               ▼              │
         │          ┌─────────┐         │
         │          │ HONEST  │         │
         │          │ trung   │         │
         │          │ thực    │         │
         │          └─────────┘         │
         └──────────────────────────────┘
\`\`\`

Thực tế điều này có nghĩa là gì với bạn?
- Claude sẽ từ chối một cách rõ ràng (không né tránh kiểu corporate) khi bạn hỏi cách làm thứ gì đó độc hại, bất hợp pháp, hay bias.
- Claude sẽ thừa nhận không biết thay vì bịa ra câu trả lời (honesty > sounding smart).
- Claude sẽ giải thích được lý do khi từ chối hoặc khi output có giới hạn — transparency thay vì blackbox.

#### Steerable — Có thể điều hướng

Đây là điểm quan trọng hay bị bỏ qua. Claude không phải một "AI độc lập" làm theo cách nó muốn. Claude tuân theo chỉ dẫn của bạn về:
- Tông giọng (formal / casual / empathetic / authoritative…)
- Format output (bullet / prose / tables / JSON…)
- Độ dài (1 câu / 1 đoạn / 2 trang…)
- Persona (viết như một finance analyst, một teacher, một marketer…)
- Ngôn ngữ (tiếng Việt / English / mix)

Nếu response không đúng ý, đó không phải "AI sai" — mà là tín hiệu rằng instructions của bạn chưa đủ cụ thể.`
    },
    slides: {
      en: [
          `<div class="text-center space-y-4 font-sans">
       <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 1.1</div>
       <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Claude 101: Introduction</h2>
       <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Your AI Thinking Partner for professional design and engineering workflows.</p>
     </div>`,
          `<div class="space-y-4 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">The Innovation Bottleneck</h3>
       <p class="text-xs md:text-sm font-light leading-relaxed">
         <strong>90% of great design & engineering ideas die silently.</strong> Not because they are bad, but because of the massive manual gap between concept and proposal.
       </p>
       <div class="space-y-2.5 pt-1.5 text-xs md:text-sm">
         <div class="flex items-start gap-2.5 p-3 rounded-xl bg-red-500/5 border border-red-500/10 text-red-950 font-light">
           <span class="text-base leading-none">❌</span>
           <div>
             <strong>The Familiar Cycle:</strong>
             <p class="text-[11px] md:text-xs text-red-900/80 mt-0.5">Idea sketch → Feasibility checks & standard cross-references required → Busy schedule of 4 meetings today → "Leave it for the weekend" → Site emergency occurs → Idea cools down & is forgotten.</p>
           </div>
         </div>
         <div class="flex items-start gap-2.5 p-3 rounded-xl bg-slate-500/5 border border-slate-500/10 text-slate-800 font-light">
           <span class="text-base leading-none">⏳</span>
           <div>
             <strong>The Heavy Lift:</strong>
             <p class="text-[11px] md:text-xs text-slate-600 mt-0.5">Cross-referencing building codes, researching catalogs, drafting, and performing preliminary calculations takes hours of repetitive labor.</p>
           </div>
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">Meet Your AI Thinking Partner</h3>
       <p class="text-xs md:text-sm font-light">Claude lowers the working ceiling, compressing preparation time from weeks to hours.</p>
       <div class="grid grid-cols-2 gap-2.5 pt-1 text-xs">
         <div class="p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
           <h4 class="font-bold text-amber-800">🧠 Memory</h4>
           <p class="text-[11px] text-slate-600 mt-0.5 leading-normal">Remembers truss dimensions or sketch notes from your previous sessions.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
           <h4 class="font-bold text-blue-800">🔍 Research</h4>
           <p class="text-[11px] text-slate-600 mt-0.5 leading-normal">Digests 20+ pages of TCVN or Eurocodes, returning compliance audits.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
           <h4 class="font-bold text-emerald-800">📂 Projects & Context</h4>
           <p class="text-[11px] text-slate-600 mt-0.5 leading-normal">Preloaded with company standards, Revit family libraries, and report formats.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-purple-500/5 border border-purple-500/10">
           <h4 class="font-bold text-purple-800">⚡ Artifacts & Connectors</h4>
           <p class="text-[11px] text-slate-600 mt-0.5 leading-normal">Generates calculation reports and connects with Slack, Google Drive, or mobile.</p>
         </div>
       </div>
       <div class="text-[11px] text-slate-500 text-center font-light pt-1">
         🤖 <strong>Cowork & Scheduled Tasks:</strong> Continues running load calculations in the background while you inspect site.
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">What is Claude? (Technical Profile)</h3>
       <p class="text-xs md:text-sm font-light leading-relaxed">
         Built by <strong>Anthropic</strong>, Claude is not a simple Q&A chatbot. It is a highly steerable, safety-aligned intelligence partner.
       </p>
       <ul class="space-y-2.5 pl-0 list-none text-xs md:text-sm font-light">
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Context Window:</strong> Retains a huge volume of project info and files in memory (200K+ tokens, ~500 pages).</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Steerability:</strong> Follows structural constraints, tone adjustments, and custom guidelines.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Ethical Alignment:</strong> Governed by Constitutional AI principles to ensure safety and honesty.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Agentic Power:</strong> Runs multi-step tasks, leverages external tools (web search, code execution).</span>
         </li>
       </ul>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">Constitutional AI & Ethical Alignment</h3>
       <p class="text-xs md:text-sm font-light">Anthropic trains Claude using a set of rules (a "constitution") instead of raw corrections.</p>
       <div class="grid grid-cols-3 gap-2.5 pt-1 text-center font-sans">
         <div class="p-2.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
           <span class="text-lg">💡</span>
           <h4 class="font-bold text-blue-900 text-xs mt-1">Helpful</h4>
           <p class="text-[10px] text-blue-800 mt-1 font-light leading-normal">Active, practical coordination support.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
           <span class="text-lg">🛡️</span>
           <h4 class="font-bold text-emerald-900 text-xs mt-1">Harmless</h4>
           <p class="text-[10px] text-emerald-800 mt-1 font-light leading-normal">Explicit refusal of harmful/biased tasks.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
           <span class="text-lg">✍️</span>
           <h4 class="font-bold text-amber-900 text-xs mt-1">Honest</h4>
           <p class="text-[10px] text-amber-800 mt-1 font-light leading-normal">Admits limits; does not fake or make up facts.</p>
         </div>
       </div>
       <div class="p-3 bg-slate-500/5 rounded-xl border border-slate-550/10 text-[11px] md:text-xs font-light text-slate-650 leading-normal">
         <strong>In practice:</strong> Claude refuses corporate evasiveness, explicitly explains the reasons behind its refusals (transparency > blackbox), and prioritizes honesty over looking smart.
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">Steerability: You Are in Control</h3>
       <p class="text-xs md:text-sm font-light">Claude is not an independent actor doing what it wants. It follows your directional instructions:</p>
       <div class="grid grid-cols-2 gap-2 text-xs font-light text-slate-700">
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>🗣️ Tone:</strong> Formal, casual, technical, or empathetic.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📋 Format:</strong> Bullet points, tables, code, JSON, or markdown.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📏 Length:</strong> From 1-sentence summaries to 20-page calculation reports.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>🎭 Persona:</strong> Finance analyst, BIM manager, structural auditor, etc.
         </div>
       </div>
       <div class="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl text-[11px] md:text-xs text-amber-900/90 font-light leading-normal">
         💡 <strong>Steerability Principle:</strong> If the response isn't right, it's not "AI error" but a sign that your instruction needs more constraints.
       </div>
     </div>`
      ],
      vi: [
          `<div class="text-center space-y-4 font-sans">
       <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 1.1</div>
       <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Claude 101: Mở đầu</h2>
       <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Đối tác tư duy AI hỗ trợ quy trình công việc thiết kế và kỹ thuật chuyên nghiệp.</p>
     </div>`,
          `<div class="space-y-4 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">Nút thắt cổ chai sáng tạo</h3>
       <p class="text-xs md:text-sm font-light leading-relaxed">
         <strong>90% ý tưởng thiết kế tốt chết lặng.</strong> Không phải vì chúng tệ, mà vì khoảng cách thủ công khổng lồ từ ý tưởng thô đến bản đề xuất đầu tiên.
       </p>
       <div class="space-y-2.5 pt-1.5 text-xs md:text-sm">
         <div class="flex items-start gap-2.5 p-3 rounded-xl bg-red-500/5 border border-red-500/10 text-red-950 font-light">
           <span class="text-base leading-none">❌</span>
           <div>
             <strong>Vòng lặp quen thuộc:</strong>
             <p class="text-[11px] md:text-xs text-red-900/80 mt-0.5">Phác thảo ý tưởng → Cần đối chiếu tiêu chuẩn & kiểm tra tính khả thi → Bận rộn với 4 cuộc họp hôm nay → "Để cuối tuần làm" → Sự cố công trường phát sinh → Ý tưởng nguội dần và bị quên lãng.</p>
           </div>
         </div>
         <div class="flex items-start gap-2.5 p-3 rounded-xl bg-slate-500/5 border border-slate-500/10 text-slate-800 font-light">
           <span class="text-base leading-none">⏳</span>
           <div>
             <strong>Khối lượng công việc lớn:</strong>
             <p class="text-[11px] md:text-xs text-slate-600 mt-0.5">Việc tra cứu tiêu chuẩn thiết kế, đối chiếu catalogue vật liệu, vẽ sơ bộ và tính toán sơ bộ tốn hàng giờ lao động lặp đi lặp lại.</p>
           </div>
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">Cộng sự chuyên môn của bạn</h3>
       <p class="text-xs md:text-sm font-light">Claude hạ trần làm việc thủ công, rút ngắn thời gian chuẩn bị từ vài tuần xuống còn vài giờ.</p>
       <div class="grid grid-cols-2 gap-2.5 pt-1 text-xs">
         <div class="p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
           <h4 class="font-bold text-amber-800">🧠 Ghi nhớ (Memory)</h4>
           <p class="text-[11px] text-slate-650 mt-0.5 leading-normal">Ghi nhớ kích thước giàn vì kèo hoặc phác thảo từ các phiên làm việc trước.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
           <h4 class="font-bold text-blue-800">🔍 Nghiên cứu (Research)</h4>
           <p class="text-[11px] text-slate-650 mt-0.5 leading-normal">Đọc nhanh 20 trang tiêu chuẩn Eurocode hoặc TCVN để báo cáo tính tuân thủ.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
           <h4 class="font-bold text-emerald-800">📂 Dự án (Projects)</h4>
           <p class="text-[11px] text-slate-650 mt-0.5 leading-normal">Tích hợp sẵn tiêu chuẩn công ty, thư viện Revit family và biểu mẫu báo cáo.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-purple-500/5 border border-purple-500/10">
           <h4 class="font-bold text-purple-800">⚡ Artifacts & Kết nối</h4>
           <p class="text-[11px] text-slate-650 mt-0.5 leading-normal">Tạo thuyết minh báo cáo và kết nối đồng bộ từ desktop đến Slack, Drive.</p>
         </div>
       </div>
       <div class="text-[11px] text-slate-500 text-center font-light pt-1">
         🤖 <strong>Chạy nền tự động:</strong> Vẫn tính toán tải trọng gió ở chế độ nền khi bạn đi nghiệm thu công trường.
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">Claude là gì? (Hồ sơ kỹ thuật)</h3>
       <p class="text-xs md:text-sm font-light leading-relaxed">
         Được phát triển bởi <strong>Anthropic</strong>, Claude không phải chatbot hỏi đáp đơn thuần. Đây là mô hình AI có suy luận sâu và định hướng an toàn.
       </p>
       <ul class="space-y-2.5 pl-0 list-none text-xs md:text-sm font-light">
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Context Window:</strong> Giữ lượng lớn thông tin bản vẽ, bảng tính và tài liệu (200K+ tokens, ~500 trang).</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Khả năng điều hướng (Steerable):</strong> Tuân thủ cấu trúc tài liệu, tông giọng và ràng buộc bạn đặt ra.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Đạo đức & Định hướng (Alignment):</strong> Được huấn luyện theo phương pháp Constitutional AI để luôn hữu ích, vô hại và trung thực.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Tính tự chủ (Agentic):</strong> Chạy nhiều bước, tự chia nhỏ task và sử dụng công cụ ngoài (web search, code).</span>
         </li>
       </ul>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">Nguyên tắc Constitutional AI</h3>
       <p class="text-xs md:text-sm font-light">Anthropic huấn luyện Claude dựa trên một bộ nguyên tắc (hiến pháp) thay vì sửa đổi câu trả lời thủ công.</p>
       <div class="grid grid-cols-3 gap-2.5 pt-1 text-center font-sans">
         <div class="p-2.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
           <span class="text-lg">💡</span>
           <h4 class="font-bold text-blue-900 text-xs mt-1">Helpful</h4>
           <p class="text-[10px] text-blue-800 mt-1 font-light leading-normal">Hỗ trợ thực thi công việc thực tế, hữu ích.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
           <span class="text-lg">🛡️</span>
           <h4 class="font-bold text-emerald-900 text-xs mt-1">Harmless</h4>
           <p class="text-[10px] text-emerald-800 mt-1 font-light leading-normal">Từ chối rõ ràng các task độc hại hoặc bất hợp pháp.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
           <span class="text-lg">✍️</span>
           <h4 class="font-bold text-amber-900 text-xs mt-1">Honest</h4>
           <p class="text-[10px] text-amber-800 mt-1 font-light leading-normal">Thừa nhận giới hạn; tránh bịa đặt số liệu.</p>
         </div>
       </div>
       <div class="p-3 bg-slate-500/5 rounded-xl border border-slate-550/10 text-[11px] md:text-xs font-light text-slate-650 leading-normal">
         <strong>Trong thực tế:</strong> Claude sẽ từ chối trực diện (không nói kiểu tránh né của doanh nghiệp), giải thích rõ lý do thay vì tạo ra hộp đen bí ẩn, ưu tiên trung thực hơn tỏ ra thông thái.
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">Khả năng điều hướng (Steerability)</h3>
       <p class="text-xs md:text-sm font-light">Claude không tự ý hoạt động theo sở thích. AI luôn tuân theo các chỉ dẫn điều hướng của bạn:</p>
       <div class="grid grid-cols-2 gap-2 text-xs font-light text-slate-700">
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>🗣️ Tông giọng:</strong> Trang trọng, tự nhiên, kỹ thuật chuyên sâu, hay thấu cảm.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📋 Định dạng:</strong> Gạch đầu dòng, bảng biểu, code, JSON, hoặc markdown.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📏 Độ dài:</strong> Từ tóm tắt ngắn 1 câu đến thuyết minh chi tiết dài 20 trang.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>🎭 Vai trò:</strong> Chuyên gia BIM, kỹ sư kết cấu, quản lý thiết kế...
         </div>
       </div>
       <div class="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl text-[11px] md:text-xs text-amber-900/90 font-light leading-normal">
         💡 <strong>Nguyên lý:</strong> Nếu câu trả lời chưa đúng ý bạn, đó không phải lỗi AI mà là tín hiệu cho thấy câu lệnh của bạn cần thêm các ràng buộc cụ thể hơn!
       </div>
     </div>`
      ]
    }
  },
  {
    id: "claude-vs-chatbot-capabilities",
    title: {
  "en": "1.2. Chatbot Comparison & Core Capabilities",
  "vi": "1.2. So sánh Chatbot & Năng lực cốt lõi"
},
    content: {
      en: `### Claude vs. Traditional Chatbots

If you have used chatbots on bank websites or e-commerce stores, you might think "AI is just a tool to answer FAQs." Let's compare:
| Feature | Standard Chatbot | Claude |
| :--- | :--- | :--- |
| Primary Goal | Quick, fixed Q&A | Long-term complex collaboration |
| Context Window | A few previous sentences | 200K+ tokens (~500 pages) |
| Task Types | Q&A, simple lookups | Writing, coding, analysis, research |
| Inputs | Text only | Text, PDFs, images, Excel, code... |
| Outputs | Text only | Text, files, diagrams, code... |
| Persona | Fixed (brand-specific) | Custom styles, tones, guidelines |
| Reasoning | None | Extended thinking (step-by-step) |
| Tools | None | Web search, Google Drive, Slack... |
| Agentic | None | Cowork, Research mode, Subagents |

Short version: a chatbot is a keyboard. Claude is a collaborator with a keyboard.

---

### Core Capabilities of Claude

Claude goes far beyond simple Q&A. Here are 5 main groups of capabilities:

#### 1. Writing & Technical Coordination
Claude can co-author and draft project documents with you:
- **Emails**: from design coordination to polish, keeping your professional engineering tone.
- **Reports**: structural calculations, executive summaries, technical assessments with citations.
- **Technical documents**: RFIs, specification documents, site inspection notes.
- **Client briefs**: design proposals, material specifications, concept design summaries.
*Key difference*: Claude matches template guidelines. You can upload 3-4 past engineering reports or design briefs and ask it to "write in this style" -> Claude will match it.

#### 2. Technical Research & Analysis
An underutilized capability by beginners. Claude can:
- Read complex PDF specifications or building codes, compiling them into compliance reports with citations.
- Compare 5 facade materials or steel grades across multiple performance dimensions in a comparative table.
- Analyze calculation logs or rebar schedule spreadsheets, discover patterns, and flag anomalies.
- Research local and international construction standards (e.g., TCVN, Eurocode) with verifiable sources.
Its large context window allows Claude to digest all material in a single conversation instead of breaking it up.

#### 3. Coding & Automation Assistance
Claude is one of the most powerful coding models in the world. You do not need to be a developer to use it:
- Write Revit API macros or Dynamo Python scripts to automate structural modeling or sheet creation.
- Debug Grasshopper scripts or custom Revit plug-ins.
- Write complex Excel formulas for structural load distribution spreadsheets.
- Explain legacy scripts or API code so you can maintain custom automation tools.

#### 4. Engineering Reasoning & Problem-Solving
Modern Claude models are hybrid models offering two modes:
- **Near-instant**: quick answers for simple questions.
- **Extended thinking**: Claude "thinks step-by-step" before answering, which is ideal for:
  - Structural physics and mechanics problems.
  - Complex coordinate grid alignment strategies.
  - Hard-to-trace BIM coordinate clashes or API bugs.
  - Multi-constraint design decisions (e.g., balancing structural capacity, U-value, and cost).
When you enable Extended Thinking, you see a collapsible "thinking block" showing Claude's reasoning. Transparency over blackbox.

#### 5. Professional Learning
Want to learn a new topic? Claude offers:
- **Learning mode**: instead of giving answers, Claude asks questions to guide your reasoning process (great for building critical thinking).
- **Adaptive learning**: Claude adjusts its depth and speed based on your current level.
- **Domain-agnostic**: whether learning coding, seismic design, green building standards, or soil mechanics, Claude can support you.`,
      vi: `### Claude khác gì một chatbot thông thường?

Nếu bạn từng dùng chatbot trên website ngân hàng hay trang thương mại điện tử, bạn sẽ nghĩ "AI chỉ là máy trả lời FAQ". Hãy xem so sánh này:
| Tiêu chí | Chatbot thông thường | Claude |
| :--- | :--- | :--- |
| Mục tiêu chính | Trả lời câu hỏi ngắn | Cộng tác dài hơi trên việc khó |
| Context window | Vài câu trước đó | 200K+ tokens (~500 trang) |
| Loại task | Q&A, tra cứu đơn giản | Writing, research, coding, analysis |
| Input | Chỉ nhận Text | Text, PDF, DOCX, ảnh, Excel, code |
| Output | Chỉ xuất Text | Text, tệp tin, sơ đồ, code chạy |
| Persona | Cố định (theo thương hiệu) | Tự cấu hình style, tone, dự án |
| Reasoning | Không | Extended thinking (suy luận sâu) |
| Tools | Không | Web search, Google Drive, Slack... |
| Agentic | Không | Cowork, Research mode, Subagents |

Ngắn gọn: chatbot là bàn phím. Claude là cộng sự có bàn phím.

---

### Năng lực cốt lõi của Claude

Claude vượt xa hỏi-đáp đơn giản. Dưới đây là 5 nhóm năng lực chính:

#### 1. Writing & Thuyết minh Kỹ thuật
Claude có thể đồng tác giả và soạn thảo tài liệu dự án với bạn:
- **Emails** — từ trao đổi phối hợp thiết kế đến hoàn thiện, giữ phong cách làm việc chuyên nghiệp.
- **Reports** — tóm tắt thuyết minh tính toán kết cấu, báo cáo thẩm tra kỹ thuật có dẫn nguồn.
- **Hồ sơ kỹ thuật** — soạn thảo RFI (yêu cầu thông tin), đặc tính kỹ thuật vật liệu, nhật ký công trình.
- **Đề xuất thiết kế** — thuyết minh ý tưởng thiết kế, so sánh giải pháp kiến trúc gửi chủ đầu tư.
*Điểm khác biệt*: Claude tuân theo hướng dẫn về biểu mẫu. Bạn có thể tải lên 3-4 báo cáo kỹ thuật hoặc đề xuất trước đó và yêu cầu "viết theo phong cách này" → Claude sẽ áp dụng cấu trúc chính xác.

#### 2. Nghiên cứu Kỹ thuật & Phân tích
Một khả năng cực mạnh nhưng ít người mới khai thác hết. Claude có thể:
- Đọc các tài liệu đặc tính kỹ thuật hoặc tiêu chuẩn xây dựng PDF, tổng hợp thành báo cáo đánh giá sự tuân thủ có dẫn nguồn rõ ràng.
- So sánh ưu nhược điểm của 5 giải pháp mặt dựng hoặc mác thép chịu lực trên bảng so sánh trực quan.
- Phân tích bảng tính rebar Excel, phát hiện các sai sót về tải trọng hoặc khối lượng cốt thép.
- Tìm kiếm thông tin tiêu chuẩn kỹ thuật (TCVN, Eurocode) thời gian thực qua web search có trích dẫn kiểm chứng.

#### 3. Lập trình & Tự động hóa
Claude là một trong những mô hình lập trình mạnh nhất thế giới hiện tại. Bạn không cần phải là lập trình viên để sử dụng:
- Viết các đoạn mã Revit API hoặc script Dynamo bằng Python để tự động hóa dựng hình hoặc đồng bộ thông số cấu kiện.
- Sửa lỗi các cấu phần Grasshopper hoặc add-in Revit bị lỗi trong quá trình chạy.
- Lập các công thức Excel phức tạp phục vụ tính toán phân bổ tải trọng kết cấu.
- Giải thích các đoạn mã tự động hóa cũ để bạn dễ dàng kế thừa và phát triển thêm.

#### 4. Suy luận Kết cấu & Giải quyết Vấn đề
Các phiên bản Claude mới là mô hình lai (hybrid models) hỗ trợ hai chế độ:
- **Near-instant**: phản hồi nhanh cho các câu hỏi đơn giản.
- **Extended thinking**: Claude "suy nghĩ từng bước" trước khi trả lời, cực kỳ hữu dụng cho:
  - Các bài toán vật lý kết cấu và cơ học xây dựng phức tạp.
  - Giải quyết xung đột tọa độ lưới và khớp nối hệ thống BIM.
  - Tìm kiếm nguyên nhân các lỗi xung đột mô hình hoặc lỗi API Revit khó hiểu.
  - Đưa ra quyết định thiết kế tối ưu với nhiều ràng buộc chồng chéo (chi phí, khả năng chịu lực, U-value).
Khi bật Extended Thinking, bạn có thể bấm mở rộng "thinking block" để xem tiến trình suy luận từng bước.

#### 5. Học tập Chuyên môn
Bạn muốn nghiên cứu một lĩnh vực mới? Claude hỗ trợ:
- **Learning mode**: thay vì đưa ngay câu trả lời, Claude sẽ đặt câu hỏi gợi mở để dẫn dắt tư duy của bạn.
- **Học tập thích ứng**: điều chỉnh độ sâu kiến thức và tốc độ giải thích theo năng lực hiện tại của bạn.
- **Đa lĩnh vực**: từ lập trình Revit, thiết kế kháng chấn, tiêu chuẩn công trình xanh (LEED/LOTUS), cho đến cơ học đất, Claude đều có khả năng đồng hành.`
    },
    slides: {
      en: [
          `<div class="text-center space-y-4 font-sans">
       <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 1.2</div>
       <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Chatbot Comparison & Core Capabilities</h2>
       <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Claude vs. Traditional Chatbots & Core Strengths.</p>
     </div>`,
          `<div class="space-y-3 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-1.5 text-slate-800">Claude vs. Traditional Chatbots</h3>
       <p class="text-xs font-light">Short version: a chatbot is a keyboard. Claude is a collaborator with a keyboard.</p>
       <div class="overflow-x-auto text-[10px] md:text-xs">
         <table class="w-full border-collapse border border-slate-200">
           <thead>
             <tr class="bg-slate-50 text-slate-800">
               <th class="border border-slate-200 p-1.5 text-left font-bold">Feature</th>
               <th class="border border-slate-200 p-1.5 text-left font-bold">Standard Chatbot</th>
               <th class="border border-slate-200 p-1.5 text-left font-bold">Claude</th>
             </tr>
           </thead>
           <tbody>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Primary Goal</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">Quick, fixed FAQ Q&A</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">Complex long-term collaboration</td>
             </tr>
             <tr class="bg-slate-50/50">
               <td class="border border-slate-200 p-1.5 font-bold">Context Window</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">A few previous sentences</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">200K+ tokens (~500 pages)</td>
             </tr>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Supported Inputs</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">Text only</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">Text, PDFs, DOCX, images, Excel, code</td>
             </tr>
             <tr class="bg-slate-50/50">
               <td class="border border-slate-200 p-1.5 font-bold">Reasoning</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">None</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">Extended Thinking (step-by-step)</td>
             </tr>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Tools & Agentic</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">None</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">Web search, connectors, subagents</td>
             </tr>
           </tbody>
         </table>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">1. Writing & Technical Coordination</h3>
       <p class="text-xs md:text-sm font-light">Claude co-authors project documentation while matching your specific style templates:</p>
       <div class="grid grid-cols-2 gap-2 text-xs font-light text-slate-700">
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📧 Emails:</strong> Design coordination & project updates in a professional tone.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📄 Spec Sheets:</strong> Drafting RFIs, material specifications, and site logs.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📈 Reports:</strong> Structural calculation summaries and audit reports with citations.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>💼 Proposals:</strong> Design concept narratives and comparisons for clients.
         </div>
       </div>
       <div class="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl text-[11px] md:text-xs text-amber-900/90 font-light leading-normal">
         💡 <strong>Pro Tip:</strong> Upload 3-4 previous report samples and ask Claude: *"Write this new report in this exact layout and formatting style."*
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">2. Technical Research & Analysis</h3>
       <p class="text-xs md:text-sm font-light">Digests files and web data to deliver structured engineering audits:</p>
       <ul class="space-y-2.5 pl-0 list-none text-xs md:text-sm font-light">
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Document Auditing:</strong> Reads specification PDFs and codes (e.g. Eurocodes/TCVN), flagging compliance items with source citations.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Material Trade-offs:</strong> Compares facade options or steel grades in structured comparison tables.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Data Analysis:</strong> Audits Excel rebar schedules, catching calculation or mass distribution errors.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Real-time Web Search:</strong> References building code changes on the web with citations for validation.</span>
         </li>
       </ul>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">3. Coding & Automation</h3>
       <p class="text-xs md:text-sm font-light">One of the most capable models for scripting. No programming background required:</p>
       <div class="grid grid-cols-2 gap-2.5 pt-1 text-xs">
         <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/10">
           <h4 class="font-bold text-slate-800">⚙️ Revit APIs & Dynamo</h4>
           <p class="text-[11px] text-slate-650 mt-0.5 leading-normal">Writes Revit API code and Dynamo Python scripts to automate drawing generation or parameter updates.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/10">
           <h4 class="font-bold text-slate-800">🪲 Debugging Script Logs</h4>
           <p class="text-[11px] text-slate-650 mt-0.5 leading-normal">Resolves errors in Grasshopper script blocks or Revit plugin crash logs.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/10">
           <h4 class="font-bold text-slate-800">📊 Excel Formula Building</h4>
           <p class="text-[11px] text-slate-650 mt-0.5 leading-normal">Formulates complex nested Excel formulas for load distribution calculations.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/10">
           <h4 class="font-bold text-slate-800">💡 Codebase Maintenance</h4>
           <p class="text-[11px] text-slate-650 mt-0.5 leading-normal">Explains undocumented legacy automation scripts so you can inherit and expand them.</p>
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">4. Engineering Reasoning & Problem Solving</h3>
       <p class="text-xs md:text-sm font-light">New hybrid modes support both quick responses and deep reasoning:</p>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-2.5 bg-blue-500/5 border border-blue-500/10 rounded-xl">
           <strong>⚡ Near-instant Mode:</strong> Fast replies for standard questions, syntax checks, or basic definitions.
         </div>
         <div class="p-2.5 bg-purple-500/5 border border-purple-500/10 rounded-xl">
           <strong>🧠 Extended Thinking Mode:</strong> AI "thinks step-by-step" before returning response. Crucial for physics mechanics, MEP coordinate clash resolution, Revit API debugging, and multi-constraint optimization (cost, capacity, U-value).
         </div>
       </div>
       <div class="p-2 bg-slate-500/5 rounded-xl text-slate-600 text-[10px] md:text-xs text-center font-light mt-1">
         🔍 <strong>Transparency:</strong> You can expand the "thinking block" in the chat interface to verify its logic path.
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">5. Professional Adaptive Learning</h3>
       <p class="text-xs md:text-sm font-light">Study new engineering domains or software with Claude's adaptive guides:</p>
       <div class="grid grid-cols-3 gap-2.5 pt-1 text-center font-sans">
         <div class="p-2.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
           <h4 class="font-bold text-blue-900 text-xs">🎓 Learning Mode</h4>
           <p class="text-[10px] text-blue-800 mt-1 font-light leading-normal">Asks guiding questions instead of giving immediate answers to build understanding.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
           <h4 class="font-bold text-emerald-900 text-xs">📈 Adaptive Speed</h4>
           <p class="text-[10px] text-emerald-800 mt-1 font-light leading-normal">Matches explanations to your current knowledge level and engineering discipline.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
           <h4 class="font-bold text-amber-900 text-xs">🌐 Multi-domain</h4>
           <p class="text-[10px] text-amber-800 mt-1 font-light leading-normal">From Revit APIs, structural design codes, and green standards (LEED) to soil mechanics.</p>
         </div>
       </div>
     </div>`
      ],
      vi: [
          `<div class="text-center space-y-4 font-sans">
       <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 1.2</div>
       <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">So sánh Chatbot & Năng lực cốt lõi</h2>
       <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Claude khác biệt gì với chatbot thông thường và các thế mạnh cốt lõi.</p>
     </div>`,
          `<div class="space-y-3 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-1.5 text-slate-800">Claude khác gì một chatbot thông thường?</h3>
       <p class="text-xs font-light">Tóm tắt nhanh: Chatbot thông thường chỉ là bàn phím. Claude là cộng sự có bàn phím.</p>
       <div class="overflow-x-auto text-[10px] md:text-xs">
         <table class="w-full border-collapse border border-slate-200">
           <thead>
             <tr class="bg-slate-50 text-slate-800">
               <th class="border border-slate-200 p-1.5 text-left font-bold">Tiêu chí</th>
               <th class="border border-slate-200 p-1.5 text-left font-bold">Chatbot thông thường</th>
               <th class="border border-slate-200 p-1.5 text-left font-bold">Claude</th>
             </tr>
           </thead>
           <tbody>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Mục tiêu chính</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">Trả lời câu hỏi FAQ ngắn, cố định</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">Cộng tác dài hơi trên các bài toán khó</td>
             </tr>
             <tr class="bg-slate-50/50">
               <td class="border border-slate-200 p-1.5 font-bold">Context Window</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">Vài câu hội thoại trước đó</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">200K+ tokens (~500 trang tài liệu)</td>
             </tr>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Hỗ trợ Input</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">Chỉ nhận văn bản chữ thô</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">Text, PDF, DOCX, ảnh, Excel, file code</td>
             </tr>
             <tr class="bg-slate-50/50">
               <td class="border border-slate-200 p-1.5 font-bold">Khả năng suy luận</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">Không có suy luận logic</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">Extended Thinking (suy luận từng bước)</td>
             </tr>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Công cụ hỗ trợ</td>
               <td class="border border-slate-200 p-1.5 text-slate-600">Không hỗ trợ công cụ ngoài</td>
               <td class="border border-slate-200 p-1.5 text-slate-850">Web search, kết nối Slack, Drive, subagents</td>
             </tr>
           </tbody>
         </table>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">1. Writing & Thuyết minh Kỹ thuật</h3>
       <p class="text-xs md:text-sm font-light">Claude đồng tác giả và soạn thảo tài liệu dự án với bạn theo đúng định dạng mẫu:</p>
       <div class="grid grid-cols-2 gap-2 text-xs font-light text-slate-770">
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📧 Emails:</strong> Trao đổi phối hợp thiết kế & cập nhật dự án với tông giọng chuyên nghiệp.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📄 Hồ sơ kỹ thuật:</strong> Soạn thảo các biểu mẫu RFI, đặc tính kỹ thuật vật liệu, nhật ký công trình.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📈 Thuyết minh:</strong> Tóm tắt thuyết minh tính toán kết cấu, báo cáo thẩm tra kỹ thuật rõ ràng.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>💼 Đề xuất thiết kế:</strong> Trình bày thuyết minh ý tưởng, so sánh giải pháp kiến trúc gửi chủ đầu tư.
         </div>
       </div>
       <div class="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl text-[11px] md:text-xs text-amber-900/90 font-light leading-normal">
         💡 <strong>Mẹo hay:</strong> Tải lên 3-4 báo cáo hoặc đề xuất cũ làm mẫu và yêu cầu: *"Viết báo cáo mới này theo đúng cấu trúc và phong cách mẫu này."*
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">2. Nghiên cứu Kỹ thuật & Phân tích</h3>
       <p class="text-xs md:text-sm font-light">Đọc tài liệu và dữ liệu bảng biểu để đưa ra báo cáo kiểm tra kỹ thuật:</p>
       <ul class="space-y-2.5 pl-0 list-none text-xs md:text-sm font-light">
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Đánh giá sự tuân thủ:</strong> Đọc các file PDF đặc tính vật liệu hoặc tiêu chuẩn xây dựng, chỉ ra lỗi tuân thủ có trích dẫn nguồn cụ thể.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>So sánh phương án:</strong> Đánh giá ưu nhược điểm của 5 giải pháp mặt dựng hoặc mác thép trên bảng so sánh trực quan.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Phân tích dữ liệu:</strong> Quét các bảng tính Excel rebar schedule, phát hiện sai sót về tải trọng hoặc khối lượng cốt thép.</span>
         </li>
         <li class="flex items-start gap-2">
           <span class="text-amber-500 text-sm mt-0.5">✦</span>
           <span><strong>Tìm kiếm tiêu chuẩn:</strong> Đối chiếu thông tin các thay đổi trong tiêu chuẩn thiết kế (TCVN, Eurocode) trên web có trích dẫn.</span>
         </li>
       </ul>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">3. Lập trình & Tự động hóa</h3>
       <p class="text-xs md:text-sm font-light">Là một trong những mô hình viết code tốt nhất. Bạn không cần có nền tảng lập trình:</p>
       <div class="grid grid-cols-2 gap-2.5 pt-1 text-xs">
         <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/10">
           <h4 class="font-bold text-slate-800">⚙️ Revit API & Dynamo</h4>
           <p class="text-[11px] text-slate-655 mt-0.5 leading-normal">Viết mã lệnh Revit API và script Dynamo bằng Python để tự động dựng hình hoặc cập nhật tham số cấu kiện.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/10">
           <h4 class="font-bold text-slate-800">🪲 Sửa lỗi script tự động</h4>
           <p class="text-[11px] text-slate-655 mt-0.5 leading-normal">Khắc phục các khối lệnh Grasshopper bị lỗi hoặc phân tích file log crash Revit add-in.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/10">
           <h4 class="font-bold text-slate-800">📊 Công thức Excel nâng cao</h4>
           <p class="text-[11px] text-slate-655 mt-0.5 leading-normal">Thiết lập các công thức Excel lồng nhau phức tạp để tính toán phân bổ tải trọng kết cấu.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/10">
           <h4 class="font-bold text-slate-800">💡 Giải thích kế thừa mã</h4>
           <p class="text-[11px] text-slate-655 mt-0.5 leading-normal">Giải nghĩa các đoạn script tự động hóa cũ của người đi trước giúp bạn dễ tiếp cận và phát triển.</p>
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">4. Suy luận Kết cấu & Giải quyết Vấn đề</h3>
       <p class="text-xs md:text-sm font-light">Mô hình lai hỗ trợ hai chế độ phản hồi linh hoạt:</p>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-2.5 bg-blue-500/5 border border-blue-500/10 rounded-xl">
           <strong>⚡ Chế độ Near-instant:</strong> Phản hồi cực nhanh cho câu hỏi đơn giản, kiểm tra cú pháp nhanh hoặc định nghĩa cơ bản.
         </div>
         <div class="p-2.5 bg-purple-500/5 border border-purple-500/10 rounded-xl">
           <strong>🧠 Chế độ Extended Thinking:</strong> AI "suy nghĩ từng bước" trước khi trả lời. Cực kỳ hiệu quả cho phân tích cơ học kết cấu phức tạp, giải quyết xung đột lưới BIM, sửa lỗi API Revit khó hiểu và bài toán tối ưu hóa nhiều ràng buộc (chi phí, chịu lực, U-value).
         </div>
       </div>
       <div class="p-2 bg-slate-500/5 rounded-xl text-slate-600 text-[10px] md:text-xs text-center font-light mt-1">
         🔍 <strong>Minh bạch:</strong> Bạn có thể mở rộng phần "suy nghĩ" (thinking block) để xem toàn bộ đường đi của logic lập luận.
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">5. Học tập Chuyên môn thích ứng</h3>
       <p class="text-xs md:text-sm font-light">Nghiên cứu các lĩnh vực kỹ thuật mới với sự đồng hành của trợ lý học tập:</p>
       <div class="grid grid-cols-3 gap-2.5 pt-1 text-center font-sans">
         <div class="p-2.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
           <h4 class="font-bold text-blue-900 text-xs">🎓 Learning Mode</h4>
           <p class="text-[10px] text-blue-800 mt-1 font-light leading-normal">Claude đặt câu hỏi gợi mở thay vì đưa đáp án ngay để dẫn dắt bạn tự khám phá logic.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
           <h4 class="font-bold text-emerald-900 text-xs">📈 Tốc độ thích ứng</h4>
           <p class="text-[10px] text-emerald-800 mt-1 font-light leading-normal">Tự động điều chỉnh độ sâu kiến thức phù hợp với kinh nghiệm và chuyên môn của bạn.</p>
         </div>
         <div class="p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
           <h4 class="font-bold text-amber-900 text-xs">🌐 Đa chuyên ngành</h4>
           <p class="text-[10px] text-amber-800 mt-1 font-light leading-normal">Từ lập trình Revit API, tiêu chuẩn công trình xanh (LEED), tính toán kháng chấn đến cơ học đất.</p>
         </div>
       </div>
     </div>`
      ]
    }
  },
  {
    id: "access-methods-usecases",
    title: {
  "en": "1.3. Access Interfaces & Industry Use Cases",
  "vi": "1.3. Các cách truy cập & Tình huống thực tế"
},
    content: {
      en: `### Ways to Access Claude

Claude is the core intelligence. That intelligence is available across multiple interfaces, each suited to different workflows:

\`\`\`text
            ┌──────────────────────────────────────────────┐
            │              Claude (intelligence)           │
            │       Same model, multiple interfaces        │
            └──────────────────────┬───────────────────────┘
                                   │
         ┌───────────────┬─────────┼─────────┬───────────────┐
         ▼               ▼         ▼         ▼               ▼
   ┌──────────┐    ┌──────────┐    ▼    ┌──────────┐   ┌──────────┐
   │Claude.ai │    │  Claude  │  ...    │Claude for│   │Claude for│
   │ (web+app)│    │   Code   │         │  Excel   │   │  Chrome  │
   └──────────┘    └──────────┘         └──────────┘   └──────────┘
   General tasks    Coding             Spreadsheets     Browser
   writing, chat    terminal/IDE       formulas         research
\`\`\`

#### Claude.ai (Web, Desktop, and Mobile Apps)
The primary way to interact with Claude:
- **Web**: \`claude.ai\` in any browser.
- **Desktop (Mac/Windows)**: Allows Quick Entry, screenshots, dictation, and local file access.
- **Mobile (iOS/Android)**: For chat, review, and sending tasks via Dispatch (Cowork).
*Everything (Conversations, Projects, Memory, Preferences) syncs automatically across all devices.*

#### Claude Code
An agentic command-line tool for developers:
- Automatically rename and reorganize files on your desktop.
- Run Python scripts to analyze local data.
- Commit code to Git repositories.

#### Claude and Slack
Brings Claude directly into your team communication tool. You can chat in the AI assistant header or mention \`@Claude\` in channels/threads. Claude searches authorized channels and shared files to find context.

#### Claude for Excel
A sidebar inside Microsoft Excel. Reads, analyzes, and edits workbooks — particularly useful for multi-tab workbooks, model analysis, formulas, and debugging \`#REF!\` errors.

#### Claude for Chrome
A browser extension in research preview. Allows Claude to observe your current tab and execute low-risk browser tasks like filling forms or extracting data.

---

### Industry-Specific Use Cases

Here is how different professionals utilize Claude to save hours of manual labor:

#### 📐 Lead Architect
- **Pain point**: "Preparing design concept explanations and aesthetic facade material comparisons takes 2-3 hours of compiling specs and drafting design memos."
- **With Claude**: Uploads the project brief and uses the prompt: *"Analyze this facade design brief. Compare brick veneer vs aluminum composite panel (ACP) across cost, thermal performance (U-value), and aesthetic trends. Output a 1-page design memo to the client."*
- **Outcome**: 3 hours → 15 minutes.

#### 🏗️ Senior Structural Engineer
- **Pain point**: "Drafting structural calculation reports and checking load combinations against local standards (e.g., TCVN or Eurocode) takes half a day."
- **With Claude**: Uploads structural spreadsheets and code references: *"Review these wind load calculations against TCVN 2737:2023. Flag any load combinations that deviate from standard parameters. Output a structural verification report."*
- **Outcome**: 4 hours → 30 minutes.

#### 💻 BIM Coordinator
- **Pain point**: "Reconciling clash detection logs between structural and MEP models in Navisworks takes hours of manual filtering and documenting."
- **With Claude**: Uploads the XML clash report from Navisworks: *"Parse this XML clash report. Group clashes by floor and system (e.g., duct vs structural girder). Identify the top 3 repeating grid coordinate conflicts and draft a coordination action email to the MEP Lead."*
- **Outcome**: 2 hours → 15 minutes.

#### 📋 Design Manager
- **Pain point**: "Developing quality check sheets, tracking project schedule compliance, and drafting weekly coordination meeting minutes takes days."
- **With Claude**: Uploads raw audio transcription or notes from the weekly project meeting: *"Extract the key design decisions, action items by discipline (Architectural/Structural/MEP), and upcoming drawing submission deadlines. Output a weekly design coordination report."*
- **Outcome**: 1 day → 45 minutes of review.`,
      vi: `### Các cách truy cập Claude

Claude là trí tuệ cốt lõi (intelligence). Trí tuệ đó được phân phối qua nhiều giao diện khác nhau phù hợp với từng nhu cầu:

\`\`\`text
            ┌──────────────────────────────────────────────┐
            │              Claude (intelligence)           │
            │       Cùng 1 model, nhiều interface          │
            └──────────────────────┬───────────────────────┘
                                   │
         ┌───────────────┬─────────┼─────────┬───────────────┐
         ▼               ▼         ▼         ▼               ▼
   ┌──────────┐    ┌──────────┐    ▼    ┌──────────┐   ┌──────────┐
   │Claude.ai │    │  Claude  │  ...    │Claude for│   │Claude for│
   │ (web+app)│    │   Code   │         │  Excel   │   │  Chrome  │
   └──────────┘    └──────────┘         └──────────┘   └──────────┘
   General tasks    Coding             Spreadsheets     Browser
   writing, chat    terminal/IDE       formulas         research
\`\`\`

#### Claude.ai (Web, Desktop, and Mobile Apps)
Giao diện chính được sử dụng nhiều nhất:
- **Web**: Truy cập \`claude.ai\` ngay trên trình duyệt mà không cần cài đặt.
- **Desktop (Mac/Windows)**: Hỗ trợ tính năng viết nhanh (Quick Entry), chụp ảnh màn hình, nhập liệu bằng giọng nói và truy cập file nội bộ.
- **Mobile (iOS/Android)**: Trò chuyện khi di chuyển, kiểm tra lịch sử chat và gửi task qua điện thoại.
*Tất cả lịch sử hội thoại, Projects, Memory đều được đồng bộ tự động khi bạn đăng nhập.*

#### Claude Code
Công cụ lập trình dạng dòng lệnh (CLI) dành cho lập trình viên:
- Tự động đổi tên, sắp xếp các tệp tin trên máy tính.
- Chạy các tệp script Python để phân tích dữ liệu cục bộ.
- Lưu trữ lịch sử thay đổi code vào Git.

#### Claude và Slack
Tích hợp trực tiếp vào kênh làm việc chung của công ty. Bạn có thể trò chuyện tại mục trợ lý ảo hoặc tag \`@Claude\` trong các luồng thảo luận. Claude có thể quét tài liệu được chia sẻ để đưa ra câu trả lời phù hợp ngữ cảnh công việc.

#### Claude for Excel
Bảng điều khiển bên (sidebar) trong Microsoft Excel. Đọc, phân tích và chỉnh sửa bảng tính — cực mạnh trong việc gỡ lỗi công thức liên kết nhiều sheet phức tạp hoặc sửa lỗi \`#REF!\`.

#### Claude for Chrome
Tiện ích mở rộng trên trình duyệt Chrome (bản thử nghiệm). Giúp Claude đọc nội dung thẻ web hiện tại của bạn để điền form tự động hoặc trích xuất dữ liệu nhanh.

---

### Tình huống thực tế áp dụng theo vai trò

Dưới đây là cách các nhân sự tại doanh nghiệp ứng dụng Claude để tối ưu hóa thời gian làm việc tay chân:

#### 📐 Kiến trúc sư chủ trì (Lead Architect)
- **Khó khăn trước đây**: "Chuẩn bị bài thuyết minh ý tưởng thiết kế và so sánh các phương án vật liệu mặt dựng (facade) tốn 2-3 tiếng soạn thảo và tra cứu thông số."
- **Giải pháp với Claude**: Tải lên nhiệm vụ thiết kế và dùng lệnh: *"Phân tích nhiệm vụ thiết kế mặt dựng này. Hãy so sánh tấm ốp nhôm composite (ACP) và gạch thẻ ốp ngoài về mặt chi phí, hệ số truyền nhiệt (U-value) và xu hướng thẩm mỹ. Xuất ra 1 trang thuyết minh gửi chủ đầu tư."*
- **Hiệu quả**: Rút ngắn từ 3 tiếng xuống còn 15 phút.

#### 🏗️ Kỹ sư kết cấu chính (Senior Structural Engineer)
- **Khó khăn trước đây**: "Soạn thảo báo cáo thuyết minh tính toán và rà soát tổ hợp tải trọng theo các tiêu chuẩn hiện hành (như TCVN hoặc Eurocode) mất nguyên nửa ngày."
- **Giải pháp với Claude**: Tải lên bảng tính kết cấu và tài liệu tiêu chuẩn: *"Hãy rà soát các bước tính toán tải trọng gió này theo TCVN 2737:2023. Gắn cờ bất kỳ tổ hợp tải trọng nào sai lệch so với tham số tiêu chuẩn. Xuất ra báo cáo kiểm tra kết cấu."*
- **Hiệu quả**: Rút ngắn từ 4 tiếng xuống còn 30 phút.

#### 💻 Điều phối viên BIM (BIM Coordinator)
- **Khó khăn trước đây**: "Xử lý và lập báo cáo va chạm (clash detection) giữa mô hình kết cấu và cơ điện (MEP) từ Navisworks mất hàng giờ phân loại thủ công."
- **Giải pháp với Claude**: Tải lên tệp báo cáo va chạm XML xuất từ Navisworks: *"Hãy phân tích file va chạm XML này. Nhóm các va chạm theo tầng và theo hệ thống (ví dụ: ống gió va chạm dầm kết cấu). Chỉ ra 3 cụm va chạm tọa độ lặp lại nhiều nhất và dự thảo email yêu cầu phối hợp gửi Trưởng nhóm MEP."*
- **Hiệu quả**: Rút ngắn từ 2 tiếng xuống còn 15 phút.

#### 📋 Quản lý thiết kế (Design Manager)
- **Khó khăn trước đây**: "Xây dựng danh mục kiểm tra chất lượng bản vẽ, theo dõi tiến độ phối hợp thiết kế và soạn thảo biên bản họp giao ban tốn rất nhiều ngày."
- **Giải pháp với Claude**: Tải lên file ghi âm hoặc ghi chép cuộc họp giao ban thiết kế hàng tuần: *"Trích xuất các quyết định thiết kế chính, danh sách việc cần làm phân theo bộ môn (Kiến trúc/Kết cấu/Cơ điện) và thời hạn nộp bản vẽ tiếp theo. Xuất báo cáo điều phối thiết kế tuần."*
- **Hiệu quả**: Rút ngắn từ 1 ngày xuống còn 45 phút phê duyệt.`
    },
    slides: {
      en: [
          `<div class="text-center space-y-4 font-sans">
       <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 1.3</div>
       <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Access Interfaces & Industry Use Cases</h2>
       <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Claude Interface Channels & Engineering Scenarios.</p>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">One Intelligence, Multiple Interfaces</h3>
       <div class="grid grid-cols-2 gap-2.5 text-xs font-light text-slate-700">
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>💻 Claude.ai (Web/App):</strong> Synchronized history. Desktop app features screenshot capture, internal file selection, and voice input.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>🐚 Claude Code:</strong> Terminal CLI tool. Automatically scans, runs Python scripts locally, and commits changes directly to Git.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📊 Claude for Excel:</strong> Microsoft Excel sidebar. Ideal for scanning spreadsheets and resolving nested formula '#REF!' errors.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>🔌 Integrations (Slack/Chrome):</strong> Collaborates directly in work channels or analyzes web tab context on Chrome.
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">📐 Lead Architect Case Study</h3>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-red-950">
           <strong>Traditional Challenge:</strong> "Drafting material comparisons for client proposals takes 2-3 hours of manual spec checks and formatting."
         </div>
         <div class="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl text-blue-950">
           <strong>Claude Action Prompt:</strong> <em>"Analyze this facade design task. Compare Aluminum Composite Panels (ACP) and external brick cladding in terms of cost, U-value, and aesthetic trends. Output a 1-page proposal for the client."</em>
         </div>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-950">
           <strong>Outcome:</strong> Preparation time reduced from 3 hours to 15 minutes.
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">🏗️ Senior Structural Engineer Case Study</h3>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-red-950">
           <strong>Traditional Challenge:</strong> "Writing structural calculation reports and checking load combinations against codes takes half a day."
         </div>
         <div class="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl text-blue-950">
           <strong>Claude Action Prompt:</strong> <em>"Review these wind load calculation steps according to TCVN 2737:2023. Flag any load combination deviating from standard parameters. Output a structural audit report."</em>
         </div>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-950">
           <strong>Outcome:</strong> Audit and documentation draft compressed from 4 hours to 30 minutes.
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">💻 BIM Coordinator Case Study</h3>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-red-950">
           <strong>Traditional Challenge:</strong> "Classifying and parsing thousands of MEP vs. Structural clashes from Navisworks clash reports takes hours of manual sorting."
         </div>
         <div class="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl text-blue-950">
           <strong>Claude Action Prompt:</strong> <em>"Analyze this Navisworks clash XML file. Group clashes by floor and system (e.g. duct clashing with structural beam). Identify the top 3 coordinate cluster patterns and draft a coordination email to the MEP Lead."</em>
         </div>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-950">
           <strong>Outcome:</strong> Clash parsing and coordination email drafting reduced from 2 hours to 15 minutes.
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">📋 Design Manager Case Study</h3>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-red-950">
           <strong>Traditional Challenge:</strong> "Drafting weekly coordination reports and extracting task lists from raw meeting notes takes a full day."
         </div>
         <div class="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl text-blue-950">
           <strong>Claude Action Prompt:</strong> <em>"Extract key design decisions, discipline action items (Arch/Struct/MEP), and drawing submission deadlines from these weekly design coordination meeting notes. Output a weekly coordination report."</em>
         </div>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-950">
           <strong>Outcome:</strong> Report generation reduced from 1 day to 45 minutes of review.
         </div>
       </div>
     </div>`
      ],
      vi: [
          `<div class="text-center space-y-4 font-sans">
       <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 1.3</div>
       <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Cách truy cập & Tình huống thực tế</h2>
       <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Các kênh giao diện và kịch bản ứng dụng trong thực tế xây dựng.</p>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">Cùng một mô hình, nhiều giao diện</h3>
       <div class="grid grid-cols-2 gap-2.5 text-xs font-light text-slate-700">
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>💻 Claude.ai (Web/Desktop/Mobile):</strong> Đồng bộ lịch sử. Bản desktop hỗ trợ chụp màn hình nhanh, chọn tệp cục bộ và nhập giọng nói.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>🐚 Claude Code:</strong> Công cụ dòng lệnh CLI. Tự động đổi tên tệp, chạy script Python cục bộ và đẩy lịch sử thay đổi lên Git.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>📊 Claude for Excel:</strong> Trình trợ lý sidebar Microsoft Excel. Giúp đọc bảng tính và khắc phục nhanh lỗi công thức lồng nhau '#REF!'.
         </div>
         <div class="p-2.5 bg-slate-500/5 rounded-xl border border-slate-500/10">
           <strong>🔌 Tích hợp Slack & Chrome:</strong> Trò chuyện trực tiếp trong kênh thảo luận dự án hoặc trích xuất dữ liệu nhanh từ context thẻ Chrome.
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">📐 Kiến trúc sư chủ trì (Lead Architect)</h3>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-red-950">
           <strong>Khó khăn trước đây:</strong> "Chuẩn bị bài thuyết minh ý tưởng thiết kế và so sánh các giải pháp mặt dựng (facade) tốn 2-3 tiếng soạn thảo và tra cứu thông số."
         </div>
         <div class="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl text-blue-950">
           <strong>Giải pháp với Claude:</strong> <em>"Phân tích nhiệm vụ thiết kế mặt dựng này. Hãy so sánh tấm ốp nhôm composite (ACP) và gạch thẻ ốp ngoài về mặt chi phí, hệ số truyền nhiệt (U-value) và xu hướng thẩm mỹ. Xuất ra 1 trang thuyết minh gửi chủ đầu tư."</em>
         </div>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-950">
           <strong>Hiệu quả thực tế:</strong> Thời gian chuẩn bị thuyết minh rút ngắn từ 3 tiếng xuống còn 15 phút.
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">🏗️ Kỹ sư kết cấu chính (Senior Structural Engineer)</h3>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-red-950">
           <strong>Khó khăn trước đây:</strong> "Soạn thảo báo cáo thuyết minh tính toán và rà soát tổ hợp tải trọng theo các tiêu chuẩn hiện hành (như TCVN hoặc Eurocode) mất nguyên nửa ngày."
         </div>
         <div class="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl text-blue-950">
           <strong>Giải pháp với Claude:</strong> <em>"Hãy rà soát các bước tính toán tải trọng gió này theo TCVN 2737:2023. Gắn cờ bất kỳ tổ hợp tải trọng nào sai lệch so với tham số tiêu chuẩn. Xuất ra báo cáo kiểm tra kết cấu."</em>
         </div>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-950">
           <strong>Hiệu quả thực tế:</strong> Rút ngắn thời gian rà soát và soạn báo cáo kiểm tra từ 4 tiếng xuống còn 30 phút.
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">💻 Điều phối viên BIM (BIM Coordinator)</h3>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-red-950">
           <strong>Khó khăn trước đây:</strong> "Xử lý và lập báo cáo va chạm (clash detection) giữa mô hình kết cấu và cơ điện (MEP) từ Navisworks mất hàng giờ phân loại thủ công."
         </div>
         <div class="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl text-blue-950">
           <strong>Giải pháp với Claude:</strong> <em>"Hãy phân tích file va chạm XML này. Nhóm các va chạm theo tầng và theo hệ thống (ví dụ: ống gió va chạm dầm kết cấu). Chỉ ra 3 cụm va chạm tọa độ lặp lại nhiều nhất và dự thảo email yêu cầu phối hợp gửi Trưởng nhóm MEP."</em>
         </div>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-950">
           <strong>Hiệu quả thực tế:</strong> Rút ngắn thời gian lập báo cáo va chạm và soạn email phối hợp thiết kế từ 2 tiếng xuống còn 15 phút.
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">📋 Quản lý thiết kế (Design Manager)</h3>
       <div class="space-y-2.5 text-xs font-light">
         <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl text-red-950">
           <strong>Khó khăn trước đây:</strong> "Xây dựng danh mục kiểm tra chất lượng bản vẽ, theo dõi tiến độ phối hợp thiết kế và soạn thảo biên bản họp giao ban tốn rất nhiều ngày."
         </div>
         <div class="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl text-blue-950">
           <strong>Giải pháp với Claude:</strong> <em>"Trích xuất các quyết định thiết kế chính, danh sách việc cần làm phân theo bộ môn (Kiến trúc/Kết cấu/Cơ điện) và thời hạn nộp bản vẽ tiếp theo. Xuất báo cáo điều phối thiết kế tuần."</em>
         </div>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-950">
           <strong>Hiệu quả thực tế:</strong> Thời gian tổng hợp và soạn biên bản họp giao ban tuần rút ngắn từ 1 ngày xuống còn 45 phút duyệt.
         </div>
       </div>
     </div>`
      ]
    }
  },
  {
    id: "antipatterns-exercises",
    title: {
  "en": "1.4. Anti-Patterns & Practical Exercises",
  "vi": "1.4. Sai lầm cần tránh & Bài tập áp dụng"
},
    content: {
      en: `### Anti-Patterns: Common Mistakes When Using Claude

Avoid these typical pitfalls to maximize your efficiency:

#### ❌ Treating Claude like Google
- **Mistake**: Typing short search queries like *"How to calculate wind load on a building"* or *"cladding materials"* and expecting high-quality answers.
- **Why it fails**: Claude lacks project context. Without background details, it generates generic, superficial answers.
- **Fix**: Provide role, context, task, and constraints (R-C-T-F).
  - *Example*: *"I am a structural engineer designing a 15-story office building in Da Nang. Standard wind load is based on TCVN 2737:2023. Suggest the step-by-step procedure to determine the wind pressure profile including aerodynamic coefficients."*

#### ❌ Neglecting File Uploads
- **Mistake**: Copy-pasting 500 lines of raw rebar schedules or calculation logs directly into the chat prompt.
- **Why it fails**: Copy-pasting causes tables to lose their alignment, headers, and structure.
- **Fix**: Upload drawing sheets, spreadsheets (.xlsx), or PDF code specifications directly. Claude parses structured documents (tables, coordinates, matrices) much better.

#### ❌ Using the Wrong Model for the Task
- **Mistake**: Using the largest, slowest model (Opus) for quick formatting of a single email.
- **Why it fails**: Wastes time and token limits.
- **Fix**: Use Sonnet as your daily default. Reserve Opus for highly complex tasks (structural steel schedule auditing, Revit API plug-in debugging, multi-step engineering reasoning).

#### ❌ Trusting Without Verifying
- **Mistake**: Copy-pasting Claude's legal clauses or financial calculations straight into production.
- **Why it fails**: LLMs can still hallucinate numbers or facts.
- **Fix**: Treat Claude's output as a "draft written by a talented junior colleague." Always review high-stakes data before publishing.

---

### Practical Exercises

Put what you've learned into practice right now.

#### Exercise 1: Conduct a Work Task Audit (10 minutes)
1. Open your calendar and list 5 design or engineering tasks you did recently.
2. For each task, ask yourself:
   - Does this task require expert engineering/design judgment, or is it mostly repetitive execution?
   - Do I perform this task more than 3 times a month?
   - If I had a smart virtual assistant, which parts would I delegate?
3. Map them out:
| Task | Execution (Delegate) | Judgment (Keep) | Repetitive |
| :--- | :--- | :--- | :--- |
| Drafting project RFIs | 80% writing/format | 20% technical check | Yes |
| Checking coordinate clashes | 70% grouping logs | 30% resolution | Yes |
| Auditing steel reinforcement | 90% sorting excel | 10% sign-off | Yes |
These high-delegation, high-frequency tasks are your primary workflows to test with Claude!

#### Exercise 2: Send Your First Structured Prompt (5 minutes)
Open \`claude.ai\` and try the following prompt (adapted to your role):

\`\`\`text
Role: Act as a design coordination specialist.
Context: I am a [structural engineer / architect] working on [commercial/residential projects]. My most time-consuming task is [describe task, e.g., cross-checking drawings or writing RFIs].
Task: Suggest 3 specific ways Claude can help automate or speed up this task.
Format: Output a markdown table showing the proposed workflow, the estimated setup time, and potential tradeoffs for each method.
\`\`\`
Note the response. This will be your starting point for building custom prompts in the next lessons!

---

### Summary of Key Takeaways
- 🎯 **Claude is a thinking partner, not a search engine**: It works best through dialogue and iteration.
- 🎯 **Constitutional AI**: Claude is designed to be helpful, harmless, and honest.
- 🎯 **Steerability**: You control the tone, format, length, and persona. If the output is off, refine your prompt.
- 🎯 **Avoid anti-patterns**: Upload documents directly, pick the right model, and always verify critical information.

---

### Next Lesson
Now that you know what Claude is, Lesson 2 will guide you through starting your very first conversation — navigating the interface, uploading files, and iterating to get the perfect response.
➡️ **Next: Lesson 2: Your First Conversation with Claude**`,
      vi: `### Anti-patterns — Sai lầm thường gặp khi mới dùng Claude

Hãy tránh những sai lầm kinh điển dưới đây để đạt hiệu quả cao nhất:

#### ❌ Coi Claude như Google
- **Biểu hiện**: Gõ câu lệnh cực ngắn như *"Cách tính tải trọng gió cho tòa nhà"* hoặc *"vật liệu bao che tốt nhất"* và mong nhận được tài liệu chuẩn xác.
- **Tại sao sai**: Claude không có thông tin nền về dự án. Thiếu ngữ cảnh sẽ dẫn đến câu trả lời chung chung, sáo rỗng.
- **Cách sửa**: Sử dụng khung R-C-T-F (Vai trò - Ngữ cảnh - Nhiệm vụ - Ràng buộc).
  - *Ví dụ*: *"Tôi là kỹ sư kết cấu chính thiết kế tòa nhà văn phòng 15 tầng tại Đà Nẵng. Hãy hướng dẫn tính toán tải trọng gió theo tiêu chuẩn TCVN 2737:2023. Gợi ý quy trình từng bước xác định áp lực gió bao gồm hệ số khí động học phù hợp."*

#### ❌ Không sử dụng tính năng tải tệp tin (File Upload)
- **Biểu hiện**: Sao chép và dán hàng trăm dòng thông số cấu kiện hoặc nhật ký tọa độ thô vào khung chat thay vì đính kèm tệp.
- **Tại sao sai**: Dán text thô làm mất định dạng bảng biểu, tiêu đề, khiến AI khó đọc cấu trúc tài liệu kết cấu/kiến trúc.
- **Cách sửa**: Tải trực tiếp file bản vẽ, bảng tính Excel (.xlsx) hoặc tài liệu tiêu chuẩn kỹ thuật dạng PDF lên. Claude phân tích cấu trúc file đính kèm cực kỳ tốt.

#### ❌ Dùng sai mô hình cho tác vụ
- **Biểu hiện**: Sử dụng mô hình lớn nhất, phản hồi chậm nhất (Opus) chỉ để sửa lỗi hoặc định dạng lại một email thông thường.
- **Tại sao sai**: Gây lãng phí tài nguyên và thời gian chờ đợi phản hồi.
- **Cách sửa**: Mặc định sử dụng Sonnet cho mọi tác vụ hàng ngày. Chỉ nâng cấp lên Opus khi cần xử lý các vấn đề logic phức tạp, viết plugin Revit API nâng cao hoặc tính toán kết cấu chuyên sâu.

#### ❌ Tin tưởng hoàn toàn mà không kiểm chứng
- **Biểu hiện**: Sao chép nguyên văn bảng tính hoặc hợp đồng pháp lý do Claude soạn thảo để gửi đi ngay.
- **Tại sao sai**: AI vẫn có tỷ lệ tạo ra các thông tin sai lệch (ảo giác) về số liệu hoặc điều khoản cụ thể.
- **Cách sửa**: Hãy xem kết quả của Claude như "bản nháp từ một cộng sự thực tập sinh". Luôn kiểm tra lại số liệu và các thông tin quan trọng trước khi sử dụng.

---

### Bài tập áp dụng thực tế

Hãy bắt tay vào thực hiện ngay để hình thành kỹ năng tương tác với AI:

#### Bài tập 1: Đánh giá cơ hội ứng dụng AI trong công việc (10 phút)
1. Mở lịch làm việc của bạn và liệt kê ra 5 đầu việc thiết kế hoặc kỹ thuật gần đây nhất.
2. Với mỗi đầu việc, hãy tự đặt câu hỏi:
   - Việc này cần phán đoán chuyên môn kiến trúc/kết cấu hay chỉ đơn thuần là thực thi lặp đi lặp lại?
   - Tôi có lặp lại việc này quá 3 lần/tháng không?
   - Nếu có một trợ lý đắc lực, tôi sẽ giao phần việc nào cho họ?
3. Lập bảng phân tích:
| Đầu việc | Thực thi (Giao AI) | Phán đoán (Giữ) | Lặp lại? |
| :--- | :--- | :--- | :--- |
| Soạn thảo RFI dự án | 80% viết & định dạng | 20% chốt kỹ thuật | Có |
| Phân loại va chạm mô hình BIM | 70% sắp xếp log | 30% hướng xử lý | Có |
| Thống kê thép cấu kiện | 90% tổng hợp Excel | 10% ký duyệt | Có |
Những đầu việc có tỷ lệ "giao AI" cao và lặp lại thường xuyên chính là những tác vụ bạn nên đưa vào thử nghiệm với Claude đầu tiên!

#### Bài tập 2: Gửi câu lệnh có cấu trúc đầu tiên (5 phút)
Mở \`claude.ai\` và nhập thử câu lệnh sau (hãy thay thế thông tin trong ngoặc vuông phù hợp với bạn):

\`\`\`text
Vai trò: Hãy đóng vai là chuyên gia điều phối thiết kế xây dựng.
Ngữ cảnh: Tôi là một [kỹ sư kết cấu / kiến trúc sư] chuyên thiết kế [nhà ở dân dụng / dự án thương mại]. Công việc tốn nhiều thời gian nhất của tôi là [mô tả việc tốn thời gian, ví dụ: tra cứu tiêu chuẩn hay viết RFI].
Nhiệm vụ: Đề xuất 3 cách cụ thể mà Claude có thể giúp tôi tự động hóa hoặc đẩy nhanh công việc này.
Ràng buộc: Xuất ra bảng so sánh gồm: tên giải pháp, thời gian thiết lập ban đầu và điểm cần lưu ý khi triển khai.
\`\`\`
Đọc kỹ câu trả lời và lưu lại để làm cơ sở thực hành tinh chỉnh câu lệnh ở các bài tiếp theo.

---

### Tóm tắt bài học
- 🎯 **Claude là đối tác tư duy, không phải bộ máy tìm kiếm**: Tối ưu hiệu quả qua đối thoại và tinh chỉnh liên tục.
- 🎯 **Constitutional AI**: Luôn hướng tới sự hữu ích (helpful), an toàn (harmless) và trung thực (honest).
- 🎯 **Tính steerable**: Bạn có quyền kiểm soát tông giọng, định dạng và nhân vật của AI. Hãy viết câu lệnh cụ thể hơn nếu AI trả lời chưa đúng ý.
- 🎯 **Tránh các anti-patterns**: Tải file trực tiếp, chọn đúng model và luôn rà soát kỹ lưỡng kết quả đầu ra.

---

### Bài tiếp theo
Bạn đã hiểu tổng quan Claude là gì. Bài 02 sẽ hướng dẫn chi tiết cách bắt đầu cuộc trò chuyện đầu tiên — từ việc làm quen giao diện, tải lên tài liệu cho đến cách tinh chỉnh hội thoại nhiều lượt.
➡️ **Bài tiếp theo: Bài 02: Cuộc trò chuyện đầu tiên với Claude**`
    },
    slides: {
      en: [
          `<div class="text-center space-y-4 font-sans">
       <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 1.4</div>
       <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Anti-Patterns & Practical Exercises</h2>
       <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Common mistakes, work audits, and your first prompt.</p>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">❌ Anti-Pattern 1: Treating Claude like Google</h3>
       <div class="space-y-2 text-xs font-light text-slate-700">
         <p>
           <strong>Vague Query:</strong> <em>"How to calculate wind load on a building"</em> or <em>"best wall material"</em>.
           <br/>
           <span class="text-red-600 font-bold">Why it fails:</span> Claude lacks project context, returning generic, copy-paste summaries.
         </p>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-955">
           <strong>How to fix (Use R-C-T-F Framework):</strong>
           <p class="mt-1 leading-relaxed">
             <em>"I am a Senior Structural Engineer designing a 15-story office building in Da Nang. Explain the wind load calculation procedure according to TCVN 2737:2023. Detail step-by-step how to determine wind pressure, including aerodynamic coefficients."</em>
           </p>
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">❌ Anti-Patterns 2 & 3: Neglecting Files & Wrong Models</h3>
       <div class="space-y-3 text-xs font-light text-slate-700">
         <div>
           <strong>Neglecting File Uploads:</strong>
           <p class="text-[11px] text-slate-600 mt-0.5">Copy-pasting hundreds of lines of structural rebar logs or coordinates directly into the chat breaks layout. Instead, upload spreadsheets (.xlsx), PDF specs, or text logs directly. Claude reads file structures perfectly.</p>
         </div>
         <div>
           <strong>Wrong Model Selection:</strong>
           <p class="text-[11px] text-slate-600 mt-0.5">Using the heavy, slow model (Opus) for simple emails or grammar checks wastes time and limits. Instead, use <strong>Sonnet</strong> for daily scripting, emails, and code checks. Only switch to <strong>Opus</strong> for complex mechanics or deep structural logic.</p>
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">❌ Anti-Pattern 4: Trusting Without Verifying</h3>
       <p class="text-xs md:text-sm font-light">AI models can experience **hallucinations** — generating incorrect coordinates, formula symbols, or load numbers.</p>
       <div class="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl text-xs font-light text-amber-950/90 leading-relaxed">
         <strong>The Intern Analogy:</strong>
         <p class="mt-0.5">Treat Claude's output like a draft prepared by a junior intern. It is exceptionally fast and well-structured, but you remain the licensed professional. Always audit calculations and references before signing off.</p>
       </div>
     </div>`,
          `<div class="space-y-3 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-1.5 text-slate-800">📊 Exercise 1: Work Task Audit (10 min)</h3>
       <p class="text-xs font-light">List 5 recent engineering/design tasks. Audit which parts to delegate to AI:</p>
       <div class="overflow-x-auto text-[10px] md:text-xs pt-1">
         <table class="w-full border-collapse border border-slate-200">
           <thead>
             <tr class="bg-slate-50 text-slate-800 font-bold">
               <th class="border border-slate-200 p-1.5 text-left">Task</th>
               <th class="border border-slate-200 p-1.5 text-center">Execution (AI)</th>
               <th class="border border-slate-200 p-1.5 text-center">Judgment (Keep)</th>
               <th class="border border-slate-200 p-1.5 text-center">Repetitive?</th>
             </tr>
           </thead>
           <tbody>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Drafting RFIs</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">80% writing & layout</td>
               <td class="border border-slate-200 p-1.5 text-center font-bold">20% technical signoff</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">Yes</td>
             </tr>
             <tr class="bg-slate-50/50">
               <td class="border border-slate-200 p-1.5 font-bold">BIM clash sorting</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">70% categorizing logs</td>
               <td class="border border-slate-200 p-1.5 text-center font-bold">30% solution strategy</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">Yes</td>
             </tr>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Rebar Excel lists</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">90% math compiling</td>
               <td class="border border-slate-200 p-1.5 text-center font-bold">10% signing off</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">Yes</td>
             </tr>
           </tbody>
         </table>
       </div>
       <p class="text-[10px] text-slate-500 font-light text-center mt-1">🎯 High-execution, repetitive tasks are prime candidates for your first experiments with Claude.</p>
     </div>`,
          `<div class="space-y-3 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">⚡ Exercise 2: Your First Prompt (5 min)</h3>
       <p class="text-xs font-light">Copy-paste this structure into Claude, substituting your information:</p>
       <div class="p-3 bg-slate-500/5 border border-slate-500/10 rounded-xl font-mono text-[10px] md:text-xs text-slate-700 leading-relaxed overflow-x-auto">
         <strong>Role:</strong> Construction design coordination specialist.<br/>
         <strong>Context:</strong> I am a [structural engineer / architect] designing [residential/commercial] projects. My most time-consuming task is [e.g. TCVN code checks].<br/>
         <strong>Task:</strong> Suggest 3 concrete ways Claude can automate or accelerate this task.<br/>
         <strong>Constraints:</strong> Output a comparison table showing: solution name, initial setup time, and warnings.
       </div>
     </div>`
      ],
      vi: [
          `<div class="text-center space-y-4 font-sans">
       <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 1.4</div>
       <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Sai lầm cần tránh & Bài tập áp dụng</h2>
       <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Các lỗi phổ biến khi mới dùng Claude, bài tập kiểm tra công việc và câu lệnh đầu tiên.</p>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">❌ Sai lầm 1: Coi Claude như Google</h3>
       <div class="space-y-2 text-xs font-light text-slate-700">
         <p>
           <strong>Câu lệnh mơ hồ:</strong> <em>"Cách tính tải trọng gió cho tòa nhà"</em> hoặc <em>"vật liệu bao che tốt nhất"</em>.
           <br/>
           <span class="text-red-650 font-bold">Tại sao sai:</span> Claude thiếu thông tin nền về dự án, dẫn đến câu trả lời chung chung, sáo rỗng.
         </p>
         <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-955">
           <strong>Cách khắc phục (Sử dụng khung R-C-T-F):</strong>
           <p class="mt-1 leading-relaxed">
             <em>"Tôi là kỹ sư kết cấu chính thiết kế tòa nhà văn phòng 15 tầng tại Đà Nẵng. Hãy hướng dẫn tính toán tải trọng gió theo tiêu chuẩn TCVN 2737:2023. Gợi ý quy trình từng bước xác định áp lực gió bao gồm hệ số khí động học phù hợp."</em>
           </p>
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">❌ Sai lầm 2 & 3: Bỏ qua đính kèm file & Chọn sai model</h3>
       <div class="space-y-3 text-xs font-light text-slate-700">
         <div>
           <strong>Bỏ qua đính kèm file:</strong>
           <p class="text-[11px] text-slate-600 mt-0.5">Sao chép dán hàng trăm dòng tọa độ cấu kiện hoặc bảng dữ liệu thô làm mất định dạng cấu trúc dầm/cột. Thay vào đó, hãy tải lên trực tiếp file Excel (.xlsx), PDF tiêu chuẩn hoặc bản vẽ. Claude đọc cấu trúc file đính kèm cực kỳ tốt.</p>
         </div>
         <div>
           <strong>Chọn sai mô hình:</strong>
           <p class="text-[11px] text-slate-600 mt-0.5">Dùng mô hình Opus (to nhất, chậm nhất) cho việc sửa lỗi ngữ pháp email thông thường gây lãng phí tài nguyên. Hãy mặc định chọn <strong>Sonnet</strong> cho công việc viết script, email, check code hàng ngày. Chỉ nâng lên <strong>Opus</strong> khi cần suy luận cơ học chuyên sâu, kết cấu phức tạp.</p>
         </div>
       </div>
     </div>`,
          `<div class="space-y-3.5 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">❌ Sai lầm 4: Tin tưởng hoàn toàn không kiểm chứng</h3>
       <p class="text-xs md:text-sm font-light">AI vẫn có tỷ lệ tạo ra thông tin sai lệch (**ảo giác**), tự bịa số liệu, công thức hoặc tọa độ không tồn tại.</p>
       <div class="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl text-xs font-light text-amber-950/90 leading-relaxed">
         <strong>Ví von như Thực tập sinh:</strong>
         <p class="mt-0.5">Hãy xem kết quả của Claude như "bản nháp từ một cộng sự thực tập sinh". Bản nháp này nhanh và cấu trúc đẹp, nhưng bạn là kỹ sư chịu trách nhiệm pháp lý. Luôn kiểm tra lại số liệu và các thông số quan trọng trước khi ký duyệt.</p>
       </div>
     </div>`,
          `<div class="space-y-3 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-1.5 text-slate-800">📊 Bài tập 1: Đánh giá cơ hội ứng dụng AI (10 phút)</h3>
       <p class="text-xs font-light">Liệt kê 5 đầu việc gần nhất, phân loại phần thực thi để bàn giao cho Claude:</p>
       <div class="overflow-x-auto text-[10px] md:text-xs pt-1">
         <table class="w-full border-collapse border border-slate-200">
           <thead>
             <tr class="bg-slate-50 text-slate-800 font-bold">
               <th class="border border-slate-200 p-1.5 text-left">Đầu việc</th>
               <th class="border border-slate-200 p-1.5 text-center">Thực thi (Giao AI)</th>
               <th class="border border-slate-200 p-1.5 text-center">Phán đoán (Giữ)</th>
               <th class="border border-slate-200 p-1.5 text-center">Lặp lại?</th>
             </tr>
           </thead>
           <tbody>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Soạn thảo RFI</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">80% viết & định dạng</td>
               <td class="border border-slate-200 p-1.5 text-center font-bold">20% chốt kỹ thuật</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">Có</td>
             </tr>
             <tr class="bg-slate-50/50">
               <td class="border border-slate-200 p-1.5 font-bold">Phân loại va chạm BIM</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">70% phân nhóm tọa độ</td>
               <td class="border border-slate-200 p-1.5 text-center font-bold">30% hướng xử lý</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">Có</td>
             </tr>
             <tr>
               <td class="border border-slate-200 p-1.5 font-bold">Thống kê thép dầm/cột</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">90% tổng hợp Excel</td>
               <td class="border border-slate-200 p-1.5 text-center font-bold">10% ký duyệt</td>
               <td class="border border-slate-200 p-1.5 text-center text-slate-600">Có</td>
             </tr>
           </tbody>
         </table>
       </div>
       <p class="text-[10px] text-slate-500 font-light text-center mt-1">🎯 Việc có tỷ lệ "giao AI" cao và lặp lại thường xuyên chính là thứ nên đưa vào thử nghiệm trước tiên.</p>
     </div>`,
          `<div class="space-y-3 font-sans text-slate-850">
       <h3 class="text-lg md:text-xl font-bold border-b border-black/5 pb-2 text-slate-800">⚡ Bài tập 2: Gửi câu lệnh có cấu trúc đầu tiên (5 phút)</h3>
       <p class="text-xs font-light">Mở Claude, copy câu lệnh mẫu này và điền thông tin phù hợp:</p>
       <div class="p-3 bg-slate-500/5 border border-slate-500/10 rounded-xl font-mono text-[10px] md:text-xs text-slate-700 leading-relaxed overflow-x-auto">
         <strong>Vai trò:</strong> Hãy đóng vai chuyên gia điều phối thiết kế xây dựng.<br/>
         <strong>Ngữ cảnh:</strong> Tôi là một [kỹ sư kết cấu / kiến trúc sư] chuyên thiết kế [nhà ở dân dụng / công nghiệp]. Công việc tốn thời gian nhất của tôi là [ví dụ: tra cứu tiêu chuẩn hay viết RFI].<br/>
         <strong>Nhiệm vụ:</strong> Đề xuất 3 cách cụ thể mà Claude có thể giúp tôi tự động hóa hoặc đẩy nhanh công việc này.<br/>
         <strong>Ràng buộc:</strong> Xuất ra bảng so sánh gồm: tên giải pháp, thời gian thiết lập ban đầu và điểm cần lưu ý khi triển khai.
       </div>
     </div>`
      ]
    }
  }
];
