import Image from 'next/image';

const careers = [
  {
    year: '2019〜2023',
    text: '都内IT企業でWebサイト制作、アプリケーション・システム開発に従事。',
  },
  { year: '2023〜2024', text: 'Web系企業でアプリケーション開発に従事。' },
  { year: '2024〜2025', text: '大手IT企業でWebサイト制作やアプリケーション開発に携わる。' },
  {
    year: '2026',
    text: 'Web制作からアプリケーション開発まで一貫して対応するエンジニアとして活動中。',
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-15">
      {/* Heading */}
      <div className="mb-12">
        <p className="mb-3 text-sm font-semibold tracking-widest text-[rgb(var(--color-accent))]">
          ABOUT
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[rgb(var(--color-text-heading))]">
          経歴・自己紹介
        </h2>
      </div>

      {/* Intro */}
      <p className="mb-16 text-base sm:text-lg text-[rgb(var(--color-text-body))] max-w-2xl">
        Webサイト制作からWebアプリケーション開発まで、設計・デザイン・実装を一貫して行うエンジニアです。
        技術選定や保守性を重視し、長く使われるプロダクトを目指しています。
      </p>

      {/* Image + Career */}
      <div className="grid gap-14 sm:grid-cols-2 items-start">
        {/* Image */}
        <div className="relative mx-auto w-full max-w-sm">
          {/* 背景ぼかし */}
          <div className="absolute inset-0 -z-10 rounded-3xl bg-[rgb(var(--color-accent))]/10 blur-2xl" />

          {/* 画像本体 */}
          <div className="overflow-hidden rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] shadow-lg h-50 sm:h-60">
            <Image src="/about/man1.png" alt="プロフィール画像" fill className="object-cover" />
          </div>
        </div>

        {/* Career */}
        <div>
          <ul className="space-y-5">
            {careers.map((career) => (
              <li key={career.year} className="flex gap-4">
                <span className="w-14 shrink-0 text-sm font-bold text-[rgb(var(--color-accent))]">
                  {career.year}
                </span>
                <p className="text-sm sm:text-base text-[rgb(var(--color-text-primary))]">
                  {career.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
