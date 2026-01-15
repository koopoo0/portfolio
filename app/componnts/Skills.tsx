import {
  Figma,
  Layout,
  Server,
  Database,
  CheckCircle,
  Wrench,
  TrendingUp,
  Award,
  LucideIcon,
} from "lucide-react";

type SkillCategory = {
  title: string;
  Icon: LucideIcon;
  items: string[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "デザイン",
    Icon: Figma,
    items: ["Figma", "UI設計", "UX設計", "デザインシステム"],
  },
  {
    title: "フロントエンド",
    Icon: Layout,
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "バックエンド",
    Icon: Server,
    items: ["Node.js", "API設計", "認証 / 認可"],
  },
  {
    title: "データベース",
    Icon: Database,
    items: ["PostgreSQL", "MySQL", "Prisma"],
  },
  {
    title: "テスト",
    Icon: CheckCircle,
    items: ["Jest", "Playwright", "テスト設計"],
  },
  {
    title: "CMS / ツール",
    Icon: Wrench,
    items: ["microCMS", "Contentful", "Git / GitHub", "CI/CD"],
  },
  {
    title: "マーケティング",
    Icon: TrendingUp,
    items: ["SEO基礎", "アクセス解析", "改善施策"],
  },
  {
    title: "資格",
    Icon: Award,
    items: ["IT国家資格", "プログラミング上級資格"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-15">
      {/* ===== Heading ===== */}
      <div className="mb-16 max-w-2xl">
        <p className="mb-3 text-sm font-semibold tracking-widest text-[rgb(var(--color-accent))]">
          SKILLS
        </p>

        <h2 className="mb-6 text-2xl sm:text-3xl md:text-4xl font-bold leading-snug text-[rgb(var(--color-text-heading))]">
          技術スタック
        </h2>

        <p className="text-base sm:text-lg text-[rgb(var(--color-text-body))]">
          実務で使用している技術・知識を分野別に整理しています。
        </p>
      </div>

      {/* ===== Skill Categories ===== */}
      <div className="grid gap-8 sm:grid-cols-2">
        {skillCategories.map(({ title, Icon, items }) => (
          <div
            key={title}
            className="
              rounded-2xl
              border border-[rgb(var(--color-border))]
              bg-[rgb(var(--color-surface))]
              p-8
              shadow-sm
            "
          >
            <div className="mb-5 flex items-center gap-3">
              <Icon className="h-6 w-6 text-[rgb(var(--color-accent))]" />
              <h3 className="text-lg font-semibold text-[rgb(var(--color-text-strong))]">
                {title}
              </h3>
            </div>

            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="
                    rounded-full
                    border border-[rgb(var(--color-border))]
                    px-3 py-1
                    text-xs sm:text-sm
                    text-[rgb(var(--color-text-body))]
                    bg-[rgb(var(--color-bg))]
                  "
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
