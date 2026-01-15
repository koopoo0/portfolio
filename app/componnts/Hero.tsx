'use client'; // Swiperはクライアントコンポーネントで使う

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { ArrowRight, Trophy } from 'lucide-react';

const skills = [
  { src: '/logos/html.svg', alt: 'HTML' },
  { src: '/logos/css.svg', alt: 'CSS' },
  { src: '/logos/javascript.svg', alt: 'JavaScript' },
  { src: '/logos/react.svg', alt: 'React' },
  { src: '/logos/next.svg', alt: 'Next.js' },
  { src: '/logos/typescript.svg', alt: 'TypeScript' },
];

const images = ['/hero/programing.png', '/hero/website.png', '/hero/webdesign.png'];

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      {/* ===== Top Hero ===== */}
      <div className="grid items-center gap-12 sm:grid-cols-2">
        {/* Left: Text */}
        <div>
          <h1 className="mb-6 text-2xl sm:text-3xl md:text-4xl font-bold leading-snug sm:leading-tight text-[rgb(var(--color-text-primary))]">
            Webアプリケーションを
            <br />
            設計・実装するエンジニア
          </h1>

          <p className="mb-8 max-w-xl text-base sm:text-lg md:text-xl text-[rgb(var(--color-text-secondary))]">
            React / Next.js / TypeScript を用いて、
            保守性の高いUIと実用的なWebアプリを開発しています。
          </p>

          <div className="flex flex-col gap-4 mt-6">
            {/* 左: トロフィー + 資格内容 */}
            <div className="flex items-start gap-3">
              <Trophy
                className="
      h-5 w-5
      text-[rgb(var(--color-gold))]
      drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]
      mt-1
      shrink-0
    "
                strokeWidth={3}
              />
              <div className="flex flex-col text-[rgb(var(--color-text-strong))] text-sm sm:text-base">
                <span>IT国家資格保有</span>
                <span>プログラミング上級資格保有</span>
              </div>
            </div>

            {/* Contactボタン */}
            <div className="mt-4">
              <a
                href="#contact"
                className="
    inline-flex items-center justify-center
    px-8 py-4
    rounded-xl
    shadow-md
    bg-gradient-to-r
    from-[rgb(var(--color-accent))]
    to-[rgb(var(--color-accent-hover))]
    text-[rgb(var(--color-accent-text))]
    font-extrabold   
    tracking-wide    
    text-lg          
  "
              >
                Contact
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Swiperカルーセル */}
        <div
          className="
    relative
    mx-auto
    h-100
    w-full
    max-w-xs
    sm:h-64 sm:max-w-sm
    md:h-80 md:max-w-md
    lg:max-w-lg
  "
        >
          <Swiper
            className="h-full w-full"
            modules={[Autoplay, EffectCoverflow]}
            slidesPerView={1}
            loop
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            speed={2000}
            effect="coverflow"
            coverflowEffect={{
              rotate: 50, // 回転角度
              stretch: 0,
              depth: 100, // 奥行き感
              modifier: 1,
              slideShadows: true,
            }}
          >
            {images.map((src, i) => (
              <SwiperSlide key={i} className="relative h-full w-full">
                <Image
                  src={src}
                  alt={`Slide ${i + 1}`}
                  fill
                  className="rounded-2xl object-contain"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* ===== Skills Logo Marquee ===== */}
      <div className="relative mt-20 overflow-hidden border-y border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] py-8">
        {/* 左フェード */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[rgb(var(--color-surface))] to-transparent" />

        {/* 右フェード */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[rgb(var(--color-surface))] to-transparent" />

        {/* ロゴ流し本体 */}
        <div className="flex w-max animate-logo-marquee gap-16 px-6">
          {skills.concat(skills).map((skill, i) => (
            <div
              key={i}
              className="
          relative
          h-10 w-24
          sm:h-12 sm:w-28
          md:h-14 md:w-32
          opacity-90
          transition
          hover:opacity-100
        "
            >
              <Image src={skill.src} alt={skill.alt} fill className="object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
