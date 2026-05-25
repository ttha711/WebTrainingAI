export const promptTemplates = [
  {
    id: "arch-concept",
    department: "Design / Architecture",
    title: {
      en: "Midjourney V6 Moodboard Prompt",
      vi: "Prompt tạo ảnh ý tưởng Midjourney V6"
    },
    description: {
      en: "Generate photorealistic architectural prompt for concept presentation slides.",
      vi: "Tạo prompt ảnh kiến trúc chân thực phục vụ slide trình bày ý tưởng."
    },
    systemPrompt: "You are an expert architectural visualization designer. Your task is to write detailed photography prompts for Midjourney.",
    userPrompt: "Create a Midjourney prompt for a [project_type] located in [location]. The architectural style is [style], with key features including [features]. Use [materials] as materials, and set the lighting to [lighting]. Format with volumetric light, architectural design photography, and 8k detail. Aspect ratio: --ar 16:9 --v 6.0",
    placeholders: {
      project_type: "eco-resort boutique villa",
      location: "Da Lat pine forest hillside, Vietnam",
      style: "modern organic minimalism, cantilevered over a slope",
      features: "floor-to-ceiling glass paneling, infinity pool reflecting pines, open deck",
      materials: "local volcanic slate stone, raw concrete, weathered cedar panels",
      lighting: "warm sunset, golden hour light filtering through pine trees"
    }
  },
  {
    id: "eng-spec",
    department: "Engineering / Technical",
    title: {
      en: "Eurocode 2 Slab Deflection check",
      vi: "Kiểm tra độ võng sàn Eurocode 2"
    },
    description: {
      en: "Generate span-to-depth check script based on Eurocode 2 criteria.",
      vi: "Tạo kịch bản tính toán kiểm tra tỷ lệ nhịp/dày sàn theo tiêu chuẩn Eurocode 2."
    },
    systemPrompt: "You are a senior structural engineer. Write formulas or Python scripts to verify concrete elements deflection limits.",
    userPrompt: "Check if a concrete slab thickness of [slab_thickness] mm with a span of [span_length] meters under a live load of [live_load] kN/m² meets general deflection limits. Recommend typical rebar spacing and reinforcement layout based on [code_standard]. Output a Python script that implements these formulas.",
    placeholders: {
      slab_thickness: "150",
      span_length: "6.5",
      live_load: "3.0",
      code_standard: "Eurocode 2 (EC2) / Singapore Standard SS EN 1992"
    }
  },
  {
    id: "pm-minutes",
    department: "Project Management",
    title: {
      en: "Site Minutes Action Table Generator",
      vi: "Trình chuyển biên bản họp thành Bảng hành động"
    },
    description: {
      en: "Parse meeting transcripts to extract delay issues and create action tables.",
      vi: "Phân tích biên bản họp để trích xuất sự cố chậm trễ và lập bảng giao việc."
    },
    systemPrompt: "You are a professional project manager. You convert site meeting transcripts into action-oriented records.",
    userPrompt: "Analyze this raw site meeting transcript: [transcript]. Please compile it into: 1) Status of works. 2) Critical delays and issues (e.g. John's structural steel delay). 3) Action items table with [Responsible Party], [Corrective Action], and [Deadline].",
    placeholders: {
      transcript: "John (Contractor): The structural steel shipment got delayed at the port, will arrive next Tuesday instead of today. We can only start erecting on Thursday. PM: That's a 5-day delay on the critical path. John, can you double-shift to make up? John: We'll try, we can add 4 steel workers for the weekend. PM: Good. Sarah (Designer): We need to finalize the lobby granite floor color. I sent the samples to the client last week. PM: Sarah, follow up with client by Friday so John can order."
    }
  },
  {
    id: "bim-script",
    department: "Digital Technology / BIM",
    title: {
      en: "Revit Sheet Renamer Python Script",
      vi: "Script Python Revit đổi tên bản vẽ"
    },
    description: {
      en: "Write Python script for Dynamo to rename sheets in bulk.",
      vi: "Tạo script Python Dynamo đổi tên hàng loạt bản vẽ trong Revit."
    },
    systemPrompt: "You are a BIM Automation Specialist. Write Python code for Dynamo nodes to interact with the Revit API.",
    userPrompt: "Write a Dynamo Python script to filter all [element_category] in the model. Get the parameter '[parameter_name]' and check if its value matches '[filter_value]'. Return the matching elements in OUT[0] and non-matching in OUT[1]. Ensure you use a Transaction.",
    placeholders: {
      element_category: "Walls",
      parameter_name: "Function",
      filter_value: "Exterior"
    }
  }
];
