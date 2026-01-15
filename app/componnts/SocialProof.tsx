export default function SocialProof() {
  const techs = ["React", "Next.js", "TypeScript", "Tailwind CSS"];

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 text-center">
        {techs.map((tech) => (
          <div
            key={tech}
            className="rounded-lg border bg-white py-6 font-medium"
          >
            {tech}
          </div>
        ))}
      </div>
    </section>
  );
}