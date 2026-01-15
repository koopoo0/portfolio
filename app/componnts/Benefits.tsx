function Benefit({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border bg-white p-6">
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm text-zinc-600">{text}</p>
    </div>
  );
}

export default function Benefits() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="mb-12 text-center text-3xl font-bold">Strengths</h2>
      <div className="grid gap-8 sm:grid-cols-3">
        <Benefit
          title="設計を意識した実装"
          text="再利用性と保守性を考慮したコンポーネント設計を行います。"
        />
        <Benefit
          title="型安全な開発"
          text="TypeScriptを活用し、バグを減らし安心して拡張できるコードを書きます。"
        />
        <Benefit
          title="継続的な改善"
          text="リファクタリングを行い、読みやすく理解しやすいコードを保ちます。"
        />
      </div>
    </section>
  );
}