export const claude106Lessons = [
  {
    id: "claude-usecases-dev",
    title: {
      en: "11.1. Claude for Lead Architects",
      vi: "11.1. Claude cho Kiến trúc sư chủ trì"
    },
    content: {
      en: `### Claude for Lead Architects

Claude accelerates architectural design workflows — from concept development and material research to client communication and code compliance checking.

#### 1. Design Concept & Brief Development
* **Space Program Validation:** Upload the client design brief and validate the proposed program areas (GFA per function, circulation ratios, area efficiency) against project type benchmarks.
  * **Project:** "Architectural Standards" with functional area guidelines and local code references.
  * **Skill:** \`program-validator\` - checks area ratios against typology benchmarks.
* **Concept Narrative Writing:** Describe your design concept in point form, and Claude drafts a polished architectural narrative for client presentations or design submissions.
  * **Skill:** \`design-narrative\` - converts bullet-point concepts into compelling prose.

#### 2. Material & Facade Research
* **Facade Material Comparison:** Compare facade systems (ACP, terracotta, glass curtain wall, GFRC) on thermal performance (U-value), cost (USD/m²), maintenance cycle, and Vietnamese supplier availability.
  * **Research Mode:** Fetches current product data sheets and supplier catalogs.
* **Sustainability Compliance Check:** Review your material schedule against LEED v4 or Green Mark criteria. Flag non-compliant items and suggest substitutions.
  * **Project:** "Sustainability Standards" containing LEED criteria and Green Mark checklists.

#### 3. Client Communication & Documentation
* **Design Review Letter Drafting:** Upload meeting minutes and Claude drafts a formal design review letter to the client summarizing decisions, open items, and next steps.
  * **Skill:** \`design-review-letter\` - formats output as a structured, professional letter.
* **RFI (Request for Information) Writing:** Given a drawing conflict or ambiguous specification, draft a clear, concise RFI to the contractor with reference to drawing numbers and specification clauses.
  * **Connector:** Links to project folder on Google Drive.

#### 4. Code & Regulation Research
* **Fire Egress Compliance Review:** Upload floor plans and Claude checks occupancy load, travel distances, and exit widths against QCVN 06:2022/BXD (Vietnam Fire Code).
  * **Skill:** \`code-compliance-checker\` - highlights non-conforming elements with clause references.
* **Zoning & Planning Regulation Summary:** Summarize local planning regulations (land use ratios, setbacks, height limits) for a specific site from uploaded PDFs.`,
      vi: `### Claude cho Kiến trúc sư chủ trì

Claude tăng tốc quy trình thiết kế kiến trúc — từ phát triển ý tưởng, nghiên cứu vật liệu đến giao tiếp với chủ đầu tư và kiểm tra tuân thủ quy chuẩn xây dựng.

#### 1. Phát triển Ý tưởng & Nhiệm vụ Thiết kế
* **Rà soát chương trình diện tích (Space program validation):** Tải lên nhiệm vụ thiết kế và rà soát các phân khu diện tích (GFA theo chức năng, tỷ lệ lưu thông, hiệu quả diện tích) theo tiêu chuẩn loại hình công trình.
  * **Project:** "Tiêu chuẩn Kiến trúc" chứa hướng dẫn diện tích chức năng và tài liệu tham chiếu quy chuẩn.
  * **Skill:** \`program-validator\` - kiểm tra tỷ lệ diện tích theo tiêu chí loại hình.
* **Viết thuyết minh ý tưởng (Concept narrative):** Mô tả ý tưởng thiết kế dạng gạch đầu dòng, Claude soạn thảo thuyết minh kiến trúc bóng bẩy cho bài thuyết trình hoặc hồ sơ nộp xét duyệt.
  * **Skill:** \`design-narrative\` - chuyển đổi ý tưởng vắn tắt thành văn bản thuyết minh chuyên nghiệp.

#### 2. Nghiên cứu Vật liệu & Mặt dựng
* **So sánh hệ mặt dựng (Facade material comparison):** So sánh các hệ mặt dựng (ACP, gạch thẻ, kính curtain wall, GFRC) về hiệu năng nhiệt (U-value), chi phí (USD/m²), chu kỳ bảo trì và khả năng cung cấp trong nước.
  * **Research Mode:** Tìm kiếm thông số kỹ thuật và bảng giá vật liệu hiện hành.
* **Kiểm tra tuân thủ công trình xanh (Sustainability compliance):** Đối chiếu bảng thống kê vật liệu với tiêu chí LEED v4 hoặc Green Mark. Gắn cờ các mục không đáp ứng và đề xuất thay thế.
  * **Project:** "Tiêu chuẩn Bền vững" chứa checklist LEED và Green Mark.

#### 3. Giao tiếp Chủ đầu tư & Hồ sơ Thiết kế
* **Soạn thảo thư rà soát thiết kế (Design review letter):** Tải lên biên bản họp và Claude soạn thư rà soát thiết kế chính thức gửi chủ đầu tư, tóm tắt các quyết định, vấn đề mở và bước tiếp theo.
  * **Skill:** \`design-review-letter\` - định dạng đầu ra dạng thư chuyên nghiệp.
* **Soạn thảo RFI (Phiếu yêu cầu thông tin):** Từ mâu thuẫn bản vẽ hoặc đặc tả không rõ ràng, soạn RFI ngắn gọn, chính xác gửi nhà thầu, có tham chiếu số bản vẽ và điều khoản hồ sơ.
  * **Connector:** Kết nối thư mục dự án trên Google Drive.

#### 4. Tra cứu Quy chuẩn & Pháp lý
* **Kiểm tra tuân thủ thoát nạn PCCC (Fire egress compliance):** Tải lên mặt bằng và Claude kiểm tra tải trọng người dùng, khoảng cách di tản và chiều rộng cửa thoát nạn theo QCVN 06:2022/BXD.
  * **Skill:** \`code-compliance-checker\` - gắn cờ các cấu kiện không đạt với dẫn chiếu điều khoản.
* **Tóm tắt quy định quy hoạch (Zoning regulations):** Tóm tắt các quy định quy hoạch địa phương (chỉ tiêu sử dụng đất, khoảng lùi, giới hạn chiều cao) cho địa điểm cụ thể từ file PDF tải lên.`
    },
    slides: {
      en: [
      `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-indigo-600/10 bg-indigo-500/5 px-4 py-1.5 text-xs font-bold text-indigo-700 uppercase tracking-widest">Lesson 11.1</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Claude for Lead Architects</h2>
  <p class="text-slate-600 max-w-md mx-auto font-light text-sm md:text-base">Accelerate design concepts, material research, code compliance, and client communication.</p>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Design & Research Workflows</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
      <h4 class="font-bold text-blue-900 mb-1">Space Program Validation</h4>
      <p class="text-[11px] text-slate-650 leading-relaxed">Upload design brief. Claude checks area ratios per function against typology benchmarks and flags deviations.</p>
    </div>
    <div class="p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/10">
      <h4 class="font-bold text-purple-900 mb-1">Facade Material Research</h4>
      <p class="text-[11px] text-slate-650 leading-relaxed">Compare ACP vs. terracotta vs. curtain wall on U-value, cost/m², and local supplier availability.</p>
    </div>
  </div>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Documentation & Code Compliance</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
      <h4 class="font-bold text-emerald-900 mb-1">Design Review Letters & RFIs</h4>
      <p class="text-[11px] text-slate-650 leading-relaxed">Draft polished design review letters from meeting notes. Write precise RFIs citing drawing numbers and specification clauses.</p>
    </div>
    <div class="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
      <h4 class="font-bold text-amber-900 mb-1">Fire Egress Code Check</h4>
      <p class="text-[11px] text-slate-650 leading-relaxed">Upload floor plan. Claude checks occupancy loads and travel distances against QCVN 06:2022/BXD.</p>
    </div>
  </div>
</div>`
],
      vi: [
      `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-indigo-600/10 bg-indigo-500/5 px-4 py-1.5 text-xs font-bold text-indigo-700 uppercase tracking-widest">Bài học 11.1</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Claude cho Kiến trúc sư chủ trì</h2>
  <p class="text-slate-500 max-w-md mx-auto font-light text-sm md:text-base">Tăng tốc phát triển ý tưởng, nghiên cứu vật liệu, kiểm tra quy chuẩn và giao tiếp chủ đầu tư.</p>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Thiết kế & Nghiên cứu Vật liệu</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
      <h4 class="font-bold text-blue-900 mb-1">Rà soát Chương trình Diện tích</h4>
      <p class="text-[11px] text-slate-600 leading-relaxed">Tải lên nhiệm vụ thiết kế. Claude kiểm tra tỷ lệ diện tích chức năng và gắn cờ sai lệch so với tiêu chuẩn.</p>
    </div>
    <div class="p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/10">
      <h4 class="font-bold text-purple-900 mb-1">Nghiên cứu Hệ Mặt dựng</h4>
      <p class="text-[11px] text-slate-600 leading-relaxed">So sánh ACP, gạch thẻ, kính curtain wall về U-value, đơn giá/m² và khả năng cung cấp trong nước.</p>
    </div>
  </div>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Hồ sơ & Kiểm tra Quy chuẩn</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
      <h4 class="font-bold text-emerald-900 mb-1">Thư Rà soát & RFI</h4>
      <p class="text-[11px] text-slate-600 leading-relaxed">Soạn thảo thư rà soát thiết kế từ biên bản họp. Viết RFI chính xác, dẫn chiếu số bản vẽ và điều khoản hồ sơ.</p>
    </div>
    <div class="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
      <h4 class="font-bold text-amber-900 mb-1">Kiểm tra PCCC QCVN 06</h4>
      <p class="text-[11px] text-slate-600 leading-relaxed">Tải lên mặt bằng. Claude kiểm tra tải trọng người dùng và khoảng cách di tản theo QCVN 06:2022/BXD.</p>
    </div>
  </div>
</div>`
]
    }
  },
  {
    id: "claude-usecases-biz",
    title: {
      en: "11.2. Claude for Senior Structural Engineers",
      vi: "11.2. Claude cho Kỹ sư kết cấu chính"
    },
    content: {
      en: `### Claude for Senior Structural Engineers

Claude assists with structural calculation reviews, code compliance, report writing, and knowledge management — reducing hours of repetitive documentation.

#### 1. Structural Calculation Review
* **Wind Load Calculation Audit:** Upload your wind load spreadsheet and Claude reviews each step against TCVN 2737:2023, flagging non-conforming aerodynamic coefficients and height correction factors.
  * **Project:** "TCVN Standards Library" with TCVN 2737, TCVN 5574, TCVN 9386 loaded.
  * **Skill:** \`wind-load-checker\` - validates calculation steps against standard clauses.
* **Rebar Schedule Verification:** Upload reinforcement drawings (PDF) and rebar schedules (Excel). Claude cross-checks bar diameters, spacing, cover depth, and lap lengths against TCVN 5574:2018.
  * **Interface:** Claude for Excel or Claude Desktop with file attachment.

#### 2. Structural Report Writing
* **Calculation Report Drafting:** Paste your calculation data (or upload the spreadsheet), and Claude drafts a structured thuyết minh tính toán kết cấu with introduction, loading assumptions, calculation steps, and results.
  * **Skill:** \`structural-report-writer\` - formats output in Vietnamese engineering report style.
* **Structural Peer Review Notes:** Upload another engineer's calculation report and Claude drafts technical review comments — highlighting potential errors, missing load combinations, and clauses to verify.

#### 3. Standard & Code Research
* **TCVN vs. Eurocode Comparison:** Research and summarize the key differences between TCVN 2737 (wind) or TCVN 9386 (seismic) and their Eurocode equivalents (EN 1991, EN 1998) for a specific project parameter.
  * **Research Mode:** Pulls and summarizes content from uploaded code PDFs.
* **Material Property Lookup:** Find allowable stress, elastic modulus, and partial safety factors for UHPC (Ultra High Performance Concrete) or high-strength steel for a specific design scenario.

#### 4. Construction Drawing Support
* **Structural Drawing Checklist:** Create a drawing QC checklist for a specific structural element type (e.g., transfer plate, deep beam, staircase). Claude generates items based on common error patterns and code requirements.
  * **Artifact:** Interactive HTML checklist for download or in-browser use.
* **Column Schedule Generator:** Given cross-section dimensions, rebar configuration, and story heights, Claude drafts a formatted column schedule in markdown or CSV format.`,
      vi: `### Claude cho Kỹ sư kết cấu chính

Claude hỗ trợ rà soát tính toán, kiểm tra tuân thủ quy chuẩn, soạn thảo báo cáo và quản lý tri thức kỹ thuật — giảm thiểu đáng kể thời gian ghi chép lặp đi lặp lại.

#### 1. Rà soát Tính toán Kết cấu
* **Kiểm tra tính toán tải trọng gió (Wind load audit):** Tải lên bảng tính tải trọng gió và Claude rà soát từng bước theo TCVN 2737:2023, gắn cờ các hệ số khí động và hệ số hiệu chỉnh theo chiều cao không đạt.
  * **Project:** "Thư viện Tiêu chuẩn TCVN" chứa TCVN 2737, TCVN 5574, TCVN 9386.
  * **Skill:** \`wind-load-checker\` - xác thực từng bước tính toán theo điều khoản tiêu chuẩn.
* **Kiểm tra bảng thống kê thép (Rebar schedule verification):** Tải lên bản vẽ cốt thép (PDF) và bảng thống kê (Excel). Claude đối chiếu đường kính, khoảng cách, chiều dày lớp bê tông bảo vệ và chiều dài nối chồng theo TCVN 5574:2018.
  * **Giao diện:** Claude for Excel hoặc Claude Desktop với file đính kèm.

#### 2. Soạn thảo Báo cáo Kỹ thuật
* **Soạn thuyết minh tính toán kết cấu:** Dán dữ liệu tính toán (hoặc tải lên bảng tính), Claude soạn thảo thuyết minh tính toán kết cấu có cấu trúc đầy đủ: giới thiệu, giả thiết tải trọng, các bước tính toán và kết quả.
  * **Skill:** \`structural-report-writer\` - định dạng đầu ra theo phong cách báo cáo kỹ thuật tiếng Việt.
* **Soạn ý kiến rà soát đồng nghiệp (Peer review notes):** Tải lên báo cáo tính toán của kỹ sư khác và Claude soạn thảo nhận xét kỹ thuật — chỉ ra các lỗi tiềm ẩn, tổ hợp tải trọng thiếu sót và các điều khoản cần kiểm chứng.

#### 3. Tra cứu Tiêu chuẩn & Quy chuẩn
* **So sánh TCVN và Eurocode (TCVN vs. Eurocode comparison):** Nghiên cứu và tóm tắt các điểm khác biệt chính giữa TCVN 2737 (gió) hoặc TCVN 9386 (động đất) với các tiêu chuẩn Eurocode tương ứng (EN 1991, EN 1998) cho một thông số thiết kế cụ thể.
  * **Research Mode:** Trích xuất và tóm tắt nội dung từ file PDF tiêu chuẩn đã tải lên.
* **Tra cứu thông số vật liệu (Material property lookup):** Tìm ứng suất cho phép, mô đun đàn hồi và hệ số an toàn riêng phần cho UHPC (bê tông cường độ cao) hoặc thép cường độ cao cho tình huống thiết kế cụ thể.

#### 4. Hỗ trợ Bản vẽ Thi công
* **Checklist kiểm tra chất lượng bản vẽ kết cấu:** Tạo danh sách kiểm tra QC cho một loại cấu kiện cụ thể (ví dụ: sàn chuyển tầng, dầm sâu, cầu thang). Claude tạo ra các mục dựa trên các lỗi phổ biến và yêu cầu quy chuẩn.
  * **Artifact:** Danh sách checklist HTML tương tác để tải về hoặc dùng trực tiếp trên trình duyệt.
* **Bảng thống kê cột:** Từ kích thước tiết diện, cấu hình cốt thép và chiều cao tầng, Claude soạn thảo bảng thống kê cột định dạng markdown hoặc CSV.`
    },
    slides: {
      en: [
      `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-indigo-600/10 bg-indigo-500/5 px-4 py-1.5 text-xs font-bold text-indigo-700 uppercase tracking-widest">Lesson 11.2</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Claude for Senior Structural Engineers</h2>
  <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Review calculations, write reports, check code compliance, and manage structural knowledge bases.</p>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Calculation Review & Report Writing</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
      <h4 class="font-bold text-emerald-900 mb-1">Wind Load Audit (TCVN 2737)</h4>
      <ul class="list-disc pl-4 space-y-1 text-slate-600 text-[11px] md:text-xs">
        <li>Upload calculation spreadsheet</li>
        <li>Claude checks aerodynamic coefficients</li>
        <li>Output: clause-referenced checklist</li>
      </ul>
    </div>
    <div class="p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
      <h4 class="font-bold text-indigo-900 mb-1">Structural Report Drafting</h4>
      <ul class="list-disc pl-4 space-y-1 text-slate-600 text-[11px] md:text-xs">
        <li>Paste calculation data or upload Excel</li>
        <li>Claude drafts full thuyết minh tính toán</li>
        <li>Formatted for Vietnamese engineering standards</li>
      </ul>
    </div>
  </div>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Code Research & Drawing Support</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/10">
      <h4 class="font-bold text-purple-900 mb-1">TCVN vs. Eurocode Comparison</h4>
      <p class="text-[11px] text-slate-650 leading-relaxed">Research and summarize key differences between TCVN 9386 and EN 1998 seismic provisions for a specific design parameter.</p>
    </div>
    <div class="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
      <h4 class="font-bold text-blue-900 mb-1">Drawing QC Checklists</h4>
      <p class="text-[11px] text-slate-650 leading-relaxed">Generate a custom structural drawing checklist for transfer plates, deep beams, or staircase details — exportable as interactive HTML.</p>
    </div>
  </div>
</div>`
],
      vi: [
      `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-indigo-600/10 bg-indigo-500/5 px-4 py-1.5 text-xs font-bold text-indigo-700 uppercase tracking-widest">Bài học 11.2</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Claude cho Kỹ sư kết cấu chính</h2>
  <p class="text-slate-500 max-w-md mx-auto font-light text-sm md:text-base">Rà soát tính toán, soạn báo cáo, kiểm tra quy chuẩn và quản lý tri thức kỹ thuật kết cấu.</p>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Rà soát Tính toán & Soạn Báo cáo</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
      <h4 class="font-bold text-emerald-900 mb-1">Kiểm tra Tải trọng Gió (TCVN 2737)</h4>
      <ul class="list-disc pl-4 space-y-1 text-slate-600 text-[11px] md:text-xs">
        <li>Tải lên bảng tính tải trọng gió</li>
        <li>Claude kiểm tra hệ số khí động học</li>
        <li>Xuất: bảng checklist dẫn chiếu điều khoản</li>
      </ul>
    </div>
    <div class="p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
      <h4 class="font-bold text-indigo-900 mb-1">Soạn Thuyết minh Tính toán</h4>
      <ul class="list-disc pl-4 space-y-1 text-slate-600 text-[11px] md:text-xs">
        <li>Dán dữ liệu tính toán hoặc tải lên Excel</li>
        <li>Claude soạn đầy đủ thuyết minh kết cấu</li>
        <li>Định dạng theo phong cách báo cáo kỹ thuật VN</li>
      </ul>
    </div>
  </div>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Tra cứu Tiêu chuẩn & Hỗ trợ Bản vẽ</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/10">
      <h4 class="font-bold text-purple-900 mb-1">So sánh TCVN & Eurocode</h4>
      <p class="text-[11px] text-slate-600 leading-relaxed">Tóm tắt điểm khác biệt chính giữa TCVN 9386 và EN 1998 về yêu cầu kháng chấn cho thông số thiết kế cụ thể.</p>
    </div>
    <div class="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
      <h4 class="font-bold text-blue-900 mb-1">Checklist Kiểm tra Bản vẽ</h4>
      <p class="text-[11px] text-slate-600 leading-relaxed">Tạo checklist kiểm tra bản vẽ kết cấu tùy chỉnh cho sàn chuyển tầng, dầm sâu hoặc chi tiết cầu thang — xuất dạng HTML tương tác.</p>
    </div>
  </div>
</div>`
]
    }
  },
  {
    id: "claude-usecases-pm",
    title: {
      en: "11.3. Claude for BIM Coordinators & Design Managers",
      vi: "11.3. Claude cho BIM Coordinator & Quản lý Thiết kế"
    },
    content: {
      en: `### Claude for BIM Coordinators & Design Managers

Streamline clash resolution, coordination reporting, design progress tracking, and meeting management using structured AI workflows.

#### 1. BIM Clash Detection & Resolution
* **Clash Report Analysis:** Upload the Navisworks XML clash detection export. Claude groups clashes by discipline pair, floor level, and coordinate cluster — identifying the top 3 recurring hot zones.
  * **Skill:** \`clash-analyzer\` - parses XML and produces a grouped summary table and action list.
* **Coordination Action Email Drafting:** Based on the clash report analysis, Claude drafts formal coordination emails to responsible discipline leads, specifying deadline and resolution approach.
  * **Project:** "Coordination Standards" with BIM workflow protocols and team contact list.

#### 2. Design Progress Tracking
* **Drawing Issue Log Management:** Upload your drawing transmittal logs (Excel). Claude checks for incomplete issue status, missing discipline stamps, and overdue drawing submissions.
  * **Connector:** Links to project shared drive or Google Sheets.
  * **Skill:** \`drawing-log-tracker\` - highlights overdue and incomplete items.
* **Weekly Design Coordination Report:** Combine inputs from Slack coordination threads, meeting notes, and email summaries into a structured weekly design coordination report per discipline.
  * **Scheduled Task:** Auto-generates every Friday at 4 PM from connected data sources.

#### 3. Meeting Management & Documentation
* **Meeting Minutes to Action Items:** Upload audio transcript or raw meeting notes. Claude extracts decisions made, action items assigned by discipline (Architecture/Structure/MEP), and upcoming submission deadlines.
  * **Skill:** \`meeting-minutes-extractor\` - formats output as a table: Owner | Action | Deadline.
* **Design Gate Review Preparation:** Compile design gate review packages — summarizing design status, outstanding RFIs, open coordination issues, and approved changes — for client or authority submission.

#### 4. Use Case Prioritization
* **ROI Scoring Framework:** Rate potential AI workflow candidates on Frequency × 3 + Time Saved × 2 + Setup Ease + Consistency × 2 to identify the highest-ROI automation target for your team.

---

### How to Select and Prioritize Your First Use Case

Do not attempt to implement all these use cases at once. Pick one high-ROI task, master it, and then scale.

#### The Scoring Framework
Rate your candidate use cases on a scale of 1-5 across four criteria:
1. **Frequency (How often it occurs per week):** Weight &times; 3
2. **Time Saved per Instance:** Weight &times; 2
3. **Setup Effort (1 = High Effort, 5 = Low/Quick Setup):** Weight &times; 1
4. **Variability/Consistency (1 = Highly variable, 5 = Highly consistent):** Weight &times; 2

**Formula:** \`Score = (Frequency * 3) + (Time Saved * 2) + Setup + (Variability * 2)\`

Start with the highest-scoring candidate to maximize cumulative time savings early on.

#### Implementation Anti-Patterns
* **❌ Implementing Everything at Once:** Masters of none. Focus on 1 use case and 1-2 features (e.g., Projects + Skills) first.
* **❌ Generic Use Cases (e.g., "Write emails"):** Without clear targets, metrics, and templates, you cannot measure success.
* **❌ Starting with the Most Complex Task:** Complex workflows fail early and discourage users. Start with medium complexity and high frequency.
* **❌ Siloing Your Tools:** If you build a useful Project or Skill, share it with your team using Team/Enterprise workspaces.`,
      vi: `### Claude cho BIM Coordinator & Quản lý Thiết kế

Tối ưu hóa quy trình xử lý va chạm mô hình, lập báo cáo điều phối, theo dõi tiến độ thiết kế và quản lý họp với các quy trình AI có cấu trúc.

#### 1. Phát hiện & Xử lý Va chạm BIM
* **Phân tích báo cáo va chạm (Clash report analysis):** Tải lên file XML báo cáo va chạm từ Navisworks. Claude nhóm các va chạm theo cặp bộ môn, tầng và cụm tọa độ — xác định 3 vùng va chạm lặp lại nhiều nhất.
  * **Skill:** \`clash-analyzer\` - phân tích XML và tạo bảng tóm tắt nhóm và danh sách hành động.
* **Soạn email điều phối (Coordination email drafting):** Dựa trên phân tích báo cáo va chạm, Claude soạn thảo email điều phối chính thức gửi trưởng nhóm từng bộ môn, nêu thời hạn và hướng xử lý.
  * **Project:** "Tiêu chuẩn Điều phối" chứa quy trình BIM và danh sách liên hệ nhóm.

#### 2. Theo dõi Tiến độ Thiết kế
* **Quản lý nhật ký phát hành bản vẽ (Drawing issue log):** Tải lên nhật ký phát hành bản vẽ (Excel). Claude kiểm tra các trạng thái chưa hoàn thành, thiếu đóng dấu bộ môn và bản vẽ quá hạn.
  * **Connector:** Kết nối thư mục chia sẻ dự án hoặc Google Sheets.
  * **Skill:** \`drawing-log-tracker\` - gắn cờ các mục quá hạn và chưa hoàn chỉnh.
* **Báo cáo điều phối thiết kế tuần (Weekly coordination report):** Kết hợp thông tin từ các kênh Slack, biên bản họp và email thành báo cáo điều phối thiết kế tuần có cấu trúc theo từng bộ môn.
  * **Scheduled Task:** Tự động tạo báo cáo vào 4 giờ chiều thứ Sáu hàng tuần từ các nguồn dữ liệu kết nối.

#### 3. Quản lý Họp & Hồ sơ
* **Trích xuất hành động từ biên bản họp (Meeting minutes to action items):** Tải lên bản ghi âm hoặc ghi chú họp thô. Claude trích xuất các quyết định, phân công việc theo bộ môn (Kiến trúc/Kết cấu/Cơ điện) và thời hạn nộp bản vẽ tiếp theo.
  * **Skill:** \`meeting-minutes-extractor\` - định dạng đầu ra dạng bảng: Người phụ trách | Việc cần làm | Thời hạn.
* **Chuẩn bị hồ sơ nghiệm thu thiết kế (Design gate review):** Tổng hợp hồ sơ nghiệm thu — tóm tắt tiến độ thiết kế, RFI chưa giải quyết, vấn đề phối hợp còn mở và các thay đổi đã duyệt — để nộp chủ đầu tư hoặc cơ quan thẩm duyệt.

#### 4. Ưu tiên Triển khai Use Case
* **Khung điểm số ROI:** Chấm điểm các quy trình AI tiềm năng theo công thức: Tần suất × 3 + Tiết kiệm thời gian × 2 + Dễ cài đặt + Tính ổn định × 2 để xác định mục tiêu tự động hóa ROI cao nhất cho nhóm.

---

### Cách Chọn và Đánh giá Ưu tiên Use Case Đầu tiên

Không nên cố gắng triển khai tất cả các use case cùng một lúc. Hãy chọn một tác vụ có ROI cao nhất, làm chủ nó, rồi mở rộng dần.

#### Khung Đánh giá Điểm số (Scoring Framework)
Chấm điểm các use case tiềm năng theo thang điểm từ 1 đến 5 dựa trên 4 tiêu chí:
1. **Tần suất (Số lần lặp lại trong tuần):** Hệ số &times; 3
2. **Tiết kiệm thời gian (Số giờ tiết kiệm được mỗi lần chạy):** Hệ số &times; 2
3. **Mức độ dễ cài đặt (1 = Khó/Tốn thời gian, 5 = Rất dễ/Nhanh chóng):** Hệ số &times; 1
4. **Tính ổn định (1 = Mỗi lần làm một kiểu khác nhau, 5 = Rất nhất quán):** Hệ số &times; 2

**Công thức tính:** \`Tổng điểm = (Tần suất * 3) + (Tiết kiệm * 2) + Cài đặt + (Ổn định * 2)\`

#### Sai lầm thường gặp khi triển khai (Anti-Patterns)
* **❌ Dùng quá nhiều tính năng cùng lúc:** Hãy bắt đầu với 1 use case và 1-2 tính năng (ví dụ: chỉ kết hợp Projects + Skills).
* **❌ Use case quá chung chung:** Thiếu mục tiêu đo lường rõ ràng và không có template mẫu.
* **❌ Bắt đầu bằng việc khó nhất:** Hãy chọn việc có độ khó vừa phải nhưng lặp lại thường xuyên.
* **❌ Giữ riêng cho bản thân:** Chia sẻ Project và Skill hiệu quả với cả nhóm qua workspace Team/Enterprise.`
    },
    slides: {
      en: [
      `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-indigo-600/10 bg-indigo-500/5 px-4 py-1.5 text-xs font-bold text-indigo-700 uppercase tracking-widest">Lesson 11.3</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Claude for BIM & Design Management</h2>
  <p class="text-slate-650 max-w-md mx-auto font-light text-sm md:text-base">Coordinate status reporting, extract actions from meeting notes, manage clash resolution, and rank use cases by ROI.</p>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">BIM Coordination & Drawing Tracking</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
      <h4 class="font-bold text-blue-900 mb-1">Clash Report Analysis</h4>
      <p class="text-[11px] text-slate-650 leading-relaxed">Upload Navisworks XML. Claude groups clashes by discipline pair and floor, then drafts coordination emails to MEP and Structure leads.</p>
    </div>
    <div class="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
      <h4 class="font-bold text-emerald-900 mb-1">Drawing Issue Log Tracking</h4>
      <p class="text-[11px] text-slate-650 leading-relaxed">Upload transmittal Excel. Claude flags overdue drawing submissions and missing discipline stamps with a prioritized action list.</p>
    </div>
  </div>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Scoring Framework for Prioritization</h3>
  <p class="text-slate-600 text-xs font-light">Rate potential use cases from 1-5 to target maximum cumulative time-savings first:</p>
  <div class="grid grid-cols-4 gap-2 text-center text-[11px] font-medium">
    <div class="p-2 bg-slate-500/5 rounded-lg border border-slate-500/10">
      <div class="text-slate-850 font-bold">Frequency</div>
      <div class="text-indigo-700 font-bold mt-1">Weight &times; 3</div>
    </div>
    <div class="p-2 bg-slate-500/5 rounded-lg border border-slate-500/10">
      <div class="text-slate-850 font-bold">Time Saved</div>
      <div class="text-indigo-700 font-bold mt-1">Weight &times; 2</div>
    </div>
    <div class="p-2 bg-slate-500/5 rounded-lg border border-slate-500/10">
      <div class="text-slate-850 font-bold">Setup Effort</div>
      <div class="text-indigo-700 font-bold mt-1">Weight &times; 1</div>
    </div>
    <div class="p-2 bg-slate-500/5 rounded-lg border border-slate-500/10">
      <div class="text-slate-850 font-bold">Variability</div>
      <div class="text-indigo-700 font-bold mt-1">Weight &times; 2</div>
    </div>
  </div>
</div>`
],
      vi: [
      `<div class="text-center space-y-4 font-sans">
  <div class="inline-flex items-center gap-2 rounded-full border border-indigo-600/10 bg-indigo-500/5 px-4 py-1.5 text-xs font-bold text-indigo-700 uppercase tracking-widest">Bài học 11.3</div>
  <h2 class="text-2xl md:text-3xl font-black text-slate-800 leading-tight">Claude cho BIM & Quản lý Thiết kế</h2>
  <p class="text-slate-500 max-w-md mx-auto font-light text-sm md:text-base">Điều phối va chạm mô hình, trích xuất biên bản họp, theo dõi bản vẽ và đánh giá ưu tiên theo ROI.</p>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Điều phối BIM & Theo dõi Bản vẽ</h3>
  <div class="grid grid-cols-2 gap-4 text-xs md:text-sm font-light text-slate-700">
    <div class="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/10">
      <h4 class="font-bold text-blue-900 mb-1">Phân tích Báo cáo Va chạm</h4>
      <p class="text-[11px] text-slate-600 leading-relaxed">Tải lên XML Navisworks. Claude nhóm va chạm theo bộ môn và tầng, rồi soạn email điều phối gửi nhóm MEP và kết cấu.</p>
    </div>
    <div class="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
      <h4 class="font-bold text-emerald-900 mb-1">Theo dõi Nhật ký Phát hành Bản vẽ</h4>
      <p class="text-[11px] text-slate-600 leading-relaxed">Tải lên Excel truyền bản vẽ. Claude gắn cờ bản vẽ quá hạn và thiếu đóng dấu bộ môn với danh sách hành động ưu tiên.</p>
    </div>
  </div>
</div>`,
      `<div class="space-y-3 font-sans">
  <h3 class="text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2">Khung Điểm đánh giá Ưu tiên</h3>
  <p class="text-slate-500 text-xs font-light">Đánh giá điểm các use case từ 1-5 để chọn công việc giúp tích lũy thời gian tiết kiệm tối đa:</p>
  <div class="grid grid-cols-4 gap-2 text-center text-[11px] font-medium">
    <div class="p-2 bg-slate-500/5 rounded-lg border border-slate-500/10">
      <div class="text-slate-800 font-bold">Tần suất</div>
      <div class="text-indigo-700 font-bold mt-1">Hệ số &times; 3</div>
    </div>
    <div class="p-2 bg-slate-500/5 rounded-lg border border-slate-500/10">
      <div class="text-slate-800 font-bold">Tiết kiệm</div>
      <div class="text-indigo-700 font-bold mt-1">Hệ số &times; 2</div>
    </div>
    <div class="p-2 bg-slate-500/5 rounded-lg border border-slate-500/10">
      <div class="text-slate-800 font-bold">Dễ Cài đặt</div>
      <div class="text-indigo-700 font-bold mt-1">Hệ số &times; 1</div>
    </div>
    <div class="p-2 bg-slate-500/5 rounded-lg border border-slate-500/10">
      <div class="text-slate-800 font-bold">Tính ổn định</div>
      <div class="text-indigo-700 font-bold mt-1">Hệ số &times; 2</div>
    </div>
  </div>
</div>`
]
    }
  },
  {
    id: "claude-code-terminal",
    title: {
      en: "12.1. Claude Code in Terminal",
      vi: "12.1. Claude Code trong Terminal"
    },
    content: {
      en: `### Claude Code: Agentic Terminal & IDE Workflow

Claude Code is an agentic command-line interface (CLI) that brings Anthropic's intelligence directly into your terminal, IDE, and local repositories.

Unlike traditional chat models where you copy-paste snippets back and forth, Claude Code is designed to take actions: it reads files, analyzes codebase structures, executes shell commands, runs tests, and authors Git commits under your authorization.

#### Key Developer Workflows with Claude Code

* **Feature Development from Natural Language:** Describe what you need to build, and Claude Code will find the right files, apply edits using the correct project patterns, run tests, and show you the exact diff.
  * *Example prompt:* \`"Add a password strength validator to the signup form. Use our existing pattern in services/auth.js. Run tests."\`
* **Interactive Codebase Exploration:** Navigate complex or legacy codebases quickly by asking questions about architecture and data flows.
  * *Example prompt:* \`"Explain how user authorization flows from the API route down to the DB queries. Which middleware is involved?"\`
* **Automating Code Maintenance:** Instantly fix code style and lint issues, resolve Git merge conflicts, write clear changelogs based on recent commits, or refactor variable names across the entire project.
  * *Example prompt:* \`"Find and fix all ESLint warnings in the source directory. Show changes."\`
* **Seamless Local Execution:** Run commands without leaving your command line, allowing you to code and interact with AI in the same terminal environment.`,
      vi: `### Claude Code: Quy trình làm việc trên Terminal & IDE

Claude Code là một công cụ dòng lệnh chạy trực tiếp (agentic CLI), đưa trí thông minh của Claude vào ngay trong môi trường terminal, IDE và mã nguồn cục bộ của bạn.

Khác với các công cụ chat AI truyền thống yêu cầu bạn phải liên tục copy-paste code qua lại, Claude Code có thể trực tiếp thực hiện hành động: đọc file, phân tích cấu trúc dự án, chạy lệnh terminal, chạy test và tạo commit Git khi có sự đồng ý của bạn.

#### Các Quy trình Phát triển Chính với Claude Code

* **Xây dựng tính năng bằng ngôn ngữ tự nhiên:** Bạn chỉ cần mô tả tính năng cần viết, Claude Code sẽ tìm đúng file liên quan, sửa đổi theo quy chuẩn viết code của dự án, tự chạy test và hiển thị phần khác biệt (diff) cho bạn duyệt.
  * *Câu lệnh mẫu:* \`"Thêm bộ kiểm tra độ mạnh mật khẩu vào form đăng ký. Sử dụng pattern đang có trong thư mục services/auth.js. Chạy test."\`
* **Khám phá và đọc hiểu Codebase:** Hiểu nhanh cấu trúc các dự án kế thừa (legacy code) hoặc codebase xa lạ bằng cách hỏi trực tiếp về kiến trúc và luồng đi của dữ liệu.
  * *Câu lệnh mẫu:* \`"Giải thích luồng phân quyền của user từ API route xuống DB. Những middleware nào tham gia?"\`
* **Tự động hóa bảo trì mã nguồn:** Sửa lỗi định dạng code (lint), giải quyết xung đột Git (merge conflicts), viết nhật ký thay đổi (changelogs) từ danh sách commit, hoặc đổi tên biến trên toàn bộ dự án.
  * *Câu lệnh mẫu:* \`"Tìm và sửa tất cả các cảnh báo ESLint trong thư mục src. Hiển thị các thay đổi."\`
* **Chạy trực tiếp tại máy cục bộ:** Làm việc mượt mà ngay trên dòng lệnh mà không phải rời tab terminal hay chuyển đổi màn hình sang trình duyệt web.`
    },
    slides: {
      en: [
      "<div class=\"text-center space-y-4 font-sans\">\n  <div class=\"inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest\">Lesson 12.1</div>\n  <h2 class=\"text-2xl md:text-3xl font-black text-slate-800 leading-tight\">Claude Code in the Terminal</h2>\n  <p class=\"text-slate-650 max-w-md mx-auto font-light text-sm md:text-base\">An agentic CLI and terminal assistant that operates directly on your local code base.</p>\n</div>",
      "<div class=\"space-y-3 font-sans\">\n  <h3 class=\"text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2\">Beyond Copy-Paste Chat</h3>\n  <p class=\"text-slate-600 text-xs font-light\">Claude Code works natively inside your local repository, performing files edits and testing under your supervision.</p>\n  <div class=\"grid grid-cols-2 gap-4 text-xs font-light text-slate-700 pt-1\">\n    <div class=\"p-3 rounded-lg bg-black/[0.03] border border-black/5\">\n      <h4 class=\"font-bold text-slate-900 mb-1\">💻 Read & Edit Code</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">Reads existing patterns and writes feature extensions directly into project files.</p>\n    </div>\n    <div class=\"p-3 rounded-lg bg-black/[0.03] border border-black/5\">\n      <h4 class=\"font-bold text-slate-900 mb-1\">⚙️ Command & Git Automation</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">Executes local test suites, formats code with linters, and drafts structured git commits.</p>\n    </div>\n  </div>\n</div>"
],
      vi: [
      "<div class=\"text-center space-y-4 font-sans\">\n  <div class=\"inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest\">Bài học 12.1</div>\n  <h2 class=\"text-2xl md:text-3xl font-black text-slate-800 leading-tight\">Claude Code trong Terminal</h2>\n  <p class=\"text-slate-500 max-w-md mx-auto font-light text-sm md:text-base\">Công cụ CLI chạy trực tiếp trên máy, giúp gỡ lỗi, đọc hiểu và sửa code cục bộ.</p>\n</div>",
      "<div class=\"space-y-3 font-sans\">\n  <h3 class=\"text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2\">Vượt lên trên Chat Copy-Paste</h3>\n  <p class=\"text-slate-500 text-xs font-light\">Claude Code hoạt động trực tiếp trong kho mã nguồn cục bộ, hỗ trợ chỉnh sửa file và chạy test dưới sự giám sát của bạn.</p>\n  <div class=\"grid grid-cols-2 gap-4 text-xs font-light text-slate-700 pt-1\">\n    <div class=\"p-3 rounded-lg bg-black/[0.03] border border-black/5\">\n      <h4 class=\"font-bold text-slate-900 mb-1\">💻 Đọc & Viết Code trực tiếp</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">Tự tìm file liên quan và áp dụng các sửa đổi trực tiếp vào dự án một cách an toàn.</p>\n    </div>\n    <div class=\"p-3 rounded-lg bg-black/[0.03] border border-black/5\">\n      <h4 class=\"font-bold text-slate-900 mb-1\">⚙️ Chạy Lệnh & Commit Git</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">Kích hoạt lệnh test, dọn dẹp lỗi định dạng lint và soạn thảo mô tả commit Git tự động.</p>\n    </div>\n  </div>\n</div>"
]
    }
  },
  {
    id: "claude-console-api",
    title: {
      en: "12.2. Claude in the API & Console",
      vi: "12.2. Claude trong API & Console"
    },
    content: {
      en: `### Claude in the Console and API

For developers, team leads, and system architects, the Anthropic Console and the Claude API represent the ultimate level of flexibility and programmatic control.

#### The Anthropic Console
The Console is your design studio and developer playground.
* **The Workbench:** A visual testing ground where you can experiment with system prompts, user messages, and model parameters (temperature, max tokens) side-by-side. 
* **Prompt Generator:** Input a simple instruction, and let Claude generate a high-quality system prompt and structured input variables automatically.
* **Evaluation Tooling:** Run tests on different prompt variants in parallel to compare accuracy, latency, and costs before deployment.
* **API Key Management:** Generate, rotate, and restrict access keys for development, staging, and production environments.

#### Programmatic Integration via the API
The API is how you scale Claude's intelligence and build custom apps:
* **JSON Mode & Tool Calling:** Force Claude to return structured JSON payloads or invoke external tools and functions programmatically, allowing it to integrate with databases, Webhooks, and internal services.
* **System Prompts & Controls:** Configure system-level instructions, temperature, and target models (Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus) to optimize cost-performance ratios.
* **SDKs & Frameworks:** Deploy Claude using official SDKs for Python, TypeScript/JavaScript, and Go, or integrate with orchestration frameworks like LangChain, LlamaIndex, or Vercel AI SDK.`,
      vi: `### Claude trong Console và API

Đối với các lập trình viên, trưởng nhóm và kiến trúc sư hệ thống, Anthropic Console và Claude API đại diện cho mức độ tùy biến sâu nhất và kiểm soát bằng lập trình tối đa.

#### Anthropic Console (Trang điều khiển cho lập trình viên)
Console là môi trường thiết kế prompts và thử nghiệm các mô hình của Anthropic.
* **The Workbench (Phòng thí nghiệm):** Không gian trực quan để thử nghiệm các prompt hệ thống (system prompts), tin nhắn của người dùng và các tham số mô hình (temperature, max tokens) song song với nhau.
* **Prompt Generator (Tự động tạo prompt):** Chỉ cần nhập một dòng mô tả ngắn gọn, Claude sẽ tự viết cho bạn một system prompt chất lượng cao với các biến truyền vào rõ ràng.
* **Evaluation Tooling (Công cụ đánh giá):** Chạy thử nghiệm các biến thể prompt khác nhau trên cùng một tập dữ liệu test để so sánh độ chính xác, độ trễ và chi phí trước khi triển khai thực tế.
* **Quản lý API Keys:** Tạo mới, xoay vòng và phân quyền truy cập cho các khóa API tương ứng với môi trường dev, staging và production.

#### Tích hợp hệ thống thông qua API
API là phương thức để bạn mở rộng trí thông minh của Claude và xây dựng các phần mềm tùy biến:
* **JSON Mode & Tool Calling (Gọi hàm tự động):** Ép mô hình trả về định dạng dữ liệu JSON hoặc kích hoạt các hàm/API bên ngoài, cho phép Claude tương tác trực tiếp với cơ sở dữ liệu, webhook và các hệ thống nội bộ khác.
* **System Prompts & Controls:** Cấu hình các chỉ dẫn cấp hệ thống, tham số sáng tạo (temperature) và chọn mô hình phù hợp (Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus) để tối ưu hóa tỷ lệ chi phí/hiệu năng.
* **Thư viện SDK chính thức:** Lập trình tích hợp Claude thông qua các bộ SDK Python, TypeScript/JavaScript, Go hoặc các thư viện phổ biến như LangChain, LlamaIndex, Vercel AI SDK.`
    },
    slides: {
      en: [
      "<div class=\"text-center space-y-4 font-sans\">\n  <div class=\"inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest\">Lesson 12.2</div>\n  <h2 class=\"text-2xl md:text-3xl font-black text-slate-800 leading-tight\">Claude in the API & Console</h2>\n  <p class=\"text-slate-650 max-w-md mx-auto font-light text-sm md:text-base\">Design system-level prompts, evaluate model responses, and integrate Claude programmatically.</p>\n</div>",
      "<div class=\"space-y-3 font-sans\">\n  <h3 class=\"text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2\">Anthropic Console Studio</h3>\n  <div class=\"grid grid-cols-3 gap-3 text-xs font-light text-slate-700\">\n    <div class=\"p-3 rounded-xl bg-orange-500/5 border border-orange-500/10\">\n      <h4 class=\"font-bold text-orange-955 mb-1\">Workbench</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">Test parameters, models, and system prompts side-by-side.</p>\n    </div>\n    <div class=\"p-3 rounded-xl bg-blue-500/5 border border-blue-500/10\">\n      <h4 class=\"font-bold text-blue-900 mb-1\">Generator</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">Convert simple guidelines into structured system prompts.</p>\n    </div>\n    <div class=\"p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10\">\n      <h4 class=\"font-bold text-emerald-900 mb-1\">Evaluation</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">Compare costs, speed, and accuracy of different prompt variants.</p>\n    </div>\n  </div>\n</div>"
],
      vi: [
      "<div class=\"text-center space-y-4 font-sans\">\n  <div class=\"inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest\">Bài học 12.2</div>\n  <h2 class=\"text-2xl md:text-3xl font-black text-slate-800 leading-tight\">Claude trong API & Console</h2>\n  <p class=\"text-slate-500 max-w-md mx-auto font-light text-sm md:text-base\">Thiết kế system prompt chất lượng cao, đánh giá chất lượng phản hồi và lập trình tích hợp sâu.</p>\n</div>",
      "<div class=\"space-y-3 font-sans\">\n  <h3 class=\"text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2\">Giao diện Anthropic Console</h3>\n  <div class=\"grid grid-cols-3 gap-3 text-xs font-light text-slate-700\">\n    <div class=\"p-3 rounded-xl bg-orange-500/5 border border-orange-500/10\">\n      <h4 class=\"font-bold text-orange-955 mb-1\">Workbench</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">Thử nghiệm tham số, chọn mô hình và soạn thảo prompt hệ thống.</p>\n    </div>\n    <div class=\"p-3 rounded-xl bg-blue-500/5 border border-blue-500/10\">\n      <h4 class=\"font-bold text-blue-900 mb-1\">Tạo Prompt</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">Chuyển ý tưởng ngắn gọn thành system prompt định dạng chuẩn.</p>\n    </div>\n    <div class=\"p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10\">\n      <h4 class=\"font-bold text-emerald-900 mb-1\">Đánh giá</h4>\n      <p class=\"text-[10px] text-slate-600 leading-relaxed\">So sánh chi phí, tốc độ và độ chính xác của các phiên bản prompt.</p>\n    </div>\n  </div>\n</div>"
]
    }
  },
  {
    id: "claude-flavors-comparison",
    title: {
      en: "12.3. Comparison: App vs. Terminal vs. API",
      vi: "12.3. So sánh các Phiên bản của Claude"
    },
    content: {
      en: `### Comparing Claude's Specialized Flavors

Choosing the right way to work with Claude depends on your technical role, where you spend your time, and the complexity of the tasks you need to complete.

#### Flavor Matrix

| Flavor | Target Audience | Primary Workspace | Best Suited For |
| :--- | :--- | :--- | :--- |
| **Claude.ai** | Everyone | Web browser, Desktop & Mobile apps | General research, document drafting, brainstorming, quick queries |
| **Claude Code** | Developers, DevOps | Terminal, command line, local repositories | Building code features, automated tests, Git commands, repo refactoring |
| **Claude API & Console** | Software Engineers, Architects | Anthropic Console, custom codebases | Building custom applications, backend automation, programmatic JSON parsing |
| **Claude in Slack** | Collaborative Teams | Slack workspace | Summarizing channels/threads, meeting prep, collaborative brainstorming |
| **Claude for Excel** | Analysts, Finance | Microsoft Excel sidebar | Formulas debugging, editing spreadsheet models, in-place calculations |
| **Claude for Chrome** | General Workers | Chrome browser extension sidebar | Article summaries, web scraping, email drafts, browser auto-fill |

#### Multi-Flavor Workflows: A Day in the Life

Most roles will benefit from combining multiple interfaces throughout the day:
* **The Sales Manager:** Prepares for meetings in **Claude.ai**, checks pipeline numbers in **Claude for Excel**, summarizes discussions in **Claude in Slack**, and runs a scheduled automation via a custom **API** script.
* **The Software Engineer:** Discusses system design in **Claude.ai**, runs code edits and tests in **Claude Code**, manages integration prompts in the **Console**, and gets quick PR reviews in **Slack**.
* **The Marketing Manager:** Researches competitor sites with **Claude for Chrome**, drafts copy within a brand-aligned Project in **Claude.ai**, and manages the editorial calendar in **Excel**.`,
      vi: `### So sánh các Phiên bản Chuyên biệt của Claude

Việc lựa chọn cách thức tương tác phù hợp với Claude phụ thuộc vào vai trò kỹ thuật, môi trường làm việc của bạn và độ phức tạp của tác vụ cần giải quyết.

#### Bảng so sánh các Phiên bản

| Phiên bản | Đối tượng sử dụng | Không gian làm việc | Phù hợp nhất cho |
| :--- | :--- | :--- | :--- |
| **Claude.ai** | Mọi đối tượng | Trình duyệt Web, App Desktop & Di động | Nghiên cứu chung, soạn thảo tài liệu, lên ý tưởng, truy vấn nhanh |
| **Claude Code** | Lập trình viên, DevOps | Terminal, dòng lệnh, kho mã nguồn cục bộ | Xây dựng tính năng, chạy test tự động, lệnh Git, refactor dự án |
| **Claude API & Console** | Lập trình viên, Kiến trúc sư | Anthropic Console, codebase tùy biến | Xây dựng ứng dụng riêng, tự động hóa backend, phân tích dữ liệu JSON |
| **Claude in Slack** | Nhóm làm việc chung | Không gian làm việc Slack | Tóm tắt kênh/thread họp, chuẩn bị nội dung họp, thảo luận nhóm |
| **Claude for Excel** | Chuyên viên phân tích, Tài chính | Thanh bên Microsoft Excel | Gỡ lỗi công thức, chỉnh sửa mô hình tài chính, tính toán trực tiếp |
| **Claude for Chrome** | Nhân viên văn phòng | Tiện ích mở rộng Chrome | Tóm tắt bài báo, quét dữ liệu web, viết mail nháp, tự điền form |

#### Quy trình phối hợp đa phiên bản trong ngày làm việc

Mỗi vai trò đều có thể tận dụng sự phối hợp nhịp nhàng giữa nhiều giao diện khác nhau:
* **Quản lý Bán hàng:** Chuẩn bị nội dung gặp khách hàng bằng **Claude.ai**, kiểm tra số liệu bằng **Claude cho Excel**, tóm tắt thảo luận bằng **Claude trong Slack** và lên lịch báo cáo tự động qua **API**.
* **Lập trình viên:** Thảo luận về thiết kế hệ thống trên **Claude.ai**, viết code và chạy thử nghiệm bằng **Claude Code**, tối ưu prompt trong **Console Workbench** và nhận thông báo PR qua **Slack**.
* **Quản lý Marketing:** Khảo sát trang đối thủ bằng **Claude for Chrome**, soạn thảo nội dung theo quy chuẩn thương hiệu trong **Claude.ai Projects** và quản lý lịch bài đăng bằng **Excel**.`
    },
    slides: {
      en: [
      "<div class=\"text-center space-y-4 font-sans\">\n  <div class=\"inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest\">Lesson 12.3</div>\n  <h2 class=\"text-2xl md:text-3xl font-black text-slate-800 leading-tight\">Comparing Specialized Claude Flavors</h2>\n  <p class=\"text-slate-650 max-w-md mx-auto font-light text-sm md:text-base\">Match the right interface to your target environment and reduce daily context-switching costs.</p>\n</div>",
      "<div class=\"space-y-3 font-sans\">\n  <h3 class=\"text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2\">Where to Use What</h3>\n  <div class=\"overflow-x-auto text-[10px] md:text-xs\">\n    <table class=\"w-full text-left border-collapse\">\n      <thead>\n        <tr class=\"border-b border-black/10 bg-slate-500/5 font-bold text-slate-800\">\n          <th class=\"p-1.5\">Interface</th>\n          <th class=\"p-1.5\">Primary Target</th>\n          <th class=\"p-1.5\">Best For</th>\n        </tr>\n      </thead>\n      <tbody class=\"divide-y divide-black/5 font-light text-slate-600\">\n        <tr>\n          <td class=\"p-1.5 font-bold text-slate-800\">Claude.ai</td>\n          <td class=\"p-1.5\">General users</td>\n          <td class=\"p-1.5\">Research, docs, quick Q&amp;A</td>\n        </tr>\n        <tr>\n          <td class=\"p-1.5 font-bold text-slate-800\">Claude Code</td>\n          <td class=\"p-1.5\">Developers</td>\n          <td class=\"p-1.5\">Refactoring, test runs, commits</td>\n        </tr>\n        <tr>\n          <td class=\"p-1.5 font-bold text-slate-800\">API & Console</td>\n          <td class=\"p-1.5\">Architects / Devs</td>\n          <td class=\"p-1.5\">Custom apps, backend scripts</td>\n        </tr>\n        <tr>\n          <td class=\"p-1.5 font-bold text-slate-800\">Slack / Excel / PPT</td>\n          <td class=\"p-1.5\">Teams & Analysts</td>\n          <td class=\"p-1.5\">Context-integrated workflows</td>\n        </tr>\n      </tbody>\n    </table>\n  </div>\n</div>"
],
      vi: [
      "<div class=\"text-center space-y-4 font-sans\">\n  <div class=\"inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest\">Bài học 12.3</div>\n  <h2 class=\"text-2xl md:text-3xl font-black text-slate-800 leading-tight\">So sánh các Phiên bản của Claude</h2>\n  <p class=\"text-slate-500 max-w-md mx-auto font-light text-sm md:text-base\">Lựa chọn đúng giao diện cho môi trường làm việc để giảm thiểu lãng phí thời gian chuyển đổi ngữ cảnh.</p>\n</div>",
      "<div class=\"space-y-3 font-sans\">\n  <h3 class=\"text-lg md:text-xl font-bold text-slate-800 border-b border-black/5 pb-2\">Lựa chọn Công cụ Phù hợp</h3>\n  <div class=\"overflow-x-auto text-[10px] md:text-xs\">\n    <table class=\"w-full text-left border-collapse\">\n      <thead>\n        <tr class=\"border-b border-black/10 bg-slate-500/5 font-bold text-slate-800\">\n          <th class=\"p-1.5\">Phiên bản</th>\n          <th class=\"p-1.5\">Đối tượng chính</th>\n          <th class=\"p-1.5\">Phù hợp nhất cho</th>\n        </tr>\n      </thead>\n      <tbody class=\"divide-y divide-black/5 font-light text-slate-600\">\n        <tr>\n          <td class=\"p-1.5 font-bold text-slate-800\">Claude.ai</td>\n          <td class=\"p-1.5\">Mọi người dùng</td>\n          <td class=\"p-1.5\">Nghiên cứu, soạn thảo, hỏi đáp nhanh</td>\n        </tr>\n        <tr>\n          <td class=\"p-1.5 font-bold text-slate-800\">Claude Code</td>\n          <td class=\"p-1.5\">Lập trình viên</td>\n          <td class=\"p-1.5\">Chỉnh sửa code cục bộ, chạy test, commit</td>\n        </tr>\n        <tr>\n          <td class=\"p-1.5 font-bold text-slate-800\">API & Console</td>\n          <td class=\"p-1.5\">Kỹ sư / Kiến trúc sư</td>\n          <td class=\"p-1.5\">Xây dựng app riêng, tự động hóa backend</td>\n        </tr>\n        <tr>\n          <td class=\"p-1.5 font-bold text-slate-800\">Slack / Excel / PPT</td>\n          <td class=\"p-1.5\">Nhóm & Phân tích</td>\n          <td class=\"p-1.5\">Tích hợp trực tiếp vào môi trường làm việc</td>\n        </tr>\n      </tbody>\n    </table>\n  </div>\n</div>"
]
    }
  }
];
