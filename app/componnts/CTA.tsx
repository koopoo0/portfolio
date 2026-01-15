export default function CTA() {
  return (
    <section id="contact" className="bg-zinc-800 py-20 text-center">
      {/* 小見出し */}
      <p className="mb-2 text-sm font-semibold uppercase text-white">Contact</p>
      {/* 大見出し */}
      <h2 className="mb-6 text-4xl font-extrabold text-white">お仕事・ご相談はこちら</h2>
      <p className="mb-10 text-lg text-zinc-300">お気軽にご連絡ください。</p>
      <a
        href="mailto:test@example.com"
        className="
          inline-block
          rounded-2xl
          bg-gradient-to-r
          from-[rgb(var(--color-accent))]
          to-[rgb(var(--color-accent-hover))]
          px-10 py-4
          text-lg
          font-bold
          text-white
          shadow-lg
          shadow-md ring-1 ring-white
          transition
          duration-300
          hover:scale-105
          hover:brightness-110
        "
      >
        Contact Me
      </a>
    </section>
  );
}
