import {
  Layers,
  LucideIcon,
  Monitor,
  PencilRuler,
  Smartphone,
} from "lucide-react";
import Image from "next/image";

type Service = {
  title: string;
  description: string;
  Icon: LucideIcon;
  image: string;
};

const services: Service[] = [
  {
    title: "Webサイト制作",
    description:
      "コーポレートサイトやLPなど、運用しやすく成果につながるWebサイトを制作します。",
    Icon: Monitor,
    image: "/services/website.png",
  },
  {
    title: "Webアプリケーション開発",
    description:
      "Next.js / TypeScript を用いた、実運用を想定したWebアプリを開発します。",
    Icon: Layers,
    image: "/services/webapplication.png",
  },
  {
    title: "スマホアプリケーション開発",
    description:
      "Web技術を活用し、iOS / Android 両対応のモバイルアプリを構築します。",
    Icon: Smartphone,
    image: "/services/mobileapp.png",
  },
  {
    title: "UI / UX デザイン",
    description:
      "実装を前提にしたUI設計と、使いやすさを重視したUXデザインを行います。",
    Icon: PencilRuler,
    image: "/services/webdesign.png",
  },
];
export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-5xl px-6 py-24">
      {/* ===== Heading ===== */}
      <div className="mb-16 max-w-2xl">
        <p className="mb-3 text-sm font-semibold tracking-widest text-[rgb(var(--color-accent))]">
          SERVICES
        </p>

        <h2 className="mb-6 text-2xl sm:text-3xl md:text-4xl font-bold">
          提供できるサービス
        </h2>

        <p className="text-base sm:text-lg text-[rgb(var(--color-text-body))]">
          Webサイトからアプリケーションまで、
          設計・デザイン・実装を一貫して行います。
        </p>
      </div>

      {/* ===== Service Cards ===== */}
      <div className="grid gap-10">
        {services.map(({ title, description, Icon, image }, i) => (
          <div
            key={title}
            className="
              grid gap-8
              md:grid-cols-2
              items-center
              rounded-2xl
              
            "
          >
            {/* Text */}
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <Icon className="mb-4 h-6 w-6 text-[rgb(var(--color-accent))]" />

              <h3 className="mb-3 text-xl font-semibold">{title}</h3>

              <p className="text-sm sm:text-base text-[rgb(var(--color-text-muted))]">
                {description}
              </p>
            </div>

            {/* Image */}
            <div
              className={`
                relative
                aspect-video
                rounded-xl
                overflow-hidden
                bg-[rgb(var(--color-bg))]
                ${i % 2 === 1 ? "md:order-1" : ""}
              `}
            >
              <Image
                src={image}
                alt={title}
                fill
                className="object-contain p-4"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
