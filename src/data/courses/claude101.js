import { claude101Lessons } from './claude101_part1';
import { claude102Lessons } from './claude102';
import { claude103Lessons } from './claude103';
import { claude104Lessons } from './claude104';
import { claude105Lessons } from './claude105';
import { claude106Lessons } from './claude106';

export const claude101 = {
  id: "claude-101",
  categoryId: "fundamentals",
  title: {
    en: "Claude 101: Complete Guide",
    vi: "Claude 101: Hướng dẫn toàn diện"
  },
  duration: {
    en: "35 mins",
    vi: "35 phút"
  },
  level: {
    en: "Beginner",
    vi: "Cơ bản"
  },
  summary: {
    en: "Complete guide to Claude. Understand Constitutional AI principles, C-T-R prompt structure, file uploads, tools, models, and advanced iteration techniques.",
    vi: "Tài liệu học tập toàn diện về Claude. Làm chủ Constitutional AI, công thức viết prompt C-T-R, tải lên tài liệu, chọn mô hình và kỹ thuật tối ưu kết quả."
  },
  chapters: [
    {
      id: "ch-1",
      title: {
        en: "Part 1: Introduction to Claude",
        vi: "Bài 1: Làm quen với Claude"
      },
      lessonIds: [
        "intro-constitutional-ai",
        "claude-vs-chatbot-capabilities",
        "access-methods-usecases",
        "antipatterns-exercises"
      ]
    },
    {
      id: "ch-2",
      title: {
        en: "Part 2: Your First Conversation",
        vi: "Bài 2: Cuộc trò chuyện đầu tiên với Claude"
      },
      lessonIds: [
        "starting-interface",
        "writing-prompts-ctr",
        "adding-context",
        "iteration-personalization",
        "antipatterns-exercises-2"
      ]
    },
    {
      id: "ch-3",
      title: {
        en: "Lesson 3: Optimizing Results",
        vi: "Bài 3: Tối ưu kết quả"
      },
      lessonIds: [
        "claude-common-challenges",
        "claude-iteration-mindset",
        "claude-ai-fluency-def",
        "claude-eval-workflows"
      ]
    },
    {
      id: "ch-4",
      title: {
        en: "Lesson 4: Claude Desktop",
        vi: "Bài 4: Claude trên máy tính"
      },
      lessonIds: [
        "claude-desktop-chat",
        "claude-desktop-cowork",
        "claude-desktop-code",
        "claude-desktop-comparison"
      ]
    },
    {
      id: "ch-5",
      title: {
        en: "Lesson 5: Introduction to Projects",
        vi: "Bài 5: Dự án trong Claude"
      },
      lessonIds: [
        "claude-projects-intro",
        "claude-projects-creation",
        "claude-projects-instructions",
        "claude-projects-sharing"
      ]
    },
    {
      id: "ch-6",
      title: {
        en: "Lesson 6: Creating Artifacts",
        vi: "Bài 6: Tạo Artifacts"
      },
      lessonIds: [
        "claude-artifacts-what-is",
        "claude-artifacts-ui-actions",
        "claude-artifacts-versions",
        "claude-artifacts-exercises"
      ]
    },
    {
      id: "ch-7",
      title: {
        en: "Lesson 7: Procedural Skills",
        vi: "Bài 7: Kỹ năng xử lý quy trình"
      },
      lessonIds: [
        "claude-skills-intro",
        "claude-skills-packaging",
        "claude-skills-execution"
      ]
    },
    {
      id: "ch-8",
      title: {
        en: "Lesson 8: Connecting Your Tools",
        vi: "Bài 8: Kết nối công cụ hỗ trợ"
      },
      lessonIds: [
        "claude-connectors-intro",
        "claude-connectors-setup",
        "claude-connectors-usage"
      ]
    },
    {
      id: "ch-9",
      title: {
        en: "Lesson 9: Enterprise Search",
        vi: "Bài 9: Tìm kiếm cấp doanh nghiệp"
      },
      lessonIds: [
        "claude-enterprise-search-intro",
        "claude-enterprise-search-querying",
        "claude-enterprise-search-security"
      ]
    },
    {
      id: "ch-10",
      title: {
        en: "Lesson 10: Research Mode",
        vi: "Bài 10: Chế độ nghiên cứu"
      },
      lessonIds: [
        "claude-research-what-is",
        "claude-research-comparison",
        "claude-research-prompts",
        "claude-research-integrations"
      ]
    },
    {
      id: "ch-11",
      title: {
        en: "Lesson 11: Claude in Action - Use Cases by Role",
        vi: "Bài 11: Claude trong thực tế - Ứng dụng theo vai trò"
      },
      lessonIds: [
        "claude-usecases-dev",
        "claude-usecases-biz",
        "claude-usecases-pm"
      ]
    },
    {
      id: "ch-12",
      title: {
        en: "Lesson 12: Specialized Flavors",
        vi: "Bài 12: Các phiên bản chuyên biệt"
      },
      lessonIds: [
        "claude-code-terminal",
        "claude-console-api",
        "claude-flavors-comparison"
      ]
    }
  ],
  lessons: [
    ...claude101Lessons,
    ...claude102Lessons,
    ...claude103Lessons,
    ...claude104Lessons,
    ...claude105Lessons,
    ...claude106Lessons
  ]
};
