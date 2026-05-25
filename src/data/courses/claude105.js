export const claude105Lessons = [
  {
    id: "claude-connectors-intro",
    title: {
      en: "8.1. Introduction to Connectors",
      vi: "8.1. Giới thiệu về Bộ kết nối"
    },
    content: {
      en: `### Introduction to Connectors
Estimated time: 10 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Explain what connectors are and why they matter for your work with Claude
- Differentiate between Web Connectors and Desktop Extensions

---

### What are connectors?
#### Key takeaways
Connectors transform Claude from an assistant into an informed collaborator by giving Claude access to the same tools, data, and context that you use every day. Instead of starting every conversation from scratch, Claude can work directly with your actual information.

Connectors allow Claude to read information and perform actions on your behalf. Depending on the connector and permissions you grant, Claude can search your files, retrieve documents, analyze data, create new content, update records, and execute tasks across your connected applications—all from within your conversation.

The Model Context Protocol (MCP) powers connectors. Think of MCP like USB-C for AI—a universal standard that allows Claude to connect to many different applications through a single, consistent interface. This open standard means developers can build connectors for any tool, and those connectors work seamlessly with Claude.

There are two types of connectors: web connectors and desktop extensions. Web connectors link Claude to cloud services like Google Drive, Notion, Slack, and Asana. Desktop extensions run locally on your computer through the Claude Desktop app, giving Claude access to local files and native applications.`,
      vi: `### Giới thiệu về Bộ kết nối
Thời gian ước tính: 10 phút

### Mục tiêu học tập
Đến cuối bài học này, bạn sẽ có thể:
- Giải thích các bộ kết nối (connectors) là gì và tại sao chúng quan trọng đối với công việc của bạn với Claude
- Phân biệt giữa Bộ kết nối Web (Web Connectors) và Tiện ích mở rộng Máy tính (Desktop Extensions)

---

### Connectors (Bộ kết nối) là gì?
#### Những điểm rút ra chính
Connectors chuyển đổi Claude từ một trợ lý thành một cộng sự hiểu biết bằng cách cung cấp cho Claude quyền truy cập vào các công cụ, dữ liệu và ngữ cảnh giống như bạn sử dụng hàng ngày. Thay vì bắt đầu mọi cuộc hội thoại từ con số không, Claude có thể làm việc trực tiếp với thông tin thực tế của bạn.

Connectors cho phép Claude đọc thông tin và thực hiện các hành động thay mặt cho bạn. Tùy thuộc vào bộ kết nối và các quyền bạn cấp, Claude có thể tìm kiếm tệp của bạn, truy xuất tài liệu, phân tích dữ liệu, tạo nội dung mới, cập nhật hồ sơ và thực thi các nhiệm vụ trên các ứng dụng được kết nối của bạn — tất cả đều từ trong cuộc hội thoại của bạn.

Model Context Protocol (MCP) là nền tảng vận hành các bộ kết nối. Hãy nghĩ về MCP như cổng USB-C dành cho AI — một tiêu chuẩn chung cho phép Claude kết nối với nhiều ứng dụng khác nhau thông qua một giao diện thống nhất duy nhất. Tiêu chuẩn mở này giúp các nhà phát triển có thể xây dựng bộ kết nối cho bất kỳ công cụ nào và các bộ kết nối đó hoạt động mượt mà với Claude.

Có hai loại bộ kết nối: bộ kết nối web (web connectors) và tiện ích mở rộng trên máy tính (desktop extensions). Bộ kết nối web liên kết Claude với các dịch vụ đám mây như Google Drive, Notion, Slack và Asana. Tiện ích mở rộng trên máy tính chạy cục bộ trên máy tính của bạn thông qua ứng dụng Claude Desktop, cấp cho Claude quyền truy cập vào các tệp cục bộ và ứng dụng gốc.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 8.1</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Introduction to Connectors</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Transform Claude from a chat assistant into an informed collaborator by connecting your daily work applications.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">What are Connectors?</h3>
     <div class="grid grid-cols-3 gap-3 text-xs">
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="text-amber-600 text-lg mb-1 font-bold">📂 Read & Write</div>
         <p class="text-[11px] text-slate-600">Retrieves files, analyzes data, updates records, and executes tasks across services.</p>
       </div>
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="text-blue-600 text-lg mb-1 font-bold">🔌 USB-C for AI</div>
         <p class="text-[11px] text-slate-600">Powered by Model Context Protocol (MCP), a universal standard interface for applications.</p>
       </div>
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="text-emerald-600 text-lg mb-1 font-bold">🤝 Real-Time Context</div>
         <p class="text-[11px] text-slate-600">Claude works directly with your actual daily info instead of starting every chat from scratch.</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Web Connectors vs. Desktop Extensions</h3>
     <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
       <div class="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
         <h4 class="font-bold text-blue-800 flex items-center gap-1.5">🌐 Web Connectors</h4>
         <p class="text-[11px] text-slate-600 mt-1.5">Links Claude to cloud services and SaaS tools.</p>
         <div class="flex flex-wrap gap-1 mt-2.5">
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Google Drive</span>
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Notion</span>
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Slack</span>
         </div>
       </div>
       <div class="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
         <h4 class="font-bold text-amber-800 flex items-center gap-1.5">💻 Desktop Extensions</h4>
         <p class="text-[11px] text-slate-600 mt-1.5">Runs locally on your computer through the Claude Desktop app.</p>
         <div class="flex flex-wrap gap-1 mt-2.5">
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Local Files</span>
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Browser Control</span>
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Figma App</span>
         </div>
       </div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 8.1</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Giới thiệu về Bộ kết nối</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Biến Claude từ một trợ lý chat thông thường thành cộng sự thông minh bằng cách kết nối các công cụ làm việc hàng ngày của bạn.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Bộ kết nối (Connectors) là gì?</h3>
     <div class="grid grid-cols-3 gap-3 text-xs">
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="text-amber-600 text-lg mb-1 font-bold">📂 Đọc & Ghi dữ liệu</div>
         <p class="text-[11px] text-slate-600">Truy cập tệp, phân tích dữ liệu, cập nhật hồ sơ, thực thi các tác vụ trên các dịch vụ.</p>
       </div>
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="text-blue-600 text-lg mb-1 font-bold">🔌 USB-C cho AI</div>
         <p class="text-[11px] text-slate-600">Vận hành bởi Model Context Protocol (MCP) - tiêu chuẩn giao diện kết nối vạn năng.</p>
       </div>
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="text-emerald-600 text-lg mb-1 font-bold">🤝 Ngữ cảnh Thực tế</div>
         <p class="text-[11px] text-slate-600">Claude làm việc trực tiếp với thông tin thực tế thay vì bắt đầu mọi cuộc chat từ con số 0.</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Bộ kết nối Web vs. Tiện ích Desktop</h3>
     <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
       <div class="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
         <h4 class="font-bold text-blue-800 flex items-center gap-1.5">🌐 Web Connectors</h4>
         <p class="text-[11px] text-slate-600 mt-1.5">Liên kết Claude với các dịch vụ đám mây và phần mềm SaaS.</p>
         <div class="flex flex-wrap gap-1 mt-2.5">
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Google Drive</span>
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Notion</span>
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Slack</span>
         </div>
       </div>
       <div class="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
         <h4 class="font-bold text-amber-800 flex items-center gap-1.5">💻 Desktop Extensions</h4>
         <p class="text-[11px] text-slate-600 mt-1.5">Chạy cục bộ trên máy tính cá nhân thông qua ứng dụng Claude Desktop.</p>
         <div class="flex flex-wrap gap-1 mt-2.5">
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Tệp Cục Bộ</span>
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Điều khiển Web</span>
           <span class="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px]">Ứng dụng Figma</span>
         </div>
       </div>
     </div>
   </div>`
      ]
    }
  },
  {
    id: "claude-connectors-setup",
    title: {
      en: "8.2. Finding and Setting Up Connectors",
      vi: "8.2. Tìm kiếm và Thiết lập Bộ kết nối"
    },
    content: {
      en: `### Finding and Setting Up Connectors
Estimated time: 10 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Find and navigate the connectors directory on Claude
- Connect a cloud service step-by-step
- Install a desktop extension for local files and browser controls

---

### Finding and connecting tools
Anthropic maintains a directory of recommended connectors at \`claude.ai/directory\`. The directory is organized into two tabs:
- **Web**: Cloud services and applications (Gmail, Notion, Slack, Asana, Linear, Stripe, and many more)
- **Desktop extensions**: Local tools that run on your computer through the Claude Desktop app

To browse available connectors, you can also click the \`+\` button in the lower left of the chat window, then select **Connectors**.

---

### Setting up a web connector
Here's how to connect a cloud service:
1. **Find the connector**: Navigate to \`claude.ai/directory\`, or click \`+\` > **Connectors** in any chat
2. **Click Connect**: Select the connector you want to add
3. **Authenticate**: You'll be redirected to the service's login page. Sign in with your existing credentials
4. **Grant permissions**: Review the specific permissions Claude is requesting, then authorize access
5. **Test the connection**: Return to Claude and try a simple request, like "Can you access my [tool name]?"

Once connected, Claude can search, read, and in some cases take actions within that service—depending on the permissions you've granted.

---

### Desktop extensions
Desktop extensions require the Claude Desktop app rather than the web interface. These extensions let Claude interact with local applications, your file system, and native features on macOS or Windows.

Some desktop extensions include:
- Local file access for reading and organizing documents
- Browser control for automated web tasks
- Native application integration (like Figma for design work)

To install a desktop extension:
1. Download and install the Claude Desktop app
2. Open the app and navigate to **Settings** > **Extensions**
3. Browse available extensions and click **Install**
4. Follow any additional setup steps specific to that extension`,
      vi: `### Tìm kiếm và Thiết lập Bộ kết nối
Thời gian ước tính: 10 phút

### Mục tiêu học tập
Đến cuối bài học này, bạn sẽ có thể:
- Tìm kiếm và điều hướng thư mục các bộ kết nối trên Claude
- Thực hiện kết nối dịch vụ đám mây từng bước một
- Cài đặt tiện ích mở rộng máy tính (desktop extensions) cho các tệp cục bộ và điều khiển trình duyệt

---

### Tìm kiếm và kết nối các công cụ
Anthropic duy trì một thư mục các bộ kết nối được đề xuất tại \`claude.ai/directory\`. Thư mục này được tổ chức thành hai tab:
- **Web**: Các dịch vụ và ứng dụng đám mây (Gmail, Notion, Slack, Asana, Linear, Stripe và nhiều dịch vụ khác)
- **Desktop extensions (Tiện ích mở rộng máy tính)**: Các công cụ cục bộ chạy trên máy tính của bạn thông qua ứng dụng Claude Desktop

Để duyệt các bộ kết nối có sẵn, bạn cũng có thể nhấp vào nút \`+\` ở góc dưới bên trái của cửa sổ chat, sau đó chọn **Connectors**.

---

### Thiết lập bộ kết nối web
Dưới đây là cách kết nối một dịch vụ đám mây:
1. **Tìm bộ kết nối**: Truy cập \`claude.ai/directory\` hoặc nhấp vào \`+\` > **Connectors** trong bất kỳ cuộc trò chuyện nào
2. **Nhấp vào Connect**: Chọn bộ kết nối bạn muốn thêm
3. **Xác thực**: Bạn sẽ được chuyển hướng đến trang đăng nhập của dịch vụ. Đăng nhập bằng tài khoản hiện có của bạn
4. **Cấp quyền**: Xem xét các quyền cụ thể mà Claude đang yêu cầu, sau đó phê duyệt quyền truy cập
5. **Kiểm tra kết nối**: Quay lại Claude và thử một yêu cầu đơn giản, chẳng hạn như "Bạn có thể truy cập [tên công cụ] của tôi không?"

Sau khi kết nối, Claude có thể tìm kiếm, đọc và trong một số trường hợp thực hiện các hành động trong dịch vụ đó — tùy thuộc vào các quyền bạn đã cấp.

---

### Tiện ích mở rộng máy tính (Desktop extensions)
Tiện ích mở rộng máy tính yêu cầu ứng dụng Claude Desktop thay vì giao diện web. Các tiện ích mở rộng này cho phép Claude tương tác với các ứng dụng cục bộ, hệ thống tệp và các tính năng gốc trên macOS hoặc Windows.

Một số tiện ích mở rộng máy tính bao gồm:
- Truy cập tệp cục bộ để đọc và sắp xếp tài liệu
- Điều khiển trình duyệt cho các tác vụ web tự động
- Tích hợp ứng dụng gốc (như Figma cho công việc thiết kế)

Để cài đặt một tiện ích mở rộng máy tính:
1. Tải xuống và cài đặt ứng dụng Claude Desktop
2. Mở ứng dụng và điều hướng đến **Settings** > **Extensions**
3. Duyệt qua các tiện ích mở rộng có sẵn và nhấp vào **Install**
4. Thực hiện theo bất kỳ bước thiết lập bổ sung nào cụ thể cho tiện ích mở rộng đó.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-blue-600/10 bg-blue-500/5 px-4 py-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest">Lesson 8.2</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Setting Up Connectors</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Learn how to browse the Anthropic connector directory, link cloud tools, and install desktop integrations.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">5 Steps to Set Up a Web Connector</h3>
     <div class="grid grid-cols-5 gap-2 text-center text-xs">
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">1</div>
         <h4 class="font-bold text-[11px] mt-1.5">Find</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">claude.ai/directory</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">2</div>
         <h4 class="font-bold text-[11px] mt-1.5">Connect</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Select the app</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">3</div>
         <h4 class="font-bold text-[11px] mt-1.5">Auth</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Sign in credentials</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">4</div>
         <h4 class="font-bold text-[11px] mt-1.5">Approve</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Grant permissions</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs mx-auto">5</div>
         <h4 class="font-bold text-[11px] mt-1.5 text-emerald-800">Test</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Verify on chat</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Installing Desktop Extensions</h3>
     <div class="grid grid-cols-2 gap-4 text-xs text-slate-700">
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-150">
         <h4 class="font-bold text-slate-800">Prerequisites</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-650 text-[11px]">
           <li>Must download the official **Claude Desktop app** (macOS or Windows).</li>
           <li>Requires local machine permissions for file system accesses.</li>
         </ul>
       </div>
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-150">
         <h4 class="font-bold text-slate-800">Setup Flow</h4>
         <ol class="list-decimal pl-4 mt-2 space-y-1 text-slate-650 text-[11px]">
           <li>Open Settings > **Extensions** in desktop app.</li>
           <li>Click **Install** on local extensions (e.g. Local files, Figma).</li>
           <li>Follow the prompts for native auth.</li>
         </ol>
       </div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-blue-600/10 bg-blue-500/5 px-4 py-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest">Bài học 8.2</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Thiết lập Bộ kết nối</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Tìm hiểu cách duyệt thư mục bộ kết nối của Anthropic, liên kết các công cụ đám mây và cài đặt tiện ích trên máy tính.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">5 Bước Thiết Lập Web Connector</h3>
     <div class="grid grid-cols-5 gap-2 text-center text-xs">
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">1</div>
         <h4 class="font-bold text-[11px] mt-1.5">Tìm</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">claude.ai/directory</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">2</div>
         <h4 class="font-bold text-[11px] mt-1.5">Kết nối</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Chọn ứng dụng</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">3</div>
         <h4 class="font-bold text-[11px] mt-1.5">Xác thực</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Đăng nhập tài khoản</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">4</div>
         <h4 class="font-bold text-[11px] mt-1.5">Cấp quyền</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Duyệt yêu cầu quyền</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs mx-auto">5</div>
         <h4 class="font-bold text-[11px] mt-1.5 text-emerald-800">Thử</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Kiểm tra trên chat</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Cài Đặt Tiện Ích Mở Rộng Máy Tính</h3>
     <div class="grid grid-cols-2 gap-4 text-xs text-slate-700">
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-150">
         <h4 class="font-bold text-slate-800">Điều kiện tiên quyết</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-650 text-[11px]">
           <li>Phải tải xuống ứng dụng **Claude Desktop** chính thức (macOS hoặc Windows).</li>
           <li>Yêu cầu cấp quyền cục bộ trên hệ thống để truy xuất tệp.</li>
         </ul>
       </div>
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-150">
         <h4 class="font-bold text-slate-800">Luồng cài đặt</h4>
         <ol class="list-decimal pl-4 mt-2 space-y-1 text-slate-650 text-[11px]">
           <li>Mở Settings > **Extensions** trong ứng dụng máy tính.</li>
           <li>Bấm **Install** ở tiện ích mong muốn (Tệp cục bộ, Figma, v.v.).</li>
           <li>Làm theo chỉ dẫn xác thực hệ thống.</li>
         </ol>
       </div>
     </div>
   </div>`
      ]
    }
  },
  {
    id: "claude-connectors-usage",
    title: {
      en: "8.3. Using Connectors & Security",
      vi: "8.3. Sử dụng Bộ kết nối & Bảo mật"
    },
    content: {
      en: `### Using Connectors and Security
Estimated time: 10 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Prompt Claude effectively using connected tools for project management, communication, and docs
- Understand how security, scoped access, and privacy protect your connected data

---

### Using connectors in your work
Once you've connected your tools, Claude considers them when responding to your requests. Here are some practical ways to use connected tools:

#### Project management (Asana, Linear, Jira)
- "What are my highest priority tasks due this week?"
- "Create a new task for reviewing the Q4 budget proposal"
- "Summarize the status of our product launch project"

#### Communication (Slack, Gmail)
- "Find the email thread where we discussed the vendor contract"
- "Draft a reply to the latest message in the #marketing channel"
- "What did the team decide about the timeline in yesterday's discussion?"

#### Documentation (Notion, Google Drive, Confluence)
- "Search our documentation for our brand voice guidelines"
- "Summarize the meeting notes from last week's product review"
- "What does our style guide say about using contractions?"

#### Business tools (Stripe, PayPal, Salesforce)
- "Show me revenue trends for the past quarter"
- "What's the status of the Acme Corp opportunity?"
- "List recent transactions over \$1,000"

---

### Security and permissions
When you connect Claude to external services, you're granting it access to read—and sometimes modify—data within those services. Here are some important considerations:
- **Scoped access**: Permissions are specific to what the connector needs and you can toggle individual permissions on and off within each application's menu.
- **Claude sees what you see**: Claude can only access data you have access to. Connecting your work email doesn't give Claude access to your CEO's inbox—only your own.
- **Revocable at any time**: You can disconnect a service through Claude's settings or through the third-party service's security settings. Just as with Skills, you can also find or build custom connectors. Exercise the same caution — only install connectors from trusted sources.

---

### Lesson reflection
Before moving on, consider:
- Which of your daily work tools would be most valuable to connect to Claude?
- What tasks currently require you to copy and paste information that connectors could handle automatically?
- Are there workflows where combining data from multiple connected sources would save you significant time?`,
      vi: `### Ứng dụng Bộ kết nối & Bảo mật
Thời gian ước tính: 10 phút

### Mục tiêu học tập
Đến cuối bài học này, bạn sẽ có thể:
- Thực hành viết các câu lệnh hiệu quả sử dụng các công cụ kết nối để quản lý dự án, giao tiếp và làm tài liệu
- Hiểu rõ cách bảo mật, quyền truy cập có phạm vi (scoped access) và quyền riêng tư hoạt động bảo vệ dữ liệu

---

### Sử dụng bộ kết nối trong công việc của bạn
Sau khi đã kết nối các công cụ của mình, Claude sẽ cân nhắc chúng khi phản hồi các yêu cầu của bạn. Dưới đây là một số cách thực tế để sử dụng các công cụ được kết nối:

#### Quản lý dự án (Asana, Linear, Jira)
- "Các nhiệm vụ ưu tiên cao nhất của tôi đến hạn trong tuần này là gì?"
- "Tạo một nhiệm vụ mới để xem xét đề xuất ngân sách Q4"
- "Tóm tắt trạng thái của dự án ra mắt sản phẩm của chúng tôi"

#### Giao tiếp (Slack, Gmail)
- "Tìm luồng email nơi chúng ta đã thảo luận về hợp đồng với nhà cung cấp"
- "Soạn bản thảo trả lời tin nhắn mới nhất trong kênh #marketing"
- "Nhóm đã quyết định gì về tiến độ trong cuộc thảo luận ngày hôm qua?"

#### Tài liệu (Notion, Google Drive, Confluence)
- "Tìm kiếm tài liệu của chúng tôi để biết các nguyên tắc về giọng điệu thương hiệu"
- "Tóm tắt biên bản cuộc họp từ buổi đánh giá sản phẩm tuần trước"
- "Hướng dẫn phong cách của chúng tôi nói gì về việc sử dụng từ viết tắt?"

#### Công cụ kinh doanh (Stripe, PayPal, Salesforce)
- "Hiển thị cho tôi xu hướng doanh thu trong quý qua"
- "Trạng thái cơ hội của Acme Corp là gì?"
- "Liệt kê các giao dịch gần đây trên \$1,000"

---

### Bảo mật và phân quyền
Khi kết nối Claude với các dịch vụ bên ngoài, bạn đang cấp cho nó quyền truy cập để đọc — và đôi khi là sửa đổi — dữ liệu trong các dịch vụ đó. Dưới đây là một số cân nhắc quan trọng:
- **Truy cập có phạm vi (Scoped access)**: Quyền truy cập cụ thể đối với những gì bộ kết nối cần và bạn có thể bật/tắt từng quyền riêng lẻ trong menu của mỗi ứng dụng.
- **Claude nhìn thấy những gì bạn thấy**: Claude chỉ có thể truy cập dữ liệu mà bạn có quyền truy cập. Việc kết nối email công việc của bạn không cấp cho Claude quyền truy cập vào hộp thư đến của CEO — chỉ của riêng bạn.
- **Có thể thu hồi bất cứ lúc nào**: Bạn có thể ngắt kết nối một dịch vụ thông qua cài đặt của Claude hoặc thông qua cài đặt bảo mật của dịch vụ bên thứ ba. Tương tự như với Skills (Kỹ năng), bạn cũng có thể tìm hoặc xây dựng các bộ kết nối tùy chỉnh. Hãy thận trọng tương tự — chỉ cài đặt các bộ kết nối từ các nguồn đáng tin cậy.

---

### Câu hỏi suy ngẫm
Trước khi tiếp tục, hãy cân nhắc:
- Những công cụ làm việc hàng ngày nào của bạn sẽ có giá trị nhất nếu được kết nối với Claude?
- Những tác vụ nào hiện tại yêu cầu bạn phải sao chép và dán thông tin mà các bộ kết nối có thể xử lý tự động?
- Có quy trình làm việc nào mà việc kết hợp dữ liệu từ nhiều nguồn được kết nối sẽ giúp bạn tiết kiệm đáng kể thời gian không?`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-emerald-600/10 bg-emerald-500/5 px-4 py-1.5 text-xs font-bold text-emerald-700 uppercase tracking-widest">Lesson 8.3</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Using Connectors & Security</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Implement real-world connectors workflows safely without risking data security or privacy breaches.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Practical Workflows</h3>
     <div class="grid grid-cols-2 gap-3 text-xs text-slate-700">
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold text-slate-850">📅 Project & Communication</h4>
         <ul class="list-disc pl-4 mt-1 space-y-1 text-slate-600 text-[10px] md:text-[11px]">
           <li><em>"What are my highest priority tasks due this week?"</em></li>
           <li><em>"Draft a reply to the latest message in #marketing"</em></li>
         </ul>
       </div>
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold text-slate-850">📄 Documents & Finance</h4>
         <ul class="list-disc pl-4 mt-1 space-y-1 text-slate-600 text-[10px] md:text-[11px]">
           <li><em>"Summarize meeting notes from last week's review"</em></li>
           <li><em>"List recent Stripe transactions over \$1,000"</em></li>
         </ul>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Security & Permissions</h3>
     <div class="grid grid-cols-3 gap-3 text-center text-xs">
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <div class="text-emerald-700 text-lg mb-1 font-bold">🔒 Scoped Access</div>
         <p class="text-[10px] text-slate-600">Permissions are specific to what the connector needs; toggle individual settings on/off.</p>
       </div>
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <div class="text-emerald-700 text-lg mb-1 font-bold">👁️ Access Mirroring</div>
         <p class="text-[10px] text-slate-600">Claude only sees what you see. Work email link does not reveal CEO's inbox.</p>
       </div>
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <div class="text-emerald-700 text-lg mb-1 font-bold">🚫 Revocable</div>
         <p class="text-[10px] text-slate-600">Disconnect a service at any time through settings or application controls.</p>
       </div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-emerald-600/10 bg-emerald-500/5 px-4 py-1.5 text-xs font-bold text-emerald-700 uppercase tracking-widest">Bài học 8.3</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Ứng dụng Bộ kết nối & Bảo mật</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Triển khai các luồng công việc thực tế với bộ kết nối một cách an toàn mà không sợ rò rỉ dữ liệu hoặc vi phạm bảo mật.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Quy Trình Làm Việc Thực Tế</h3>
     <div class="grid grid-cols-2 gap-3 text-xs text-slate-700">
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold text-slate-850">📅 Dự án & Giao tiếp</h4>
         <ul class="list-disc pl-4 mt-1 space-y-1 text-slate-600 text-[10px] md:text-[11px]">
           <li><em>"Các nhiệm vụ ưu tiên cao nhất của tôi đến hạn tuần này là gì?"</em></li>
           <li><em>"Soạn thảo phản hồi cho tin nhắn mới nhất trong kênh #marketing"</em></li>
         </ul>
       </div>
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold text-slate-850">📄 Tài liệu & Kinh doanh</h4>
         <ul class="list-disc pl-4 mt-1 space-y-1 text-slate-600 text-[10px] md:text-[11px]">
           <li><em>"Tóm tắt biên bản cuộc họp từ buổi đánh giá sản phẩm tuần trước"</em></li>
           <li><em>"Liệt kê các giao dịch Stripe gần đây trên \$1,000"</em></li>
         </ul>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Bảo mật & Phân quyền</h3>
     <div class="grid grid-cols-3 gap-3 text-center text-xs">
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <div class="text-emerald-700 text-lg mb-1 font-bold">🔒 Phạm vi cụ thể</div>
         <p class="text-[10px] text-slate-600">Quyền truy cập cụ thể theo nhu cầu bộ kết nối; bật/tắt dễ dàng trong menu ứng dụng.</p>
       </div>
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <div class="text-emerald-700 text-lg mb-1 font-bold">👁️ Gương soi quyền</div>
         <p class="text-[10px] text-slate-600">Claude chỉ thấy những gì bạn thấy. Kết nối email cá nhân không làm lộ email của CEO.</p>
       </div>
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <div class="text-emerald-700 text-lg mb-1 font-bold">🚫 Thu hồi bất kỳ lúc nào</div>
         <p class="text-[10px] text-slate-600">Ngắt kết nối dịch vụ bất cứ khi nào qua cài đặt Claude hoặc trang quản lý của bên thứ ba.</p>
       </div>
     </div>
   </div>`
      ]
    }
  },
  {
    id: "claude-enterprise-search-intro",
    title: {
      en: "9.1. Introduction to Enterprise Search",
      vi: "9.1. Giới thiệu Enterprise Search"
    },
    content: {
      en: `### Introduction to Enterprise Search
Estimated time: 10 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Explain what Enterprise Search is and why it functions as a pre-built project for your whole organization
- Differentiate between Regular Chat with Connectors and Enterprise Search

> [!NOTE]
> **Plan availability**: Enterprise Search is available on Team and Enterprise plans, and must be enabled by a workspace admin. If you're on a Free, Pro, or Max plan, you can skip this lesson.

---

### What is Enterprise Search?
Enterprise Search adds a dedicated "Ask {Your Org Name}" option to your sidebar. This is designed specifically for finding and synthesizing knowledge buried across your company's tools and data sources. Think of Enterprise Search as a pre-built Project for your entire organization — your company's knowledge base is already loaded, so you can jump right in to get context-aware responses to your questions.

Unlike regular chats with connectors enabled, Enterprise Search is specifically designed for information gathering, using custom instructions configured by the Anthropic team.

---

### How does it differ from Regular Chat + Connectors?

| Criteria | Regular Chat + Connectors | Enterprise Search |
| :--- | :--- | :--- |
| **Scope** | Only the tools you personally connect | Pre-configured toolset for the entire organization |
| **Instructions** | Default or project-specific instructions | Custom instructions optimized for company knowledge |
| **Setup per User** | You must set up each connector yourself | Admin sets it up once, all users benefit |
| **Discovery** | You must know where the data resides | Claude automatically searches multiple sources |
| **Best for** | Ad-hoc queries on tools you own | Organizational knowledge spanning teams |

Regular chat with connectors is your personal toolbox. Enterprise Search is your organization's toolbox, pre-arranged and shared.`,
      vi: `### Giới thiệu Enterprise Search
Thời gian ước tính: 10 phút

### Mục tiêu học tập
Sau bài học này, bạn sẽ có thể:
- Giải thích Enterprise Search là gì và tại sao nó hoạt động như một dự án được xây dựng sẵn cho toàn bộ tổ chức của bạn
- Phân biệt giữa Chat thông thường đi kèm Connectors và Enterprise Search

> [!NOTE]
> **Yêu cầu gói tài khoản**: Enterprise Search khả dụng trên các gói Team và Enterprise, và phải được kích hoạt bởi quản trị viên workspace (workspace admin). Nếu đang sử dụng gói Free, Pro hoặc Max, bạn có thể bỏ qua bài học này.

---

### Mở đầu: Khi bạn cần trí nhớ của cả tổ chức
Tình huống quen thuộc: Thứ 2 đi làm lại sau kỳ nghỉ ngắn. Bạn mở laptop và đối mặt với hàng tá email chưa đọc, hàng chục kênh Slack chưa xem, hàng loạt thông báo Notion và các thẻ Jira đang chờ duyệt.
Mỗi câu hỏi này bình thường đòi hỏi bạn phải lục lọi hàng loạt công cụ khác nhau như Slack, Gmail, Jira, Notion hay Google Drive. Bạn mất cả tiếng đồng hồ để "ramp up" trước khi có thể bắt đầu làm việc thật.

Enterprise Search chính là giải pháp. Nó hoạt động như một dự án được dựng sẵn cho toàn bộ tổ chức (pre-built Project), hiển thị trên thanh bên (sidebar) của mọi thành viên là "Ask [Tên tổ chức]". Bạn chỉ cần hỏi một câu bằng ngôn ngữ tự nhiên, Claude sẽ tự động tìm kiếm trực tiếp trên SharePoint, Slack, Gmail, Google Drive cùng lúc và tổng hợp câu trả lời kèm các nguồn trích dẫn rõ ràng.

---

### Enterprise Search là gì?
Enterprise Search hay "Ask {Tên tổ chức}" là không gian trò chuyện chuyên biệt giúp tìm kiếm và tổng hợp tri thức nằm rải rác trong các công cụ làm việc của công ty:
- Cơ sở tri thức của tổ chức đã được tích hợp sẵn.
- Các chỉ dẫn tùy chỉnh (custom instructions) được tối ưu hóa bởi đội ngũ Anthropic.
- Nhận phản hồi chính xác dựa trên ngữ cảnh thực tế của doanh nghiệp.

---

### Sự khác biệt giữa Chat thông thường + Connectors với Enterprise Search

| Tiêu chí | Regular Chat + Connectors | Enterprise Search |
| :--- | :--- | :--- |
| **Phạm vi (Scope)** | Chỉ các công cụ do cá nhân bạn tự kết nối | Bộ công cụ được cấu hình sẵn cho toàn doanh nghiệp |
| **Chỉ dẫn (Instructions)** | Mặc định hoặc theo từng Project | Chỉ dẫn tối ưu chuyên biệt cho tri thức doanh nghiệp |
| **Thiết lập (Setup)** | Từng người dùng tự cài cho bản thân | Admin cài đặt một lần, mọi người dùng đều được hưởng |
| **Tìm kiếm (Discovery)** | Bạn phải tự biết dữ liệu nằm ở công cụ nào | Claude tự động tìm trên nhiều nguồn cùng lúc |
| **Tốt nhất cho** | Truy vấn ngẫu nhiên trên công cụ bạn sở hữu | Tổng hợp tri thức tổ chức trải dài qua nhiều team |

Chat thông thường với connectors giống như hộp công cụ cá nhân của bạn. Enterprise Search chính là tủ công cụ của cả tổ chức, đã được sắp xếp sẵn và chia sẻ rộng rãi.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 9.1</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Enterprise Search Intro</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Find and synthesize knowledge buried across all your organization's tools and files simultaneously.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Regular Chat vs. Enterprise Search</h3>
     <div class="grid grid-cols-2 gap-4 text-xs">
       <div class="p-3.5 rounded-xl border border-slate-200 bg-white">
         <h4 class="font-bold text-slate-800">🔧 Regular Chat + Connectors</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-600 text-[11px]">
           <li>Only accesses tools you manually connect</li>
           <li>Best for individual, ad-hoc tasks</li>
           <li>Requires knowing where the data resides</li>
         </ul>
       </div>
       <div class="p-3.5 rounded-xl border border-blue-150 bg-blue-50/10">
         <h4 class="font-bold text-blue-900">🏢 Enterprise Search (Ask Org)</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-blue-950 text-[11px]">
           <li>Searches pre-configured org-wide tools</li>
           <li>Optimized for company-wide knowledge</li>
           <li>Auto-queries multiple sources simultaneously</li>
         </ul>
       </div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 9.1</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Giới thiệu Enterprise Search</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Tìm kiếm và tổng hợp tri thức nằm rải rác trên toàn bộ các công cụ và tài liệu của tổ chức cùng một lúc.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Chat Thường vs. Enterprise Search</h3>
     <div class="grid grid-cols-2 gap-4 text-xs">
       <div class="p-3.5 rounded-xl border border-slate-200 bg-white">
         <h4 class="font-bold text-slate-800">🔧 Chat thường + Connectors</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-600 text-[11px]">
           <li>Chỉ truy cập các công cụ bạn tự tay kết nối</li>
           <li>Phù hợp nhất cho các nhiệm vụ cá nhân, phát sinh</li>
           <li>Đòi hỏi bạn tự biết dữ liệu nằm ở đâu để hỏi</li>
         </ul>
       </div>
       <div class="p-3.5 rounded-xl border border-blue-150 bg-blue-50/10">
         <h4 class="font-bold text-blue-900">🏢 Enterprise Search (Hỏi tổ chức)</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-blue-955 text-[11px]">
           <li>Tìm trên các công cụ được cấu hình chung cho toàn công ty</li>
           <li>Tối ưu hóa riêng cho cơ sở tri thức doanh nghiệp</li>
           <li>Tự động truy vấn song song nhiều nguồn dữ liệu</li>
         </ul>
       </div>
     </div>
   </div>`
      ]
    }
  },
  {
    id: "claude-enterprise-search-querying",
    title: {
      en: "9.2. Querying Enterprise Search",
      vi: "9.2. Cách đặt câu hỏi hiệu quả"
    },
    content: {
      en: `### Querying Enterprise Search & Setup
Estimated time: 15 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Use effective prompt patterns for Enterprise Search
- Understand the two-step setup process for Admins and Users

---

### What can you ask?
Enterprise Search is particularly valuable for questions that span multiple sources or require synthesizing information from across your organization. Here are some common use cases:

#### Getting up to speed
- "What happened yesterday while I was out?"
- "Summarize key updates across the business from the last week"
- "What are the current blockers on the Platform project?"

#### Policy and process questions
- "What is our company's remote work policy?"
- "How do I submit an expense report?"
- "What's the process for requesting time off?"

#### Research and analysis
- "What are the main reasons customers cite for choosing competitors?"
- "Summarize discussions about the Q4 product roadmap"
- "Find information about our customer onboarding process"

#### Onboarding new team members
- "How does our authentication system work?"
- "Who should I talk to about learning the billing system?"
- "What tools does the engineering team use for deployment?"

#### Performance and project tracking
- "Find discussions and documents related to the marketing campaign"
- "What were the key decisions from last week's leadership meetings?"
- "Summarize team contributions to the Infrastructure initiative"

When you ask a question, Claude searches across all your connected tools—such as SharePoint documents, Slack conversations, Gmail threads, and Google Drive files—and synthesizes information into a unified response. Plus, it always cites its sources so you can get the full context.

---

### How Enterprise Search works
1. **Parse question**: Identify key entities (projects, people, time ranges, topics).
2. **Search across connected sources (simultaneous)**: SharePoint, Slack, Gmail, Google Drive, Teams, and other tools.
3. **Filter by permissions**: Only retrieve data you already have permission to access.
4. **Synthesize findings**: Combine information from multiple sources into a single response.
5. **Cite sources**: Link every claim to its original source.

---

### Setup — 2-Step Process
Enterprise Search requires a two-step setup process: first an admin configures it for the organization, then individual users authenticate with their personal accounts.

#### Step 1: Admin Setup (Owners)
The Enterprise Search project is enabled by default for all Team and Enterprise organizations, but an Owner needs to complete the initial setup before team members can use it:
1. Click "Ask Your Org" in the left sidebar.
2. Click "Set up for your org" to continue.
3. Connect your organization's tools: choose a connector for **Documents** (like Google Drive or SharePoint) and **Chat** (like Slack or Microsoft Teams).
4. Click "+ Add more" to set up any additional tools your team needs.
5. Customize the project name (Ask [Name]) and add a description.
6. Click "Finish set up."

#### Step 2: User Authentication
After an admin has set up Enterprise Search, you'll see the "Ask {Org Name}" project starred in your sidebar:
1. Click on the project in your sidebar.
2. Follow the guided onboarding flow to connect to the recommended services.
3. Authenticate with each service using your personal credentials.
4. Start asking Claude questions about your organization's knowledge.

---

### Effective Query Patterns
- **Pattern 1: Time-bounded queries**: "What was decided about pricing in the last 2 weeks?"
- **Pattern 2: Source hints**: "Check Slack #product channel for discussions about feature X."
- **Pattern 3: Specific entities**: "What is the status of Project Osprey across all teams?"
- **Pattern 4: Synthesis requests**: "Synthesize all customer feedback on onboarding and identify top 3 pain points."`,
      vi: `### Cách đặt câu hỏi & Quy trình thiết lập
Thời gian ước tính: 15 phút

### Mục tiêu học tập
Sau bài học này, bạn sẽ có thể:
- Sử dụng các mẫu đặt câu hỏi (prompt patterns) hiệu quả cho Enterprise Search
- Hiểu quy trình thiết lập 2 bước dành cho Quản trị viên (Admin) và Người dùng (User)

---

### Các loại câu hỏi Enterprise Search trả lời hiệu quả nhất
Enterprise Search đặc biệt hữu ích khi câu hỏi của bạn cần thông tin từ nhiều nguồn hoặc cần tổng hợp dữ liệu toàn công ty:

1. **Cập nhật nhanh tình hình (Ramping up):**
   - "Có chuyện gì xảy ra ngày hôm qua khi tôi nghỉ phép?"
   - "Tóm tắt các cập nhật quan trọng của công ty trong tuần qua."
   - "Các rào cản (blockers) hiện tại của dự án Platform là gì?"

2. **Quy chế và quy trình nội bộ:**
   - "Chính sách làm việc từ xa của công ty là gì?"
   - "Làm thế nào để gửi báo cáo chi phí?"
   - "Quy trình xin nghỉ phép như thế nào?"

3. **Nghiên cứu và phân tích:**
   - "Lý do chính khách hàng đưa ra khi chọn đối thủ cạnh tranh là gì?"
   - "Tóm tắt các cuộc thảo luận về lộ trình sản phẩm Q4."
   - "Tìm thông tin về quy trình tiếp nhận khách hàng mới của chúng ta."

4. **Hỗ trợ nhân viên mới hòa nhập (Onboarding):**
   - "Hệ thống xác thực của chúng ta hoạt động như thế nào?"
   - "Tôi nên liên hệ với ai để tìm hiểu về hệ thống thanh toán?"
   - "Đội kỹ thuật sử dụng những công cụ nào để triển khai hệ thống?"

5. **Theo dõi tiến độ dự án:**
   - "Tìm các cuộc thảo luận và tài liệu liên quan đến chiến dịch marketing gần đây."
   - "Các quyết định chính từ cuộc họp ban lãnh đạo tuần trước là gì?"
   - "Tóm tắt đóng góp của các đội đối với sáng kiến hạ tầng."

---

### Cách Enterprise Search hoạt động
Khi bạn hỏi, Claude thực hiện:
1. **Phân tích câu hỏi (Parse)**: Nhận diện các đối tượng chính (dự án, con người, khoảng thời gian, chủ đề).
2. **Tìm kiếm đồng thời (Search)**: Truy tìm song song trên SharePoint, Slack, Gmail, Google Drive, Teams, v.v.
3. **Lọc theo quyền hạn (Filter)**: Chỉ thu thập dữ liệu mà cá nhân bạn đã có quyền truy cập thực tế ở các công cụ gốc.
4. **Tổng hợp kết quả (Synthesize)**: Kết hợp thông tin từ nhiều nguồn thành một câu trả lời duy nhất mạch lạc.
5. **Dẫn nguồn trích dẫn (Cite)**: Mỗi luận điểm được gắn link trích dẫn nguồn gốc giúp bạn dễ dàng đối chiếu.

---

### Quy trình thiết lập 2 bước (2-Step Setup)
Enterprise Search yêu cầu thiết lập qua hai giai đoạn: admin cấu hình cho tổ chức trước, sau đó người dùng tự xác thực tài khoản cá nhân.

#### Bước 1: Quản trị viên thiết lập (Cho Owner)
Owner cần hoàn tất thiết lập ban đầu:
1. Click vào "Ask Your Org" ở thanh bên trái.
2. Click chọn "Set up for your org".
3. Kết nối công cụ của công ty: Bắt buộc chọn một công cụ Tài liệu (như Google Drive/SharePoint) và một công cụ Chat (như Slack/Teams).
4. Click "+ Add more" để thêm các công cụ phụ trợ (Notion, Jira, Confluence, v.v.).
5. Đặt tên hiển thị hiển thị trên thanh bên của mọi người dưới dạng "Ask [Tên]".
6. Thêm mô tả và nhấn "Finish setup".

#### Bước 2: Người dùng xác thực (Cho Users)
Sau khi admin hoàn tất thiết lập, bạn sẽ thấy dự án xuất hiện trên thanh bên:
1. Click vào tên dự án ở thanh bên.
2. Làm theo luồng hướng dẫn để kết nối các dịch vụ được đề xuất.
3. Xác thực tài khoản cá nhân của bạn với từng dịch vụ (Slack, Google, Microsoft 365, v.v.).
4. Bắt đầu đặt câu hỏi cho Claude.

---

### Các câu hỏi hiệu quả — 4 mẫu (Patterns)
- **Mẫu 1: Giới hạn thời gian (Time-bounded)**: "Có chuyện gì được quyết định về giá bán trong 2 tuần qua?"
- **Mẫu 2: Định hướng nguồn (Source hints)**: "Kiểm tra kênh Slack #product để tìm thảo luận về tính năng X."
- **Mẫu 3: Đối tượng cụ thể (Specific entities)**: "Trạng thái dự án Osprey trên tất cả các đội là gì?"
- **Mẫu 4: Yêu cầu tổng hợp (Synthesis requests)**: "Tổng hợp phản hồi của khách hàng về trải nghiệm onboarding và chỉ ra 3 điểm đau chính."`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-blue-600/10 bg-blue-500/5 px-4 py-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest">Lesson 9.2</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Querying Enterprise Search</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Formulate query patterns and set up Ask Org connectors properly from both admin and user angles.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">2-Step Setup Process</h3>
     <div class="grid grid-cols-2 gap-4 text-xs">
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">Step 1: Admin Setup (Owner)</h4>
         <ol class="list-decimal pl-4 mt-2 space-y-1 text-slate-600 text-[11px]">
           <li>Click <strong>"Ask Your Org"</strong> in sidebar</li>
           <li>Select <strong>"Set up for your org"</strong></li>
           <li>Connect core tools (Docs & Chat required)</li>
           <li>Name the project (e.g., Ask Acme)</li>
         </ol>
       </div>
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">Step 2: User Authentication</h4>
         <ol class="list-decimal pl-4 mt-2 space-y-1 text-slate-600 text-[11px]">
           <li>Click the starred project in sidebar</li>
           <li>Follow onboarding integration guide</li>
           <li>Sign in with your personal credentials</li>
           <li>Start asking organization-related queries</li>
         </ol>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Query Patterns & Citations</h3>
     <div class="grid grid-cols-3 gap-3 text-slate-700 text-xs">
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold">⏱️ Time Bounded</h4>
         <p class="text-[10px] text-slate-600 mt-1">"What happened yesterday while I was out?" or "Summarize decisions made since January."</p>
       </div>
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold">📂 Source Hints</h4>
         <p class="text-[10px] text-slate-650 mt-1">"Check Slack #marketing for discussions" or "Search SharePoint Legal folder for GDPR docs."</p>
       </div>
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold">📑 Synthesis</h4>
         <p class="text-[10px] text-slate-650 mt-1">"Synthesize customer feedback on onboarding and output top 3 pain points."</p>
       </div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-blue-600/10 bg-blue-500/5 px-4 py-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest">Bài học 9.2</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Đặt câu hỏi & Thiết lập</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Thiết lập các mẫu đặt câu hỏi và cấu hình connectors Ask Org từ cả góc nhìn admin lẫn người dùng.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Quy Trình Thiết Lập 2 Bước</h3>
     <div class="grid grid-cols-2 gap-4 text-xs">
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">Bước 1: Admin Thiết Lập (Owner)</h4>
         <ol class="list-decimal pl-4 mt-2 space-y-1 text-slate-600 text-[11px]">
           <li>Click <strong>"Ask Your Org"</strong> ở thanh bên</li>
           <li>Chọn <strong>"Set up for your org"</strong></li>
           <li>Kết nối các công cụ cốt lõi (Bắt buộc Tài liệu & Chat)</li>
           <li>Tùy chỉnh tên hiển thị dự án (ví dụ: Ask Acme)</li>
         </ol>
       </div>
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">Bước 2: User Xác Thực</h4>
         <ol class="list-decimal pl-4 mt-2 space-y-1 text-slate-600 text-[11px]">
           <li>Click chọn dự án có dấu sao ở thanh bên</li>
           <li>Làm theo hướng dẫn kết nối ứng dụng</li>
           <li>Đăng nhập bằng tài khoản cá nhân của bạn</li>
           <li>Bắt đầu đặt câu hỏi liên quan tới tổ chức</li>
         </ol>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Các Dạng Câu Hỏi & Trích Dẫn</h3>
     <div class="grid grid-cols-3 gap-3 text-slate-700 text-xs">
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold">⏱️ Giới Hạn Thời Gian</h4>
         <p class="text-[10px] text-slate-600 mt-1">"Có chuyện gì xảy ra hôm qua khi tôi vắng mặt?" hoặc "Tóm tắt các quyết định từ tháng 1."</p>
       </div>
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold">📂 Định Hướng Nguồn</h4>
         <p class="text-[10px] text-slate-655 mt-1">"Kiểm tra kênh Slack #marketing để tìm thảo luận" hoặc "Tìm trong thư mục Legal trên SharePoint."</p>
       </div>
       <div class="p-3 bg-black/5 rounded-xl">
         <h4 class="font-bold">📑 Tổng Hợp Tri Thức</h4>
         <p class="text-[10px] text-slate-655 mt-1">"Tổng hợp phản hồi của khách hàng về trải nghiệm onboarding và chỉ ra 3 điểm đau chính."</p>
       </div>
     </div>
   </div>`
      ]
    }
  },
  {
    id: "claude-enterprise-search-security",
    title: {
      en: "9.3. Security & Anti-patterns",
      vi: "9.3. Bảo mật & Các điểm cần tránh"
    },
    content: {
      en: `### Security, Privacy, and Anti-Patterns
Estimated time: 10 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Explain how the security model protects private data
- Recognize common anti-patterns when using Enterprise Search
- Set up and run a weekly catch-up workflow

---

### That's a lot of data … is this safe?
In short, yes. Enterprise Search only shows what you already have permission to access in the original connected tool. Plus, your conversations remain private, and your connected data isn't indexed or stored separately.

#### Core Principles:
1. **You see only what you can already see**: Enterprise Search respects your permissions in original tools. If you don't have access to the CEO's email, Claude won't either.
2. **Conversations remain private**: Your individual chats within Enterprise Search are private to you.
3. **Data is not indexed or stored separately**: Searches run live; no centralized index copy of your data is created on Claude's side.

---

### Anti-patterns with Enterprise Search
- **❌ Treat it like Google-for-org**: Typing simple keywords and expecting just links. Enterprise Search is designed to synthesize natural language questions.
- **❌ Fail to check citations**: Copy-pasting responses directly into high-stakes emails without verifying the cited sources.
- **❌ Over-share sensitive queries**: Querying sensitive HR or salary topics that should be handled through restricted official channels.
- **❌ Expect outdated info to be current**: Surfacing docs from 2 years ago and treating them as current policies. Always check the date on cited sources.
- **❌ Fail to iterate**: Giving up if the first query doesn't yield a perfect answer. You should refine your prompt and ask follow-up questions.

---

### Lesson reflection & Practice
Consider:
- What questions do you frequently ask colleagues that could be answered by searching your organization's documents and communications?
- Are there onboarding or training scenarios where Enterprise Search could help new team members get up to speed faster?

#### Practical Exercises:
1. **Authenticate Enterprise Search (5 mins)**: Star "Ask [Org Name]", run onboarding flow, connect your Slack and Google Workspace accounts.
2. **Weekly Catch-up Query (10 mins)**: Next Monday, prompt: *"Summarize key updates across the business from the last week. Include product decisions, customer wins, and upcoming priorities."*`,
      vi: `### Bảo mật, Quyền riêng tư & Các lỗi cần tránh
Thời gian ước tính: 10 phút

### Mục tiêu học tập
Sau bài học này, bạn sẽ có thể:
- Giải thích mô hình bảo mật bảo vệ dữ liệu nội bộ của doanh nghiệp
- Nhận diện các lỗi (anti-patterns) phổ biến khi dùng Enterprise Search
- Thiết lập quy trình tự động cập nhật thông tin hàng tuần

---

### Bảo mật và quyền riêng tư: "Liệu có an toàn?"
Câu trả lời ngắn gọn là: Có.
- **Bạn chỉ thấy những gì bạn có quyền thấy**: Claude tuân thủ nghiêm ngặt phân quyền thực tế của bạn trên các công cụ gốc. Kênh Slack kín bạn không tham gia hoặc hộp thư của CEO thì Claude hoàn toàn không thể tiếp cận.
- **Cuộc hội thoại mang tính riêng tư**: Các cuộc trò chuyện của bạn trong Enterprise Search chỉ có bạn nhìn thấy, không chia sẻ với tổ chức.
- **Không sao chép dữ liệu**: Claude tìm kiếm trực tiếp (live search) trên các công cụ kết nối chứ không tạo chỉ mục tập trung hay giữ bản sao dữ liệu của bạn trên hệ thống của mình.

---

### Các lỗi phổ biến (Anti-patterns) khi sử dụng
- **❌ Coi Enterprise Search như Google nội bộ**: Chỉ gõ từ khóa đơn giản rồi mong chờ nhận về danh sách đường link. Hãy đặt câu hỏi bằng ngôn ngữ tự nhiên để Claude tổng hợp thông tin.
- **❌ Không đối chiếu nguồn trích dẫn**: Sao chép nguyên văn câu trả lời gửi cho sếp hoặc đối tác mà không nhấp vào nguồn trích dẫn để xác nhận tính chính xác.
- **❌ Đặt câu hỏi quá nhạy cảm**: Truy vấn về vấn đề nhân sự, lương bổng hoặc kế hoạch mua bán sáp nhập nhạy cảm (các truy vấn này có thể được ghi lại trong lịch sử sử dụng của admin).
- **❌ Coi thông tin cũ là thông tin hiện tại**: Claude có thể tìm thấy các tài liệu cũ từ nhiều năm trước. Hãy chú ý kiểm tra mốc thời gian trên tài liệu trích dẫn.
- **❌ Không lặp lại câu lệnh (Iterate)**: Bỏ cuộc khi câu trả lời đầu tiên chưa hoàn hảo. Hãy tiếp tục hỏi sâu hơn để Claude khai thác thêm thông tin.

---

### Áp dụng ngay & Câu hỏi suy ngẫm
- Công cụ làm việc hàng ngày nào của bạn sẽ mang lại nhiều giá trị nhất khi được đưa vào Enterprise Search?
- Có những tình huống đào tạo nhân sự mới nào mà Enterprise Search có thể giúp họ tự tìm hiểu thông tin nhanh hơn không?

#### Bài tập thực hành:
1. **Xác thực tài khoản (5 phút)**: Kích hoạt dự án "Ask [Tên tổ chức]" ở thanh bên, kết nối tài khoản Slack/Google Drive cá nhân của bạn.
2. **Truy vấn cập nhật thứ Hai đầu tuần (10 phút)**: Soạn câu lệnh: *"Tóm tắt các cập nhật quan trọng của công ty trong tuần qua. Bao gồm các quyết định sản phẩm, phản hồi khách hàng và các ưu tiên tiếp theo."*`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-emerald-600/10 bg-emerald-500/5 px-4 py-1.5 text-xs font-bold text-emerald-700 uppercase tracking-widest">Lesson 9.3</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Security & Anti-patterns</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Understand permissions alignment, conversation privacy, and critical anti-patterns when query Ask Org.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Security Principles</h3>
     <div class="grid grid-cols-3 gap-3 text-center text-slate-700 text-xs">
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <span class="text-lg">🔒</span>
         <h4 class="font-bold mt-1">Permissions Respect</h4>
         <p class="text-[10px] text-slate-600">Claude only reads data you personally have permission to access in original apps.</p>
       </div>
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <span class="text-lg">💬</span>
         <h4 class="font-bold mt-1">Private Chats</h4>
         <p class="text-[10px] text-slate-600">Your conversations within Enterprise Search remain private and are not shared.</p>
       </div>
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <span class="text-lg">⚡</span>
         <h4 class="font-bold mt-1">No Duplication</h4>
         <p class="text-[10px] text-slate-600">Searches run live; no centralized index duplicate copy of your data is created.</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Enterprise Search Anti-patterns</h3>
     <div class="grid grid-cols-2 gap-3 text-xs">
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <h4 class="font-bold text-red-800">❌ Treat as Keyword Search</h4>
         <p class="text-[10px] text-slate-600 mt-1">Typing simple keyword and expecting only links. Enterprise Search works best on natural language synthesis.</p>
       </div>
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <h4 class="font-bold text-red-800">❌ Skip Citations Checks</h4>
         <p class="text-[10px] text-slate-600 mt-1">Copying reports directly to executives without clicking sources and verifying accuracy.</p>
       </div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-emerald-600/10 bg-emerald-500/5 px-4 py-1.5 text-xs font-bold text-emerald-700 uppercase tracking-widest">Bài học 9.3</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Bảo mật & Các lỗi cần tránh</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Hiểu rõ cơ chế phân quyền đồng nhất, bảo mật hội thoại và các anti-patterns nguy hiểm khi hỏi thông tin công ty.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Nguyên Tắc Bảo Mật Dữ Liệu</h3>
     <div class="grid grid-cols-3 gap-3 text-center text-slate-700 text-xs">
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <span class="text-lg">🔒</span>
         <h4 class="font-bold mt-1">Tôn Trọng Phân Quyền</h4>
         <p class="text-[10px] text-slate-600">Claude chỉ đọc được dữ liệu mà cá nhân bạn đã có quyền truy cập thực tế ở các công cụ gốc.</p>
       </div>
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <span class="text-lg">💬</span>
         <h4 class="font-bold mt-1">Hội Thoại Riêng Tư</h4>
         <p class="text-[10px] text-slate-600">Các cuộc trò chuyện của bạn trong Enterprise Search hoàn toàn bảo mật.</p>
       </div>
       <div class="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
         <span class="text-lg">⚡</span>
         <h4 class="font-bold mt-1">Không Lưu Bản Sao</h4>
         <p class="text-[10px] text-slate-600">Truy vấn chạy trực tiếp theo thời gian thực; không tạo chỉ mục lưu trữ trung gian.</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Các lỗi phổ biến cần tránh</h3>
     <div class="grid grid-cols-2 gap-3 text-xs">
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <h4 class="font-bold text-red-800">❌ Coi như tìm kiếm từ khóa</h4>
         <p class="text-[10px] text-slate-600 mt-1">Gõ từ khóa đơn giản rồi mong chờ nhận về list link. ES hoạt động tốt nhất khi hỏi tự nhiên để tổng hợp.</p>
       </div>
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <h4 class="font-bold text-red-800">❌ Không đối chiếu nguồn</h4>
         <p class="text-[10px] text-slate-600 mt-1">Sao chép báo cáo gửi thẳng cho cấp quản lý mà không click nguồn kiểm chứng tính xác thực.</p>
       </div>
     </div>
   </div>`
      ]
    }
  },
  {
    id: "claude-research-what-is",
    title: {
      en: "10.1. What is Research Mode?",
      vi: "10.1. Chế độ Research là gì?"
    },
    content: {
      en: `### Introduction to Research Mode
Estimated time: 10 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Explain what Research mode is and how it transforms Claude into a systematic investigator
- Understand the 4-step agentic process of planning, searching, synthesizing, and citing sources
- Use the background research indicators and see how Extended Thinking activates automatically

---

### What is Research?
Research is an advanced feature that transforms Claude from a conversational assistant into a systematic investigator. When you enable Research, Claude doesn't just answer your question—it explores it from multiple angles, synthesizing information from across the web and your connected integrations.

Think of it as having a skilled research assistant who can spend hours gathering information, cross-referencing sources, and compiling a comprehensive report—except it happens in minutes instead of hours.

Research is particularly valuable when you need more than a quick answer. It's designed for situations where a thorough understanding requires pulling together information from multiple sources, comparing different perspectives, and synthesizing findings into actionable insights.

---

### How Research works — agentic, multi-step process
When you enable Research, you're activating an agentic, multi-step process that goes far beyond a simple web search. Claude autonomously decides what to search next based on what it has already found, pursuing leads and filling gaps without you needing to direct each step.

#### The 4-Step Process:
1. **Plan**: Extended thinking automatically activates. Claude breaks down your request, identifies what information it needs, and plans how to investigate different angles of your question.
2. **Iterative Search**: Rather than running a single search, Claude conducts many searches that build on each other. It determines what to investigate next based on what it finds, pursuing promising leads and filling in gaps.
3. **Synthesize**: After gathering information from multiple sources—including the web and any connected integrations like Gmail, Google Calendar, or Google Drive—Claude compiles everything into a comprehensive, well-organized report.
4. **Cite**: Every claim in Research reports links back to its source, making it easy to verify information and dig deeper when needed.

---

### Extended Thinking is auto-enabled
With Research, Extended Thinking is automatically enabled. This combination lets Claude plan its approach thoughtfully and gather comprehensive information, breaking complex requests into manageable pieces. 
You will see a thinking indicator with a timer while Claude works in the background, and you can click the expandable section to view Claude's exact thought process.

---

### Enabling and Using Research
1. Click the \`+\` button on the bottom left of your chat interface.
2. Select **Research** from the menu (it turns blue/highlighted when active).
3. Enter your prompt and submit.
4. Claude will work in the background. You can go do other work, and Claude will deliver a notification when finished.

> [!IMPORTANT]
> **Web search must be enabled for Research to function**. If you haven't already turned on web search, you can do so from the same \`+\` menu.`,
      vi: `### Chế độ Research là gì?
Thời gian ước tính: 10 phút

### Mục tiêu học tập
Sau bài học này, bạn sẽ có thể:
- Giải thích chế độ Research là gì và cách nó biến Claude thành một nhà điều tra hệ thống
- Hiểu quy trình tự động 4 bước bao gồm: Lên kế hoạch, Tìm kiếm nối tiếp, Tổng hợp, và Dẫn nguồn
- Sử dụng các thanh hiển thị tiến trình nghiên cứu ngầm và xem cách Extended Thinking tự động kích hoạt

---

### Mở đầu: Khi tìm kiếm web thông thường là không đủ
Hãy tưởng tượng bạn được giao nhiệm vụ chuẩn bị địa điểm cho buổi họp team offsite gồm 30 người trong vòng 3 ngày, với ngân sách giới hạn và nhiều điều kiện đi kèm về tiện ích phòng họp, ăn uống và khoảng cách địa lý.
Thông thường, bạn sẽ mất cả ngày để mở hàng chục tab, so sánh giá cả, tiện ích và tổng hợp đánh giá của khách hàng, sau đó tự tay lập file so sánh.
Với **Research mode**, bạn chỉ cần viết prompt chi tiết, kích hoạt tính năng Research và chờ 15-25 phút. Claude sẽ đóng vai trò như một trợ lý nghiên cứu chuyên nghiệp, tự động thực hiện nhiều vòng tìm kiếm liên tiếp, đào sâu và lập một bản báo cáo so sánh đầy đủ kèm trích dẫn nguồn có thể kiểm chứng.

---

### Research mode là gì?
Research là tính năng nâng cao giúp biến Claude từ một chatbot thông thường thành một nhà điều tra hệ thống:
- **Tự động vận hành dạng tác tử (agentic)**: Thay vì chỉ thực hiện một lượt tìm kiếm duy nhất, Claude sẽ liên tục phân tích kết quả tìm được để quyết định từ khóa tiếp theo cần tìm là gì, từ đó chủ động lấp đầy các khoảng trống thông tin.
- **Báo cáo chuyên sâu chỉ trong vài phút**: Phần lớn báo cáo được hoàn thành trong vòng 5 đến 15 phút. Đối với các chủ đề cực kỳ phức tạp, quá trình này có thể kéo dài tối đa 45 phút — thay thế cho nhiều giờ nghiên cứu thủ công của con người.
- **Dẫn nguồn kiểm chứng trực quan**: Mỗi luận điểm trong báo cáo đều được gắn kèm đường link trích dẫn gốc, giúp bạn dễ dàng xác thực tính chính xác.

---

### Cách Research hoạt động
Chế độ Research vận hành theo một quy trình 4 bước khép kín:
1. **Lên kế hoạch (Step 1 - Plan)**: Khi kích hoạt Research, chế độ Extended Thinking sẽ tự động bật để Claude phân tích yêu cầu, xác định các thông tin còn thiếu và lập lộ trình tìm kiếm.
2. **Tìm kiếm nhiều vòng (Step 2 - Search)**: Claude thực hiện nhiều lệnh tìm kiếm nối tiếp nhau. Thông tin thu được từ vòng trước sẽ làm cơ sở để Claude tinh chỉnh từ khóa cho vòng sau.
3. **Tổng hợp kết quả (Step 3 - Synthesize)**: Claude thu thập dữ liệu từ Web và các ứng dụng kết nối (Gmail, Drive, Lịch) rồi tổng hợp thành một báo cáo có cấu trúc chặt chẽ.
4. **Cung cấp nguồn dẫn (Step 4 - Cite)**: Toàn bộ các số liệu và nhận định đều đi kèm nguồn trích dẫn gốc để người dùng tự xác thực khi cần.

---

### Extended Thinking tự động kích hoạt
Sự kết hợp này giúp Claude lên kế hoạch nghiên cứu một cách chu đáo, chia nhỏ yêu cầu phức tạp và tiếp cận vấn đề từ nhiều góc độ. Bạn sẽ thấy một thanh tiến trình cùng bộ đếm thời gian khi Claude đang xử lý ở chế độ nền, và bạn có thể nhấp vào phần mở rộng để xem trực tiếp các suy luận của Claude.

---

### Kích hoạt và Sử dụng Research
1. Click vào biểu tượng nút \`+\` ở góc dưới bên trái khung chat.
2. Chọn **Research** từ menu (nút này sẽ chuyển sang màu xanh khi được kích hoạt).
3. Nhập câu lệnh (prompt) và gửi đi.
4. Claude sẽ xử lý ngầm. Bạn có thể làm việc khác, Claude sẽ thông báo khi báo cáo hoàn thành.

> [!IMPORTANT]
> **Tính năng Web Search phải được bật** thì chế độ Research mới hoạt động được. Nếu chưa bật, bạn hãy bật nó trong cùng menu \`+\`.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Lesson 10.1</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">What is Research Mode?</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Deploy Claude as an agentic assistant that systematically searches, cross-references, and drafts reports in minutes.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">How Research Works</h3>
     <div class="grid grid-cols-4 gap-2 text-center text-xs">
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">1</div>
         <h4 class="font-bold text-[11px] mt-1.5">Plan</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Extended thinking schedules investigation angles</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">2</div>
         <h4 class="font-bold text-[11px] mt-1.5">Search</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Runs sequential web and tool queries</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">3</div>
         <h4 class="font-bold text-[11px] mt-1.5">Synthesize</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Aggregates facts into organized reports</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs mx-auto">4</div>
         <h4 class="font-bold text-[11px] mt-1.5 text-emerald-800">Cite</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Attaches verification links to all claims</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Extended Thinking & Background execution</h3>
     <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700">
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">🔍 Extended Thinking</h4>
         <p class="text-[11px] text-slate-600 mt-1.5">Automatically activates with Research. Claude plans its approach and explains its reasoning process, keeping the research transparent.</p>
       </div>
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">⏳ Background Running</h4>
         <p class="text-[11px] text-slate-600 mt-1.5">Since complex reports take 5 to 45 minutes, Claude operates in the background. You can exit the chat; a browser notification alerts you when it completes.</p>
       </div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest">Bài học 10.1</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Research Mode là gì?</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Triển khai Claude như một tác tử thông minh tự động tìm kiếm, đối chiếu và lập báo cáo nghiên cứu chỉ trong vài phút.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Quy Trình Nghiên Cứu Hoạt Động</h3>
     <div class="grid grid-cols-4 gap-2 text-center text-xs">
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">1</div>
         <h4 class="font-bold text-[11px] mt-1.5">Lên Kế Hoạch</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Extended thinking tự động phân tích hướng đi</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">2</div>
         <h4 class="font-bold text-[11px] mt-1.5">Tìm Kiếm</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Chạy nhiều vòng truy vấn Web & Công cụ kết nối</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs mx-auto">3</div>
         <h4 class="font-bold text-[11px] mt-1.5">Tổng Hợp</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Hệ thống hóa dữ liệu thô thành báo cáo hoàn chỉnh</p>
       </div>
       <div class="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs mx-auto">4</div>
         <h4 class="font-bold text-[11px] mt-1.5 text-emerald-800">Dẫn Nguồn</h4>
         <p class="text-[9px] text-slate-500 mt-0.5">Đính kèm link kiểm chứng cho các luận điểm</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Extended Thinking & Chạy nền</h3>
     <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700">
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">🔍 Tư duy mở rộng (Extended Thinking)</h4>
         <p class="text-[11px] text-slate-600 mt-1.5">Tự động kích hoạt cùng với Research. Claude lập kế hoạch tiếp cận và giải thích suy luận một cách minh bạch, rõ ràng.</p>
       </div>
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">⏳ Xử lý ngầm ở chế độ nền</h4>
         <p class="text-[11px] text-slate-600 mt-1.5">Vì các báo cáo phức tạp mất 5-45 phút, Claude chạy ngầm. Bạn có thể rời trang chat; trình duyệt sẽ thông báo khi hoàn thành.</p>
       </div>
     </div>
   </div>`
      ]
    }
  },
  {
    id: "claude-research-comparison",
    title: {
      en: "10.2. Research Mode vs. Other Modes",
      vi: "10.2. So sánh Chế độ Research với các chế độ khác"
    },
    content: {
      en: `### Research Mode vs. Other Modes
Estimated time: 10 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Decide when to use Research Mode vs. Web Search vs. Extended Thinking vs. Enterprise Search
- Analyze the Research Decision Tree and the comparison matrix

---

### When to use Research
Understanding when to use Research versus other Claude capabilities helps you get the best results for your specific needs.

#### Use Research when you need:
- Comprehensive reports that synthesize information from multiple sources
- In-depth analysis across the web and your connected integrations (like Google Workspace)
- Thorough investigations that would typically require hours of manual work
- Comparative analysis, such as evaluating competitors or vendor options
- Reports with citations you can verify

---

### Research Decision Tree
To choose the right capability, ask yourself:
1. **Is it a quick fact lookup?** (Today's stock price, company address) -> Use **Web Search** (seconds).
2. **Is it internal to your organization?** (Company policies, team updates, internal files) -> Use **Enterprise Search** (30 seconds).
3. **Is it a complex logical problem requiring no external data?** (Debugging code, math, logic reasoning) -> Use **Extended Thinking** (seconds to minutes).
4. **Is it a complex, multi-source external investigation?** (Market analysis, competitor evaluations, literature review) -> Use **Research Mode** (5 to 45 minutes).

---

### Comparison Matrix

| Feature | Research Mode | Web Search | Extended Thinking | Enterprise Search |
| :--- | :--- | :--- | :--- | :--- |
| **Sources** | Web + connected integrations (deep) | Web (shallow) | Internal reasoning only | Org's internal tools |
| **Time** | 5 - 45 minutes | Seconds | Seconds - minutes | Seconds - minute |
| **Output** | Structured report with sections | Linked results | Step-by-step reasoning | Synthesis from org data |
| **Citations** | Always | Depends | No (internal reasoning) | Always (from org) |
| **Best for** | Thorough investigations | Quick facts | Complex logic & math | Org knowledge queries |`,
      vi: `### So sánh Chế độ Research với các chế độ khác
Thời gian ước tính: 10 phút

### Mục tiêu học tập
Sau bài học này, bạn sẽ có thể:
- Quyết định khi nào nên dùng Research Mode so với Web Search, Extended Thinking, và Enterprise Search
- Phân tích cây quyết định (decision tree) và ma trận so sánh các chế độ

---

### Khi nào nên dùng Research?
Hiểu được khi nào cần dùng Research sẽ giúp bạn tận dụng tối đa năng lực của Claude.

#### Bạn nên dùng Research khi cần:
- Báo cáo tổng hợp toàn diện từ nhiều nguồn khác nhau.
- Phân tích chuyên sâu kết hợp giữa Web và các công cụ nội bộ đã liên kết (như Google Workspace).
- Thực hiện các cuộc điều tra lớn đòi hỏi nhiều giờ tìm kiếm thủ công.
- Phân tích so sánh (đánh giá đối thủ cạnh tranh, lựa chọn nhà cung cấp).
- Báo cáo có nguồn dẫn (citations) có thể kiểm chứng độc lập.

---

### Cây quyết định sử dụng các chế độ
Để chọn đúng tính năng của Claude, hãy tự hỏi:
1. **Có phải là tra cứu sự thật nhanh không?** (Giá cổ phiếu hôm nay, địa chỉ công ty) -> Dùng **Web Search** (vài giây).
2. **Có phải là thông tin nội bộ tổ chức không?** (Chính sách công ty, cập nhật đội nhóm, tài liệu nội bộ) -> Dùng **Enterprise Search** (30 giây).
3. **Có phải là bài toán logic phức tạp không cần dữ liệu ngoài?** (Sửa code, giải toán, suy luận logic) -> Dùng **Extended Thinking** (vài giây đến vài phút).
4. **Có phải cuộc điều tra lớn, phức tạp, đa nguồn bên ngoài?** (Phân tích thị trường, nghiên cứu đối thủ, tổng hợp tài liệu) -> Dùng **Research Mode** (5 đến 45 phút).

---

### Ma trận so sánh các chế độ hoạt động của Claude:

| Chế độ | Nguồn dữ liệu | Thời gian | Đầu ra phù hợp nhất | Dẫn nguồn (Citations) |
| :--- | :--- | :--- | :--- | :--- |
| **Research mode** | Web + Tích hợp nội bộ (sâu) | 5 - 45 phút | Báo cáo chi tiết có cấu trúc | Luôn luôn |
| **Web Search** | Web thông thường (nông) | Vài giây | Tra cứu thông tin nhanh, sự kiện nóng | Tùy trường hợp |
| **Extended Thinking** | Tư duy logic nội bộ của mô hình | Vài giây - phút | Giải bài toán logic, gỡ lỗi code | Không (Tự suy luận) |
| **Enterprise Search** | Tri thức nội bộ toàn tổ chức | Vài giây - phút | Tra cứu quy định, tình hình dự án | Luôn luôn (từ nội bộ) |`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-blue-600/10 bg-blue-500/5 px-4 py-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest">Lesson 10.2</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Research Mode vs. Other Modes</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Compare deep-dive research with quick web searches, logical reasoning, and organization search tools.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Web Search vs. Research Mode</h3>
     <div class="grid grid-cols-2 gap-4 text-xs">
       <div class="p-3.5 rounded-xl border border-slate-200 bg-white">
         <h4 class="font-bold text-slate-850">🌐 Web Search (Shallow)</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-600 text-[11px]">
           <li>1 query → 1 round of search results</li>
           <li>Skims top 10 results; returns links</li>
           <li>Instant output for simple facts</li>
         </ul>
       </div>
       <div class="p-3.5 rounded-xl border border-blue-150 bg-blue-50/10">
         <h4 class="font-bold text-blue-900">🔬 Research Mode (Deep & Agentic)</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-blue-955 text-[11px]">
           <li>Multiple rounds of search building on findings</li>
           <li>Deep reads 20-50+ sources; cross-references</li>
           <li>Outputs structured reports with live citations</li>
         </ul>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Research Decision Tree</h3>
     <div class="grid grid-cols-4 gap-2 text-center text-[10px] text-slate-700">
       <div class="p-2 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">Quick Fact?</div>
         <p class="text-[9px] text-slate-500 mt-1">Stock price, address</p>
         <div class="mt-2 text-[10px] font-bold text-amber-700">🌐 Web Search</div>
       </div>
       <div class="p-2 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">Internal Org?</div>
         <p class="text-[9px] text-slate-500 mt-1">Policies, Slack messages</p>
         <div class="mt-2 text-[10px] font-bold text-blue-700">🏢 Ask Org</div>
       </div>
       <div class="p-2 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">Pure Logic?</div>
         <p class="text-[9px] text-slate-500 mt-1">Debugging, math puzzles</p>
         <div class="mt-2 text-[10px] font-bold text-indigo-700">🧠 Thinking</div>
       </div>
       <div class="p-2 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">Deep Report?</div>
         <p class="text-[9px] text-slate-500 mt-1">Competitors, vendor lists</p>
         <div class="mt-2 text-[10px] font-bold text-emerald-700">🔬 Research</div>
       </div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-blue-600/10 bg-blue-500/5 px-4 py-1.5 text-xs font-bold text-blue-700 uppercase tracking-widest">Bài học 10.2</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">So sánh Chế độ Research</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">So sánh nghiên cứu chuyên sâu với tra cứu nhanh trên web, suy luận logic và tìm kiếm nội bộ công ty.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Tìm kiếm Web vs. Chế độ Research</h3>
     <div class="grid grid-cols-2 gap-4 text-xs">
       <div class="p-3.5 rounded-xl border border-slate-200 bg-white">
         <h4 class="font-bold text-slate-850">🌐 Tìm kiếm Web (Nông)</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-slate-600 text-[11px]">
           <li>1 câu truy vấn → 1 lượt trả về kết quả</li>
           <li>Đọc lướt 10 trang đầu; trả về các đường link</li>
           <li>Kết quả tức thì cho các sự thật đơn giản</li>
         </ul>
       </div>
       <div class="p-3.5 rounded-xl border border-blue-150 bg-blue-50/10">
         <h4 class="font-bold text-blue-900">🔬 Chế độ Research (Sâu & Tự động)</h4>
         <ul class="list-disc pl-4 mt-2 space-y-1 text-blue-955 text-[11px]">
           <li>Nhiều vòng tìm kiếm nối tiếp dựa trên thông tin thu được</li>
           <li>Đọc sâu 20-50+ nguồn dữ liệu; đối chiếu thông tin chéo</li>
           <li>Xuất báo cáo có cấu trúc chặt chẽ kèm trích dẫn gốc</li>
         </ul>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Cây Quyết Định Sử Dụng</h3>
     <div class="grid grid-cols-4 gap-2 text-center text-[10px] text-slate-700">
       <div class="p-2 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">Sự thật nhanh?</div>
         <p class="text-[9px] text-slate-500 mt-1">Giá cổ phiếu, địa chỉ</p>
         <div class="mt-2 text-[10px] font-bold text-amber-700">🌐 Web Search</div>
       </div>
       <div class="p-2 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">Tin nội bộ?</div>
         <p class="text-[9px] text-slate-500 mt-1">Chính sách, chat Slack</p>
         <div class="mt-2 text-[10px] font-bold text-blue-700">🏢 Ask Org</div>
       </div>
       <div class="p-2 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">Logic thuần?</div>
         <p class="text-[9px] text-slate-500 mt-1">Gỡ lỗi code, giải toán</p>
         <div class="mt-2 text-[10px] font-bold text-indigo-700">🧠 Thinking</div>
       </div>
       <div class="p-2 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">Báo cáo sâu?</div>
         <p class="text-[9px] text-slate-500 mt-1">Tìm đối thủ, đối tác</p>
         <div class="mt-2 text-[10px] font-bold text-emerald-700">🔬 Research</div>
       </div>
     </div>
   </div>`
      ]
    }
  },
  {
    id: "claude-research-prompts",
    title: {
      en: "10.3. Writing Effective Research Prompts",
      vi: "10.3. Cách viết Prompt Research hiệu quả"
    },
    content: {
      en: `### Writing Effective Research Prompts
Estimated time: 10 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Formulate specific, high-ROI research prompts
- Apply structure, sections, and constraints to focus Claude's research
- Use a standard prompt template for research investigations

---

### Tips for effective Research prompts
Since Research can take 5 to 45 minutes depending on complexity, investing time in crafting your prompt pays off. Here are some strategies:

1. **Be specific about your goals**: Instead of "Tell me about the EV market," try "Analyze the electric vehicle battery market—identify key players, technology trends, and supply chain challenges that might affect investment decisions."
2. **Specify the sections or structure you want**: Claude will organize its findings around the structure you provide. For example: "Compare venue options for a team offsite including: location and accessibility, meeting space and amenities, catering options, and pricing considerations."
3. **Include relevant constraints**: Budget ranges, timelines, geographic requirements, and other parameters help Claude focus its research on relevant options rather than returning an overwhelming, generic list.
4. **Ask Claude to help refine your prompt**: If you're not sure how to frame your research question, you can ask Claude to help you write a better Research prompt before enabling the feature:
   - *Prompt: "I want to research [topic]. Help me draft a better Research prompt — what sections would be most useful? What constraints should I specify?"*

---

### Research Prompt Template
Use the following structure to write high-quality prompts for Research Mode:

\`\`\`markdown
[CONTEXT / GOAL]
I am a [role]. I am investigating [topic] for [purpose/decision].

[SCOPE]
Focus geographic / time / segment: [constraints]

[SECTIONS]
Cover the following sections (in this order):
1. [Section 1]
2. [Section 2]
3. [Section 3]

[CONSTRAINTS]
Budget: ...
Timeline: ...
Exclude: ...

[OUTPUT FORMAT]
Length: ~X pages (or word count)
Style: [professional report / executive brief / comparison table]
\`\`\``,
      vi: `### Cách viết Prompt Research hiệu quả
Thời gian ước tính: 10 phút

### Mục tiêu học tập
Sau bài học này, bạn sẽ có thể:
- Thiết lập các câu lệnh nghiên cứu cụ thể, mang lại giá trị cao (high-ROI)
- Quy định cấu trúc, các mục hiển thị và ràng buộc để định hướng nghiên cứu cho Claude
- Sử dụng mẫu câu lệnh (prompt template) tiêu chuẩn cho các cuộc điều tra nghiên cứu

---

### Mẹo viết prompt cho Research hiệu quả
Vì một lượt chạy Research có thể mất từ 5 đến 45 phút, đầu tư 3-5 phút viết một prompt rõ ràng sẽ giúp bạn tránh lãng phí thời gian nhận về kết quả không cụ thể:

1. **Nêu rõ mục tiêu cụ thể**: Thay vì viết *"Nghiên cứu thị trường xe điện"*, hãy viết *"Phân tích thị trường pin xe điện — xác định các thương hiệu lớn, xu hướng công nghệ nổi bật và những thách thức trong chuỗi cung ứng ảnh hưởng đến quyết định đầu tư."*
2. **Quy định cấu trúc báo cáo**: Chỉ rõ các mục cần xuất hiện để Claude tập trung điền dữ liệu. Ví dụ: *"So sánh các địa điểm tổ chức offsite theo các mục: vị trí và giao thông, phòng họp và tiện ích đi kèm, dịch vụ ăn uống và chi phí."*
3. **Đưa ra các ràng buộc rõ ràng**: Ngân sách, thời gian, vị trí địa lý hoặc đối tượng mục tiêu sẽ giúp Claude thu hẹp phạm vi tìm kiếm hiệu quả thay vì liệt kê tràn lan.
4. **Nhờ Claude tối ưu prompt trước**: Nếu bạn chưa rõ nên cấu trúc thế nào, hãy chat bình thường với Claude trước khi bật chế độ Research:
   - *Hỏi: "Tôi muốn nghiên cứu về [chủ đề]. Hãy gợi ý giúp tôi viết một prompt Research tốt nhất — tôi nên yêu cầu các mục nào và bổ sung ràng buộc gì?"*

---

### Mẫu Prompt Research tiêu chuẩn
Bạn có thể sao chép và điền vào mẫu sau để viết câu lệnh nghiên cứu chất lượng cao:

\`\`\`markdown
[BỐI CẢNH / MỤC TIÊU]
Tôi là [vai trò]. Đang điều tra nghiên cứu về [chủ đề] nhằm mục đích [đưa ra quyết định/lập kế hoạch].

[PHẠM VI]
Tập trung vào khu vực địa lý / mốc thời gian / phân khúc: [các ràng buộc]

[ĐỀ MỤC BÁO CÁO]
Hãy trình bày báo cáo theo các mục sau (theo thứ tự):
1. [Mục 1]
2. [Mục 2]
3. [Mục 3]

[RÀNG BUỘC CỤ THỂ]
Ngân sách: ...
Tiến độ: ...
Loại trừ: ...

[ĐỊNH DẠNG ĐẦU RA]
Độ dài: khoảng ~X trang (hoặc số lượng từ)
Phong cách: [báo cáo chuyên nghiệp / tóm tắt điều hành / bảng so sánh]
\`\`\``
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-emerald-600/10 bg-emerald-500/5 px-4 py-1.5 text-xs font-bold text-emerald-700 uppercase tracking-widest">Lesson 10.3</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Writing Effective Prompts</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Structure high-ROI research instructions with clear contexts, scopes, sections, and constraints.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Research Prompt Strategies</h3>
     <div class="grid grid-cols-3 gap-3 text-xs">
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">🎯 Be Specific</div>
         <p class="text-[10px] text-slate-500 mt-1">State your goal: e.g. "Analyze EV battery market players and challenges" instead of "Tell me about EV market."</p>
       </div>
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">📑 Specify Sections</div>
         <p class="text-[10px] text-slate-500 mt-1">Request specific sections for the output structure (e.g. amenities, pricing, reviews) to ensure coverage.</p>
       </div>
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">🛑 Add Constraints</div>
         <p class="text-[10px] text-slate-500 mt-1">Provide budgets, locations, time limits, and target groups to help focus the agentic search.</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Prompt Template Structure</h3>
     <div class="p-3 bg-slate-800 text-slate-100 font-mono text-[10px] rounded-lg space-y-1">
       <div>[CONTEXT / GOAL] I am a [role] investigating [topic] for [purpose].</div>
       <div>[SCOPE] Focus segment: [time / region constraints]</div>
       <div>[SECTIONS] Cover: 1. Overview, 2. Key Players, 3. Risks</div>
       <div>[CONSTRAINTS] Budget: [limits] | Exclude: [exclusions]</div>
       <div>[OUTPUT FORMAT] Length: ~3 pages | Style: Professional report</div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-emerald-600/10 bg-emerald-500/5 px-4 py-1.5 text-xs font-bold text-emerald-700 uppercase tracking-widest">Bài học 10.3</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Cách viết Prompt Research</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Thiết kế cấu trúc câu lệnh nghiên cứu mang lại hiệu quả cao bằng bối cảnh, phạm vi, đề mục và ràng buộc rõ ràng.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Chiến Lược Soạn Câu Lệnh</h3>
     <div class="grid grid-cols-3 gap-3 text-xs">
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">🎯 Mục tiêu cụ thể</div>
         <p class="text-[10px] text-slate-500 mt-1">Nêu rõ mục tiêu: ví dụ "Phân tích chuỗi cung ứng pin xe điện" thay vì "Nói về thị trường xe điện."</p>
       </div>
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">📑 Đề mục báo cáo</div>
         <p class="text-[10px] text-slate-500 mt-1">Yêu cầu các đề mục cụ thể cho đầu ra (ví dụ: vị trí, chi phí, amenities) để Claude đảm bảo đưa vào.</p>
       </div>
       <div class="p-3 bg-slate-50 border border-slate-100 rounded-xl">
         <div class="font-bold text-slate-800">🛑 Ràng buộc rõ ràng</div>
         <p class="text-[10px] text-slate-500 mt-1">Bổ sung ngân sách, địa lý, giới hạn thời gian để thu hẹp phạm vi tìm kiếm của tác tử.</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Cấu trúc mẫu Prompt tiêu chuẩn</h3>
     <div class="p-3 bg-slate-800 text-slate-100 font-mono text-[10px] rounded-lg space-y-1">
       <div>[BỐI CẢNH / MỤC TIÊU] Tôi là [vai trò] đang điều tra [chủ đề] nhằm mục đích [đưa ra quyết định].</div>
       <div>[PHẠM VI] Phân khúc tập trung: [các ràng buộc về thời gian / địa lý]</div>
       <div>[ĐỀ MỤC BÁO CÁO] Trình bày: 1. Tổng quan, 2. Các đơn vị lớn, 3. Rủi ro</div>
       <div>[RÀNG BUỘC CỤ THỂ] Ngân sách: [giới hạn] | Loại trừ: [loại trừ]</div>
       <div>[ĐỊNH DẠNG ĐẦU RA] Độ dài: ~3 trang | Phong cách: Báo cáo chuyên nghiệp</div>
     </div>
   </div>`
      ]
    }
  },
  {
    id: "claude-research-integrations",
    title: {
      en: "10.4. Research with Integrations & Cases",
      vi: "10.4. Kết hợp Integrations & Thực tế"
    },
    content: {
      en: `### Research with Integrations & Cases
Estimated time: 15 minutes

### Learning objectives
By the end of this lesson, you will be able to:
- Combine Research mode with connected integrations (Google Workspace, Slack)
- Recognize industry use cases for research (Analysts, Marketing, Legal, etc.)
- Avoid common anti-patterns of Research Mode

---

### Working with connected integrations
When you have Google Workspace or other integrations connected, Research becomes even more powerful. Claude can pull context from your emails, calendar, and documents alongside web research.

#### Example prompts combining Research + Integrations:
- **Project status + benchmarking**: "Summarize what's been discussed about Project X across my emails and Slack, then research industry best practices for similar initiatives."
- **Meeting prep with research**: "Review my calendar commitments for next week and research each company I'm meeting with."
- **Competitive positioning analysis**: "Find all internal documents about our pricing strategy and compare to how competitors are positioning themselves."

> [!TIP]
> You can also turn off web search to do internal-only research across your connected tools—great for questions like "What did our team discuss about the Q3 launch across Slack and Docs?"

---

### Industry Use Cases
- 💼 **Investment Analyst**: Equity analysis of target companies, SEC filings, earnings calls, and industry news.
- 📣 **Marketing Strategist**: Competitive positioning analysis, G2/reviews comparison table.
- 💰 **Due Diligence**: Diligence on private target companies, Crunchbase, press releases, LinkedIn analysis.
- ⚖️ **Legal Research**: Country or state-level regulatory compliance analysis, government sites, law briefs.
- 🏥 **Medical / Literature Review**: Peer-reviewed journals, drug efficacy, citation styles.

---

### Anti-patterns with Research Mode
- **❌ Use Research for quick facts**: Running a 10-minute Research cycle for a simple query like "Capital of France?" Use Web Search instead.
- **❌ Write vague prompts**: Asking Claude to "Research AI startups" and expecting a tailored report.
- **❌ Forget to structure output**: Failing to specify sections upfront, resulting in unstructured reports.
- **❌ Expect it to replace human judgment**: Treating a Research report as the final decision rather than raw analytical input.
- **❌ Skip citation checks**: Copying key metrics or quotes into a slides deck without verifying the source link.
- **❌ Over-scope a single run**: Asking Claude to "Analyze the entire AI market" in one go. Break it into smaller runs.

---

### Practice Exercises
1. **Practice Research Prompt (10 mins)**: Draft a Research prompt using the template for a topic in your daily work (competitor analysis, offsite plan). Review and iterate.
2. **Run your first Research (20-40 mins)**: Enable Research with the prompt. Let it run in the background. Review coverage and citations.
3. **Refine with follow-up**: Prompt Claude to expand a specific section or drill down into details.`,
      vi: `### Kết hợp Integrations & Các tình huống thực tế
Thời gian ước tính: 15 phút

### Mục tiêu học tập
Sau bài học này, bạn sẽ có thể:
- Kết hợp chế độ Research với các công cụ kết nối như Google Workspace, Slack
- Áp dụng Research cho các kịch bản thực tế theo ngành (Tài chính, Marketing, Pháp lý, v.v.)
- Nhận biết và tránh các lỗi (anti-patterns) thường gặp khi sử dụng Research Mode

---

### Kết hợp Research với các công cụ đã liên kết (Integrations)
Nếu bạn đã kết nối Claude với Google Workspace hoặc Slack, bạn có thể thực hiện các yêu cầu nghiên cứu kết hợp cực kỳ mạnh mẽ. Claude có thể tự động truy xuất dữ liệu từ email, lịch hẹn, và tài liệu cá nhân để đối chiếu với thông tin trên web:
- **Tóm tắt dự án + Đo chuẩn ngành**: *"Hãy tóm tắt các cuộc thảo luận về Dự án X trên Slack và Email cá nhân của tôi, sau đó nghiên cứu thêm các phương pháp hay nhất của ngành đối với các sáng kiến tương tự."*
- **Chuẩn bị cuộc họp đối tác**: *"Xem lại các lịch hẹn họp tuần tới của tôi và nghiên cứu thông tin cơ bản về từng công ty đối tác mà tôi sẽ gặp."*
- **Đối chiếu định vị giá**: *"Tìm tất cả tài liệu nội bộ về chiến lược giá của chúng tôi, so sánh với định vị của các đối thủ cạnh tranh trên web."*

> [!TIP]
> Bạn hoàn toàn có thể tắt tính năng Web Search để Claude chỉ thực hiện nghiên cứu nội bộ trên các tệp và kênh trò chuyện của bạn — rất hữu ích khi tổng hợp các quyết định kỹ thuật của team.

---

### Tình huống thực tế theo ngành
- 💼 **Nhà phân tích đầu tư (Investment Analyst)**: Phân tích báo cáo tài chính 10-K, cuộc họp cổ đông, tin tức ngành để định giá doanh nghiệp.
- 📣 **Chuyên viên chiến lược Marketing**: Phân tích định vị thương hiệu, lập bảng so sánh đối thủ từ đánh giá trên G2, mạng xã hội.
- 💰 **Thẩm định tài chính (Due Diligence)**: Thẩm định doanh nghiệp mục tiêu từ thông cáo báo chí, hồ sơ Crunchbase, LinkedIn.
- ⚖️ **Nghiên cứu pháp lý (Legal Research)**: Nghiên cứu quy định lưu trữ dữ liệu tại các quốc gia từ các trang web của chính phủ.
- 🏥 **Nghiên cứu y tế / học thuật**: Tổng hợp tài liệu y văn từ các tạp chí bình duyệt (peer-reviewed journals).

---

### Các lỗi phổ biến cần tránh (Anti-patterns)
- **❌ Dùng Research để tìm sự thật nhanh**: Kích hoạt vòng quay Research dài 10 phút chỉ để tra cứu *"Thủ đô của nước Pháp là gì?"* Hãy dùng Web Search thông thường.
- **❌ Prompt chung chung, thiếu thông tin**: Viết *"Hãy nghiên cứu về startup AI"* rồi mong đợi một báo cáo chi tiết theo đúng ý của bạn.
- **❌ Không phân mục đầu ra**: Quên yêu cầu đề mục rõ ràng, khiến báo cáo trả về lộn xộn, mất thời gian sắp xếp lại.
- **❌ Kỳ vọng thay thế tư duy con người**: Coi báo cáo Research là quyết định cuối cùng thay vì là nguồn dữ liệu tham khảo để bạn đưa ra nhận định chiến lược.
- **❌ Bỏ qua việc xác thực nguồn dẫn**: Đưa trực tiếp số liệu từ báo cáo vào slide thuyết trình mà không nhấp vào đường link trích dẫn để kiểm tra lại nguồn gốc.

---

### Bài tập thực hành & Câu hỏi suy ngẫm
1. **Thiết kế Prompt (10 phút)**: Viết một prompt Research theo mẫu cho công việc thực tế của bạn. Đánh giá và tinh chỉnh prompt trước khi chạy.
2. **Chạy thử Research đầu tiên (20-40 phút)**: Bật tính năng Research và gửi prompt. Trải nghiệm cảm giác để Claude làm việc ngầm trong khi bạn làm việc khác.
3. **Tinh chỉnh kết quả**: Sử dụng câu hỏi follow-up để yêu cầu Claude đào sâu hơn vào một khía cạnh cụ thể mà báo cáo ban đầu chưa làm rõ.`
    },
    slides: {
      en: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-indigo-600/10 bg-indigo-500/5 px-4 py-1.5 text-xs font-bold text-indigo-700 uppercase tracking-widest">Lesson 10.4</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Research with Integrations & Cases</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Synthesize external web data with internal workspace applications like Drive, calendars, and Slack.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Research + Integrations</h3>
     <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700">
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">🌐 Web + Internal Search</h4>
         <p class="text-[11px] text-slate-600 mt-1">Cross-references external industry news with internal project specs from Google Drive and Slack messages.</p>
       </div>
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">🔒 Internal-Only Research</h4>
         <p class="text-[11px] text-slate-600 mt-1">Turn off web search to research exclusively on connected tools (e.g. "Compile authentication decisions made in Slack over 6 months").</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Anti-patterns to Avoid</h3>
     <div class="grid grid-cols-3 gap-3 text-center text-xs">
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <span class="text-red-700 font-bold">Overkill Facts</span>
         <p class="text-[9px] text-slate-600 mt-1">Enabling Research for quick lookups like "Capital of France". Use Web Search.</p>
       </div>
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <span class="text-red-700 font-bold">Unstructured Prompt</span>
         <p class="text-[9px] text-slate-600 mt-1">Asking Claude to "research AI startups" without specifying scope or format.</p>
       </div>
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <span class="text-red-700 font-bold">Skip Citations</span>
         <p class="text-[9px] text-slate-600 mt-1">Putting metrics directly into a board deck without clicking links to verify.</p>
       </div>
     </div>
   </div>`
      ],
      vi: [
        `<div class="text-center space-y-4 font-sans">
     <div class="inline-flex items-center gap-2 rounded-full border border-indigo-600/10 bg-indigo-500/5 px-4 py-1.5 text-xs font-bold text-indigo-700 uppercase tracking-widest">Bài học 10.4</div>
     <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Kết hợp Integrations & Thực tế</h2>
     <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Tổng hợp thông tin web bên ngoài với dữ liệu Workspace nội bộ từ Drive, lịch hẹn và các kênh Slack.</p>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Research kết hợp Integrations</h3>
     <div class="grid grid-cols-2 gap-4 text-xs font-light text-slate-700">
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">🌐 Kết hợp Web + Nội bộ</h4>
         <p class="text-[11px] text-slate-600 mt-1">Đối chiếu tin tức thị trường bên ngoài với tài liệu dự án trong Google Drive và các thảo luận nhóm trên Slack.</p>
       </div>
       <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
         <h4 class="font-bold text-slate-800">🔒 Nghiên cứu thuần nội bộ</h4>
         <p class="text-[11px] text-slate-600 mt-1">Tắt tính năng tìm kiếm web để Claude chỉ nghiên cứu trên dữ liệu các ứng dụng kết nối (ví dụ: tổng hợp các quyết định kỹ thuật từ Slack).</p>
       </div>
     </div>
   </div>`,
        `<div class="space-y-4 font-sans">
     <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Các lỗi phổ biến cần tránh</h3>
     <div class="grid grid-cols-3 gap-3 text-center text-xs">
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <span class="text-red-700 font-bold">Lạm dụng tính năng</span>
         <p class="text-[9px] text-slate-600 mt-1">Bật Research chỉ để hỏi sự thật đơn giản như "Thủ đô của Pháp". Nên dùng Web Search.</p>
       </div>
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <span class="text-red-700 font-bold">Prompt chung chung</span>
         <p class="text-[9px] text-slate-600 mt-1">Yêu cầu Claude "nghiên cứu startup AI" mà không quy định rõ cấu trúc hay phân khúc.</p>
       </div>
       <div class="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
         <span class="text-red-700 font-bold">Bỏ qua trích dẫn</span>
         <p class="text-[9px] text-slate-600 mt-1">Đưa thẳng số liệu báo cáo vào slide trình chiếu mà không nhấp vào link nguồn để kiểm chứng.</p>
       </div>
     </div>
   </div>`
      ]
    }
  }
];
