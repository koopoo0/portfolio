import Image from "next/image";

type Work = {
  title: string;
  type: string;
  description: string;
  tech: string[];
  image: string;
  href: string;
};

const works: Work[] = [
  {
    title: "企業コーポレートサイト",
    type: "Webサイト制作",
    description:
      "企業の信頼感を重視したコーポレートサイト。情報設計から実装まで一貫して対応しました。",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "microCMS"],
    image: "/works/corporate.jpg",
    href: "https://example.com",
  },
  {
    title: "サービス紹介LP",
    type: "Webサイト制作",
    description:
      "新規サービス立ち上げ用のLP。CTA導線と表示速度を重視した設計です。",
    tech: ["React", "Vite", "SEO"],
    image: "/works/lp.jpg",
    href: "https://example.com",
  },
  {
    title: "業務管理Webアプリ",
    type: "Webアプリケーション開発",
    description:
      "社内業務を効率化する管理画面アプリ。認証・CRUDを実装しました。",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    image: "/works/dashboard.jpg",
    href: "https://example.com",
  },
  {
    title: "予約管理システム",
    type: "Webアプリケーション開発",
    description:
      "予約状況を一元管理できるWebアプリ。UIの分かりやすさを重視しています。",
    tech: ["React", "Node.js"],
    image: "/works/reservation.jpg",
    href: "https://example.com",
  },
  {
    title: "モバイルアプリ（PWA）",
    type: "スマホアプリケーション開発",
    description:
      "Web技術を活用したPWA。スマートフォンでの操作性を重視しました。",
    tech: ["Next.js", "PWA", "TypeScript"],
    image: "/works/pwa.jpg",
    href: "https://example.com",
  },
  {
    title: "UI / UX 改善プロジェクト",
    type: "UI / UX デザイン",
    description:
      "既存WebサービスのUI改善。導線と視認性を中心に再設計しました。",
    tech: ["Figma", "UI設計", "UX改善"],
    image: "/works/uiux.jpg",
    href: "https://example.com",
  },
];

export default function Works() {
  return (
    <section id="works" className="mx-auto max-w-5xl px-6 py-28">
      {/* ===== Heading ===== */}
      <div className="mb-16 max-w-2xl">
        <p className="mb-3 text-sm font-semibold tracking-widest text-[rgb(var(--color-accent))]">
          WORKS
        </p>
        <h2 className="mb-6 text-2xl sm:text-3xl md:text-4xl font-bold text-[rgb(var(--color-text-heading))]">
          実績
        </h2>
        <p className="text-base sm:text-lg text-[rgb(var(--color-text-body))]">
          実際に公開されている制作・開発実績の一部です。
        </p>
      </div>

      {/* ===== Cards ===== */}
      <div className="grid gap-10 sm:grid-cols-2">
        {works.map((work) => (
          <a
            key={work.title}
            href={work.href}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              block
              overflow-hidden
              rounded-2xl
              border border-[rgb(var(--color-border))]
              bg-[rgb(var(--color-surface))]
              shadow-sm
              transition
              cursor-pointer
              hover:-translate-y-1
              hover:shadow-md
            "
          >
            {/* Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="
                  object-cover
                  transition
                  duration-300
                  group-hover:scale-105
                "
              />
            </div>

            {/* Content */}
            <div className="p-7">
              <p className="mb-1 text-xs font-semibold text-[rgb(var(--color-accent))]">
                {work.type}
              </p>

              <h3 className="mb-3 text-lg font-semibold text-[rgb(var(--color-text-strong))]">
                {work.title}
              </h3>

              <p className="mb-4 text-sm text-[rgb(var(--color-text-muted))]">
                {work.description}
              </p>

              <ul className="flex flex-wrap gap-2">
                {work.tech.map((t) => (
                  <li
                    key={t}
                    className="
                      rounded-full
                      border border-[rgb(var(--color-border))]
                      px-3 py-1
                      text-xs
                      text-[rgb(var(--color-text-body))]
                      bg-[rgb(var(--color-bg))]
                    "
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
