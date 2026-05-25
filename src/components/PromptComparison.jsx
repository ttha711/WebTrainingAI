import React, { useState } from 'react';
import * as Icons from 'lucide-react';

export default function PromptComparison({ lang = 'vi' }) {
  const [activeTab, setActiveTab] = useState('side-by-side'); // 'side-by-side', 'infographic'
  const [copiedPrompt, setCopiedPrompt] = useState(null);

  const t = {
    vi: {
      title: "So sánh trực quan: XML Prompting vs Flat Prompting",
      subtitle: "Phân tích sự khác biệt về kết quả đầu ra từ Claude của cùng một nội dung thông tin",
      tabComparison: "Bảng so sánh chi tiết",
      tabInfographic: "Sơ đồ trực quan (Infographic)",
      xmlTitle: "Cách 1: Sử dụng thẻ XML (Khuyên dùng)",
      nonXmlTitle: "Cách 2: Viết đoạn phẳng (Không dùng XML)",
      xmlDesc: "Bóc tách rõ ràng bối cảnh (context) và chỉ thị (instructions)",
      nonXmlDesc: "Gộp chung tất cả thông tin vào một đoạn văn bản trơn",
      promptLabel: "Nội dung câu lệnh (Prompt)",
      outputLabel: "Kết quả từ AI (Output)",
      analysisLabel: "Phân tích chất lượng",
      copyBtn: "Sao chép",
      copiedBtn: "Đã chép!",
      playgroundLink: "Thử nghiệm ngay trong Playground",
      
      // XML Prompt & Output
      xmlPromptText: `<context>\nDự án: Trung tâm văn hóa hỗn hợp tại TP. Hồ Chí Minh.\nÝ tưởng: "Củ Sen" - cấu trúc rỗng xốp, tạo quảng trường bóng râm công cộng, thông gió tự nhiên.\n</context>\n<instructions>\nViết một mô tả ý tưởng dài 200 từ. Tập trung vào cấu trúc rỗng giúp giảm cản gió và tạo không gian mở tầng trệt. Tránh các từ quảng cáo sáo rỗng; hãy viết như một Kiến trúc sư trưởng thiết kế tại ONG&ONG.\n</instructions>`,
      
      xmlOutputHtml: (
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
          Lấy cảm hứng từ hình ảnh "Củ Sen" độc đáo, thiết kế Trung tâm Văn hóa Hỗn hợp tại TP. Hồ Chí Minh hướng đến một cấu trúc rỗng xốp mang tính bền vững. Tại tầng trệt, hệ kết cấu cột mở tạo nên một quảng trường bóng râm công cộng rộng lớn, kết nối nhịp sống đô thị vào trong lòng công trình. Sự rỗng xốp này không chỉ tối ưu hóa thông gió tự nhiên mà còn giảm đáng kể tải trọng gió lên toàn bộ khối nhà, một giải pháp kỹ thuật thiết yếu cho khí hậu nhiệt đới gió mùa tại Nam Bộ. Bằng cách loại bỏ các vách ngăn cứng nhắc, chúng tôi giải phóng không gian mặt đất, trả lại diện tích sinh hoạt cộng đồng cho người dân. Công trình không chỉ là một biểu tượng kiến trúc mới mà còn là một cơ thể sống tự điều hòa, thích ứng linh hoạt với môi trường xung quanh.
        </p>
      ),
      
      xmlAnalysis: [
        { status: 'success', text: "Đi thẳng vào thuyết minh chuyên nghiệp, không có lời dẫn thừa của AI." },
        { status: 'success', text: "Tuân thủ nghiêm ngặt giới hạn từ và bối cảnh được cung cấp." },
        { status: 'success', text: "Văn phong kỹ thuật chuẩn xác, đĩnh đạc của Kiến trúc sư trưởng (không có các từ quảng bá sáo rỗng)." },
        { status: 'success', text: "AI hiểu rõ thuộc tính Củ Sen đóng vai trò làm bối cảnh đầu vào chứ không phải là lệnh thực thi." }
      ],

      // Non-XML Prompt & Output
      nonXmlPromptText: `Dự án: Trung tâm văn hóa hỗn hợp tại TP. Hồ Chí Minh. Ý tưởng: "Củ Sen" - cấu trúc rỗng xốp, tạo quảng trường bóng râm công cộng, thông gió tự nhiên. Viết một mô tả ý tưởng dài 200 từ. Tập trung vào cấu trúc rỗng giúp giảm cản gió và tạo không gian mở tầng trệt. Tránh các từ quảng cáo sáo rỗng; hãy viết như một Kiến trúc sư trưởng thiết kế tại ONG&ONG.`,
      
      nonXmlOutputHtml: (
        <div className="text-slate-300 text-xs md:text-sm leading-relaxed space-y-2">
          <p className="text-red-400 font-semibold line-through decoration-red-500/60 block bg-red-950/20 p-1.5 rounded border border-red-900/20">
            Dự án: Trung tâm văn hóa hỗn hợp tại TP. Hồ Chí Minh. Ý tưởng: 'Củ Sen'. Dưới đây là bài mô tả ý tưởng dài 200 từ theo phong cách của Kiến trúc sư trưởng thiết kế tại ONG&ONG:
          </p>
          <p>
            Chúng tôi <span className="text-amber-400 border-b border-amber-500/40 font-semibold">vô cùng tự hào</span> giới thiệu dự án Trung tâm văn hóa hỗn hợp <span className="text-amber-400 border-b border-amber-500/40 font-semibold">tuyệt đẹp</span> tại TP. Hồ Chí Minh. Lấy cảm hứng từ củ sen độc đáo, đây là một <span className="text-amber-400 border-b border-amber-500/40 font-semibold">siêu phẩm kiến trúc</span> với thiết kế rỗng xốp <span className="text-amber-400 border-b border-amber-500/40 font-semibold">vô cùng ấn tượng</span>. Thiết kế này giúp tạo ra quảng trường bóng râm rất mát mẻ và thông gió tự nhiên tuyệt vời. Cấu trúc rỗng giúp giảm cản gió rất tốt...
          </p>
        </div>
      ),
      
      nonXmlAnalysis: [
        { status: 'warning', text: "Lặp lại phần bối cảnh dưới dạng text thô ở đầu ra (AI bị nhầm bối cảnh là văn bản cần trả về)." },
        { status: 'warning', text: "Xuất hiện lời dẫn thoại thừa của AI ('Dưới đây là...')." },
        { status: 'warning', text: "Vi phạm lệnh 'Tránh từ quảng cáo sáo rỗng' (sử dụng: vô cùng tự hào, tuyệt đẹp, siêu phẩm, vô cùng ấn tượng)." },
        { status: 'warning', text: "Văn phong giống một nhân viên Marketing quảng cáo hơn là Kiến trúc sư trưởng." }
      ]
    },
    en: {
      title: "Visual Comparison: XML Prompting vs Flat Prompting",
      subtitle: "Analyzing output differences from Claude using the exact same information",
      tabComparison: "Detailed Comparison",
      tabInfographic: "Visual Infographic",
      xmlTitle: "Method 1: Using XML Tags (Recommended)",
      nonXmlTitle: "Method 2: Flat Text (No XML)",
      xmlDesc: "Clearly separates context from core instructions",
      nonXmlDesc: "Combines all information into a single paragraph stream",
      promptLabel: "Prompt Content",
      outputLabel: "AI Output",
      analysisLabel: "Quality Analysis",
      copyBtn: "Copy",
      copiedBtn: "Copied!",
      playgroundLink: "Try in Prompt Playground",

      // XML Prompt & Output
      xmlPromptText: `<context>\nProject: Mixed-use civic center in Ho Chi Minh City.\nConcept: "The Lotus Root" - porous structure, public shaded plazas, natural ventilation.\n</context>\n<instructions>\nWrite a 200-word design description. Focus on how the porosity reduces wind resistance and creates public plazas. Avoid marketing fluff; write like a senior design architect at ONG&ONG.\n</instructions>`,
      
      xmlOutputHtml: (
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
          Designed as a civic anchor for Ho Chi Minh City, the Mixed-Use Civic Center adopts 'The Lotus Root' as its core architectural metaphor, translating it into a highly porous structure. At the ground level, the design eschews solid perimeter walls in favor of an open-column grid, carving out a shaded public plaza that merges seamlessly with the urban fabric. This porosity is not merely formal; it plays a critical environmental role. By allowing prevailing winds to pass freely through the lower volumes, the structure significantly reduces wind resistance and mitigates structural load while generating passive cross-ventilation. This open ground floor functions as a sheltered sanctuary for civic life, protecting visitors from the tropical sun and seasonal downpours. By prioritizing public open space and passive design over cosmetic features, the building stands as a climate-resilient landmark that honors both civic engagement and sustainable engineering.
        </p>
      ),
      
      xmlAnalysis: [
        { status: 'success', text: "Launches immediately into the professional narrative without conversational preamble." },
        { status: 'success', text: "Strictly respects length limit and context parameters." },
        { status: 'success', text: "Maintains a mature, technical architectural tone (no empty marketing buzzwords)." },
        { status: 'success', text: "Claude clearly distinguishes inputs (The Lotus Root metaphor) from constraints." }
      ],

      // Non-XML Prompt & Output
      nonXmlPromptText: `Project: Mixed-use civic center in Ho Chi Minh City. Concept: "The Lotus Root" - porous structure, public shaded plazas, natural ventilation. Write a 200-word design description. Focus on how the porosity reduces wind resistance and creates public plazas. Avoid marketing fluff; write like a senior design architect at ONG&ONG.`,
      
      nonXmlOutputHtml: (
        <div className="text-slate-300 text-xs md:text-sm leading-relaxed space-y-2">
          <p className="text-red-400 font-semibold line-through decoration-red-500/60 block bg-red-950/20 p-1.5 rounded border border-red-900/20">
            Project Description: Here is the 200-word design description for the Mixed-use civic center in Ho Chi Minh City, written from the perspective of a senior design architect at ONG&ONG:
          </p>
          <p>
            Our <span className="text-amber-400 border-b border-amber-500/40 font-semibold">new amazing design</span> is a mixed-use civic center featuring 'The Lotus Root'. It has an <span className="text-amber-400 border-b border-amber-500/40 font-semibold">incredibly unique</span> porous structure and public shaded plazas. The design is <span className="text-amber-400 border-b border-amber-500/40 font-semibold">absolutely stunning</span> because the porosity successfully reduces wind resistance. We are <span className="text-amber-400 border-b border-amber-500/40 font-semibold">extremely proud</span> to present this...
          </p>
        </div>
      ),
      
      nonXmlAnalysis: [
        { status: 'warning', text: "Repeats metadata at the start of the output (AI treated context parameters as part of text to generate)." },
        { status: 'warning', text: "Includes conversational AI filler ('Here is the description...')." },
        { status: 'warning', text: "Violates 'Avoid marketing fluff' rule by using filler adjectives (amazing, incredibly unique, stunning, extremely proud)." },
        { status: 'warning', text: "Tone resembles a promotional press release rather than a senior architect's rationale." }
      ]
    }
  };

  const curr = t[lang];

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(type);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  return (
    <div className="w-full bg-[#fdfdfc] border border-black/5 rounded-2xl p-4 md:p-6 shadow-sm space-y-6 my-8">
      
      {/* Header Info */}
      <div className="space-y-1.5 border-b border-black/5 pb-4">
        <div className="flex items-center gap-2 text-amber-600">
          <Icons.Layers className="h-5 w-5" />
          <h3 className="text-base md:text-lg font-bold font-serif text-slate-900">{curr.title}</h3>
        </div>
        <p className="text-xs md:text-sm text-gray-500 font-light">{curr.subtitle}</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center bg-black/5 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('side-by-side')}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'side-by-side'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-gray-500 hover:text-slate-900'
          }`}
        >
          <Icons.Columns className="h-3.5 w-3.5" />
          {curr.tabComparison}
        </button>
        <button
          onClick={() => setActiveTab('infographic')}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'infographic'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-gray-500 hover:text-slate-900'
          }`}
        >
          <Icons.Image className="h-3.5 w-3.5" />
          {curr.tabInfographic}
        </button>
      </div>

      {activeTab === 'side-by-side' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* XML Container */}
          <div className="flex flex-col rounded-2xl border-2 border-emerald-500/20 bg-emerald-500/[0.01] overflow-hidden shadow-sm">
            <div className="p-4 bg-emerald-500/[0.05] border-b border-emerald-500/10 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-emerald-800 flex items-center gap-1.5">
                  <Icons.CheckCircle className="h-4 w-4 text-emerald-600" />
                  {curr.xmlTitle}
                </h4>
                <p className="text-[11px] text-emerald-700/80 font-light">{curr.xmlDesc}</p>
              </div>
            </div>

            <div className="p-4 space-y-4 flex-grow flex flex-col justify-between">
              
              {/* Prompt Block */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <span>{curr.promptLabel}</span>
                  <button
                    onClick={() => handleCopy(curr.xmlPromptText, 'xml')}
                    className="flex items-center gap-1 text-slate-500 hover:text-slate-900 transition-colors bg-black/5 hover:bg-black/10 px-2 py-0.5 rounded"
                  >
                    {copiedPrompt === 'xml' ? (
                      <>
                        <Icons.Check className="h-3 w-3 text-emerald-600" />
                        <span className="text-emerald-600">{curr.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Icons.Copy className="h-3 w-3" />
                        <span>{curr.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3 bg-[#1e1f29] rounded-xl text-slate-300 font-mono text-xs overflow-x-auto border border-black/5 leading-relaxed">
                  <code>{curr.xmlPromptText}</code>
                </pre>
              </div>

              {/* Output Block */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  {curr.outputLabel}
                </div>
                <div className="p-4 bg-[#1b1c24] rounded-xl border border-emerald-900/10 relative shadow-inner">
                  <div className="absolute top-2 right-2 text-[10px] bg-emerald-500/20 text-emerald-400 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Perfect
                  </div>
                  {curr.xmlOutputHtml}
                </div>
              </div>

              {/* Quality Analysis */}
              <div className="space-y-2 border-t border-black/5 pt-4">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  {curr.analysisLabel}
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {curr.xmlAnalysis.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Icons.Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* Non-XML Container */}
          <div className="flex flex-col rounded-2xl border-2 border-rose-500/20 bg-rose-500/[0.01] overflow-hidden shadow-sm">
            <div className="p-4 bg-rose-500/[0.05] border-b border-rose-500/10 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-rose-800 flex items-center gap-1.5">
                  <Icons.AlertTriangle className="h-4 w-4 text-rose-600" />
                  {curr.nonXmlTitle}
                </h4>
                <p className="text-[11px] text-rose-700/80 font-light">{curr.nonXmlDesc}</p>
              </div>
            </div>

            <div className="p-4 space-y-4 flex-grow flex flex-col justify-between">
              
              {/* Prompt Block */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <span>{curr.promptLabel}</span>
                  <button
                    onClick={() => handleCopy(curr.nonXmlPromptText, 'nonxml')}
                    className="flex items-center gap-1 text-slate-500 hover:text-slate-900 transition-colors bg-black/5 hover:bg-black/10 px-2 py-0.5 rounded"
                  >
                    {copiedPrompt === 'nonxml' ? (
                      <>
                        <Icons.Check className="h-3 w-3 text-emerald-600" />
                        <span className="text-emerald-600">{curr.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Icons.Copy className="h-3 w-3" />
                        <span>{curr.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3 bg-[#1e1f29] rounded-xl text-slate-300 font-mono text-xs overflow-x-auto border border-black/5 leading-relaxed whitespace-pre-wrap">
                  <code>{curr.nonXmlPromptText}</code>
                </pre>
              </div>

              {/* Output Block */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  {curr.outputLabel}
                </div>
                <div className="p-4 bg-[#1b1c24] rounded-xl border border-rose-900/10 relative shadow-inner">
                  <div className="absolute top-2 right-2 text-[10px] bg-rose-500/20 text-rose-400 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Flawed
                  </div>
                  {curr.nonXmlOutputHtml}
                </div>
              </div>

              {/* Quality Analysis */}
              <div className="space-y-2 border-t border-black/5 pt-4">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  {curr.analysisLabel}
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {curr.nonXmlAnalysis.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Icons.X className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-black/5 overflow-hidden bg-slate-900 p-2 md:p-4 shadow-md">
            <img 
              src="/xml_vs_non_xml_comparison.png" 
              alt="XML Prompting vs Flat Prompting Infographic" 
              className="w-full h-auto rounded-xl object-contain"
            />
          </div>
          <p className="text-xs text-center text-gray-400 italic">
            {lang === 'vi' 
              ? "Sơ đồ trực quan biểu diễn cơ chế Claude xử lý các thẻ cấu trúc XML và cách nó bị rối khi đọc văn bản phẳng."
              : "Visual representation of how Claude processes XML tags versus flat paragraphs."
            }
          </p>
        </div>
      )}

    </div>
  );
}
