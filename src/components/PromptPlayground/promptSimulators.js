export const promptSimulators = {
  'arch-concept': (inputs, lang) => {
    const projectType = inputs.project_type || 'eco-resort villa';
    const location = inputs.location || 'forest';
    const style = inputs.style || 'minimalism';
    const features = inputs.features || 'glass panels';
    const materials = inputs.materials || 'concrete and slate';
    const lighting = inputs.lighting || 'sunset';

    const viRes = `### 🤖 CLAUDE 3.5 SONNET - KẾT QUẢ GIẢ LẬP:

#### Prompt Midjourney V6 tạo ra:

\`\`\`text
/imagine prompt: Architectural photography of a ${projectType}, located in ${location}, designed in ${style}, featuring ${features}, constructed with ${materials}, illuminated by ${lighting}, cinematic volumetric light, ultra-realistic architectural render, shot on 35mm lens, f/8, photorealistic details --ar 16:9 --v 6.0
\`\`\`

#### Thuyết minh thiết kế ý tưởng (Dành cho slide đề xuất):

"Nằm nép mình giữa ${location}, công trình ${projectType} là sự giao thoa hoàn hảo giữa kiến trúc hiện đại và tự nhiên. Sử dụng hệ kết cấu ${style}, ngôi nhà tạo nên cảm giác lơ lửng phóng khoáng. 

Sự kết hợp vật liệu giữa ${materials} không chỉ mang lại độ bền cơ học cao mà còn tôn vinh nét thô mộc đặc trưng. Dưới ánh sáng ${lighting}, không gian nội thất được mở rộng tối đa qua ${features}, kết nối ranh giới giữa bên trong và ngoài nhà."`;

    const enRes = `### 🤖 CLAUDE 3.5 SONNET - SIMULATED RESPONSE:

#### Midjourney V6 Prompt Generated:

\`\`\`text
/imagine prompt: Architectural photography of a ${projectType}, located in ${location}, designed in ${style}, featuring ${features}, constructed with ${materials}, illuminated by ${lighting}, cinematic volumetric light, ultra-realistic architectural render, shot on 35mm lens, f/8, photorealistic details --ar 16:9 --v 6.0
\`\`\`

#### Design Concept Narrative (For Client Pitch):

"Nestled in the heart of ${location}, the ${projectType} represents a seamless dialog between modern architecture and nature. Leveraging a ${style} structural expression, the building hovers elegantly over the site.

The material palette, combining ${materials}, celebrates honesty in texture while ensuring mechanical durability. Under the glow of ${lighting}, the interiors flow outward through ${features}, blending the boundaries of inside and out."`;

    return lang === 'vi' ? viRes : enRes;
  },

  'eng-spec': (inputs, lang) => {
    const slabThickness = inputs.slab_thickness || '150';
    const spanLength = inputs.span_length || '6.5';
    const liveLoad = inputs.live_load || '3.0';
    const codeStandard = inputs.code_standard || 'Eurocode 2';

    const thicknessNum = parseFloat(slabThickness);
    const spanNum = parseFloat(spanLength);
    const lOverD = isNaN(thicknessNum) || isNaN(spanNum) || thicknessNum === 0
      ? 0
      : Math.round((spanNum * 1000 / thicknessNum) * 10) / 10;

    const viRes = `### 🤖 CLAUDE 3.5 SONNET - KẾT QUẢ GIẢ LẬP:

#### Sơ bộ đánh giá kết cấu bản sàn:

1. **Kiểm tra sơ bộ chiều dày sàn:**
   - Chiều dày sàn: \`${slabThickness} mm\`
   - Chiều dài nhịp: \`${spanLength} m\`
   - Tỷ lệ nhịp/dày (L/d) = ${lOverD}.
   - Theo tiêu chuẩn **${codeStandard}**, đối với bản sàn liên tục chịu tải trọng phân bố thường yêu cầu L/d <= 28-30. Tỷ lệ hiện tại nằm trong giới hạn sơ bộ an toàn, tuy nhiên cần kiểm tra độ võng dài hạn do co ngót và từ biến.

2. **Tải trọng thiết kế:**
   - Tải trọng hoạt tải (Live Load): \`${liveLoad} kN/m²\`.
   - Phù hợp cho công năng văn phòng tiêu chuẩn hoặc nhà ở cao cấp.

3. **Khuyến nghị bố trí cốt thép sơ bộ:**
   - Sử dụng thép chịu lực chính lớp dưới: \`Ø10 @ 150mm\` hoặc \`Ø12 @ 200mm\`.
   - Bố trí thép mũ chịu mô-men âm lớp trên tại các gối tựa: \`Ø10 @ 150mm\`.
   - Lớp bê tông bảo vệ (Concrete cover): \`25mm\` (chống cháy 1 giờ).`;

    const enRes = `### 🤖 CLAUDE 3.5 SONNET - SIMULATED RESPONSE:

#### Preliminary Structural Assessment (Slab Deflection Review):

1. **Slab Thickness Check:**
   - Slab Thickness: \`${slabThickness} mm\`
   - Span Length: \`${spanLength} m\`
   - Span-to-depth ratio (L/d) = ${lOverD}.
   - According to **${codeStandard}**, the limit for continuous slabs is typically L/d <= 28-30. The current ratio is within safe preliminary limits; however, long-term deflection checks due to shrinkage and creep are required.

2. **Design Load:**
   - Live Load: \`${liveLoad} kN/m²\`.
   - Suitable for standard commercial offices or premium residential buildings.

3. **Rebar Arrangement Recommendations:**
   - Bottom reinforcement (span tension): \`Ø10 @ 150mm\` or \`Ø12 @ 200mm\`.
   - Top reinforcement (support negative moment): \`Ø10 @ 150mm\`.
   - Concrete Cover: \`25mm\` (for 1-hour fire safety rating).`;

    return lang === 'vi' ? viRes : enRes;
  },

  'pm-minutes': (inputs, lang) => {
    const viRes = `### 🤖 CLAUDE 3.5 SONNET - KẾT QUẢ GIẢ LẬP:

### BIÊN BẢN HỌP CÔNG TRƯỜNG (SITE MEETING MINUTES)

**Dự án:** Assess PM Analysis  

**Trạng thái công việc & Kế hoạch hành động:**

| Hạng mục công việc / Sự cố | Đơn vị chịu trách nhiệm | Biện pháp khắc phục / Hành động | Thời hạn hoàn thành |
| :--- | :--- | :--- | :--- |
| **Chậm trễ giao hàng thép kết cấu** | Nhà thầu thép (John) | Bố trí tăng ca (thêm 4 công nhân thép) vào cuối tuần để bù tiến độ 5 ngày. | Bắt đầu lắp dựng vào Thứ Năm tới. |
| **Phê duyệt màu đá Granite lát sảnh** | Quản lý thiết kế (Sarah) | Liên hệ và thúc giục Chủ đầu tư duyệt mẫu đá đã gửi từ tuần trước. | Thứ Sáu tuần này |

#### Thư gửi nhà thầu cảnh báo tiến độ (Draft email to Contractor):

\`\`\`text
Kính gửi Anh John (Đại diện Nhà thầu Kết cấu Thép),

Liên quan đến sự việc chậm trễ bàn giao thép kết cấu tại công trường dẫn đến việc chậm tiến độ 5 ngày trên đường găng (critical path), chúng tôi ghi nhận đề xuất tăng cường nhân sự (thêm 4 nhân công thép làm việc vào cuối tuần) của anh để bù đắp tiến độ.

Đề nghị nhà thầu tập trung triển khai và đảm bảo công tác lắp dựng bắt đầu đúng Thứ Năm tới. Nếu tiến độ không được khắc phục, điều khoản Phạt vi phạm tiến độ (Liquidated Damages) sẽ được áp dụng theo quy định hợp đồng.

Trân trọng,
Ban Quản lý Dự án ONG&ONG
\`\`\`
`;

    const enRes = `### 🤖 CLAUDE 3.5 SONNET - SIMULATED RESPONSE:

### SITE MEETING MINUTES

**Project:** Assess PM Analysis  

**Work Status & Action Plan:**

| Issue / Work Item | Responsible Party | Corrective Measure / Action | Deadline |
| :--- | :--- | :--- | :--- |
| **Structural steel delivery delay** | Steel Contractor (John) | Add double-shift (4 extra steel workers) on the weekend to recover 5-day delay. | Erection to start next Thursday. |
| **Lobby granite color approval** | Design Manager (Sarah) | Follow up and urge Client to approve samples submitted last week. | This Friday |

#### Formal Warning Email to Contractor:

\`\`\`text
Dear Mr. John (Structural Steel Contractor Representative),

Regarding the delay in delivering the structural steel to site, which has caused a 5-day delay on the critical path, we acknowledge your proposal to mobilize 4 additional steel workers over the weekend to recover the schedule.

Please ensure erection commences no later than next Thursday. Should the delay persist, liquidated damages (LD) will be enforced per the contract provisions.

Best regards,
ONG&ONG Project Management Team
\`\`\`
`;

    return lang === 'vi' ? viRes : enRes;
  },

  'bim-script': (inputs, lang) => {
    const parameterName = inputs.parameter_name || '';
    const filterValue = inputs.filter_value || '';
    
    return `### 🤖 CLAUDE 3.5 SONNET - SIMULATED RESPONSE:

#### Dynamo Python Script Generated:

\`\`\`python
# Python Dynamo Node for Revit API
import clr
clr.AddReference('RevitAPI')
from Autodesk.Revit.DB import *

clr.AddReference('RevitServices')
import RevitServices
from RevitServices.Persistence import DocumentManager
from RevitServices.Transactions import TransactionManager

doc = DocumentManager.Instance.CurrentDBDocument

# Input parameters
elements = IN[0] if isinstance(IN[0], list) else [IN[0]]
paramName = "${parameterName}"
filterValue = "${filterValue}"

matching = []
non_matching = []

# Filter logic
for elem in elements:
    if elem is None: continue
    
    # Get parameter value
    param = elem.LookupParameter(paramName)
    if param is not None:
        val = ""
        if param.StorageType == StorageType.String:
            val = param.AsString()
        elif param.StorageType == StorageType.Integer:
            val = param.AsInteger()
        
        if str(val) == filterValue:
            matching.append(elem)
        else:
            non_matching.append(elem)
    else:
        non_matching.append(elem)

# Output results
OUT = [matching, non_matching]
\`\`\`
`;
  }
};
