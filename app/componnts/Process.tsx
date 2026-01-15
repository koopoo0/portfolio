export default function Process() {
  const steps = [
    "要件整理・設計",
    "UI/構成設計",
    "実装（React / Next.js）",
    "改善・リファクタ",
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold">Process</h2>
        <div className="grid gap-6 sm:grid-cols-4">
          {steps.map((step, i) => (
            <div
              key={step}
              className="rounded-lg border bg-zinc-50 p-6 text-center"
            >
              <span className="mb-2 block text-sm text-zinc-500">
                STEP {i + 1}
              </span>
              <p className="font-medium">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}