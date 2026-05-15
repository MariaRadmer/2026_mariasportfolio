import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-400">
          Game Developer
        </p>
        <h1 className="mb-6 text-5xl font-bold md:text-7xl">Maria Portfolio</h1>
        <p className="max-w-2xl text-lg text-gray-300">
          I’m a Gameplay programmer and AI programmer with experience developing
          game systems and seamless player interactions in both Unreal engine
          and Unity. My background spans AI tool integration, Automated testing,
          and developing gameplay mechanics.
        </p>

        <Image src="/img/Me/Me.jpg" alt="Maria" width={300} height={300} />

        <div className="mt-10 flex gap-4">
          <button className="rounded-2xl bg-white px-6 py-3 font-medium text-black transition hover:scale-105">
            My projects
          </button>

          <a
            href="https://www.linkedin.com/in/maria-radmer/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-white px-6 py-3 font-medium transition hover:bg-white hover:text-black inline-block"
          >
            Contact me
          </a>
        </div>
      </section>

      <section className="bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-4xl font-bold">Projekter</h2>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-zinc-800 p-6">
              <h3 className="mb-4 text-2xl font-semibold">Portfolio Website</h3>

              <p className="text-zinc-400">
                Bygget med Next.js og Tailwind CSS.
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 p-6">
              <h3 className="mb-4 text-2xl font-semibold">Coming soon</h3>

              <p className="text-zinc-400">Coming soon</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
