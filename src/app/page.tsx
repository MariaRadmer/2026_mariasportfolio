import Image from "next/image";

export const metadata = {
  title: "Maria Radmer | Gameplay Programmer",
  description:
    "Gameplay Programmer specializing in Unity, AI systems and gameplay mechanics.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#06140D] text-white">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-emerald-900/40 bg-[#06140D]/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="font-bold text-emerald-400">Maria Radmer</div>

          <div className="flex gap-6 text-sm text-zinc-300">
            <a href="#projects" className="hover:text-emerald-400">
              Projects
            </a>
            <a href="#experience" className="hover:text-emerald-400">
              Experience
            </a>
            <a href="#about" className="hover:text-emerald-400">
              About
            </a>
            <a
              href="https://github.com/MariaRadmer"
              className="hover:text-emerald-400"
            >
              GitHub
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center gap-14 px-6 md:flex-row">
        <div className="flex-1">
          <p className="uppercase tracking-[0.3em] text-emerald-400">
            Gameplay Programmer
          </p>

          <h1 className="mt-4 text-6xl font-bold md:text-7xl">Maria Radmer</h1>

          <p className="mt-6 max-w-2xl text-lg text-zinc-300">
            Gameplay programmer with professional experience in Unity and Unreal
            Engine, focused on building scalable gameplay systems, AI
            behaviours, and tool-driven workflows that support fast iteration in
            production environments.
          </p>

          <div className="mt-10 flex gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-black hover:bg-emerald-400"
            >
              View Projects
            </a>

            <a
              href="https://www.linkedin.com/in/maria-radmer/"
              className="rounded-xl border border-white px-6 py-3 hover:bg-white hover:text-black"
            >
              LinkedIn
            </a>

            <a
              href="/Maria_Radmer_CV.pdf"
              className="rounded-xl border border-emerald-500 px-6 py-3 hover:bg-emerald-500 hover:text-black"
            >
              Download CV
            </a>
          </div>
        </div>

        <Image
          src="/img/Me/Me.jpg"
          alt="Maria"
          width={380}
          height={380}
          className="rounded-3xl border border-emerald-900"
        />
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="border-t border-emerald-950 bg-[#091A12] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-5xl font-bold">Projects</h2>

          {/* THE MENDER */}
          <ProjectCard
            title="The Mender"
            role="Gameplay Programmer (Unity)"
            desc="Narrative-driven Unity project focusing on gameplay systems, player interaction, dialogue architecture and modular system design."
            details="Implemented player movement, dialogue system architecture, letter management system and music management systems. Focused on clean separation between gameplay logic and narrative flow."
            tags={["Unity", "C#", "Gameplay Systems", "Dialogue System"]}
            video="https://www.youtube.com/embed/X_9VzCvn62U"
            buttons={[
              {
                label: "Play Game",
                href: "https://taziki.itch.io/the-mender",
                primary: true,
              },
            ]}
          />

          {/* HALF PAST YELLOW */}
          <ProjectCard
            title="Half Past Yellow"
            role="Gameplay Programmer Intern"
            desc="Professional Unity project focused on inventory systems, UI Toolkit architecture and gameplay integration in a production environment."
            details="Designed and implemented inventory and shop systems, including item pickup logic, UI Toolkit integration, selection indicators and equipment handling. Worked closely with designers in a structured production pipeline."
            tags={["Unity", "UI Toolkit", "Inventory System", "Production"]}
            images={[
              "/img/Half Past Yellow/HYP 1.jpeg",
              "/img/Half Past Yellow/HYP 2.jpeg",
              "/img/Half Past Yellow/HYP 3.jpeg",
            ]}
          />

          {/* WELCOME TO ADULTHOOD */}
          <ProjectCard
            title="Welcome To Adulthood"
            role="AI & Gameplay Programmer (Game Jam)"
            desc="Game jam project focused on AI behaviour systems and fast gameplay iteration."
            details="Implemented AI systems for Baby, Dog and Roomba characters. Focused on believable NPC behaviour, state-based AI logic and gameplay interactions in a fast-paced jam environment."
            tags={["Unity", "AI Programming", "Game Jam", "NPC Behaviour"]}
            buttons={[
              {
                label: "Play Game",
                href: "https://stegg95.itch.io/welcometoadulthood",
                primary: true,
              },
            ]}
            images={[
              "/img/Welcome to adulthood/WTAH-1.png",
              "/img/Welcome to adulthood/WTAH-2.png",
              "/img/Welcome to adulthood/WTAH-3.png",
            ]}
          />
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-10 text-5xl font-bold">Experience</h2>

          <div className="space-y-6 text-zinc-300">
            <p>
              <b className="text-white">Software Engineer — Eesy</b>
              <br />
              React Native, production systems, internal tooling
            </p>
            <p>
              <b className="text-white">Software Engineer — Modl.ai</b>
              <br />
              AI testing tools for Unreal Engine, Jenkins pipelines, MMO
              workflows
            </p>
            <p>
              <b className="text-white">
                Gameplay Programmer Intern — Half Past Yellow
              </b>
              <br />
              Unity UI Toolkit inventory and shop systems
            </p>
            <p>
              <b className="text-white">Game Programmer Intern — Gamucatex</b>
              <br />
              Unity gameplay systems and AI development
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#091A12] px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-5xl font-bold">About</h2>

          <p className="text-lg text-zinc-300">
            Gameplay programmer focused on building systems that connect design
            intentions with player experience. I enjoy working on AI systems,
            gameplay mechanics and developer tools that support iteration and
            scalability in game production.
          </p>
        </div>
      </section>
    </main>
  );
}

/* ---------------- COMPONENT ---------------- */
type Button = {
  label: string;
  href: string;
  primary?: boolean;
};

type ProjectCardProps = {
  title: string;
  role: string;
  desc: string;
  details?: string;
  tags: string[];
  images?: string[];
  video?: string;
  buttons?: Button[];
};

function ProjectCard({
  title,
  role,
  desc,
  details,
  tags,
  images,
  video,
  buttons = [],
}: ProjectCardProps) {
  return (
    <div className="mb-24 rounded-3xl border border-emerald-900 bg-[#0F2418] p-8">
      <h3 className="text-3xl font-bold">{title}</h3>
      <p className="text-emerald-400">{role}</p>

      <p className="mt-4 max-w-3xl text-zinc-300">{desc}</p>

      <p className="mt-4 max-w-3xl text-zinc-400">{details}</p>

      {/* BUTTONS */}
      <div className="mt-6 flex flex-wrap gap-3">
        {buttons.map((b) => (
          <a
            key={b.href}
            href={b.href}
            target="_blank"
            className={`rounded-xl px-5 py-3 font-semibold transition ${
              b.primary
                ? "bg-emerald-500 text-black hover:bg-emerald-400"
                : "border border-white hover:bg-white hover:text-black"
            }`}
          >
            {b.label}
          </a>
        ))}
      </div>

      {/* VIDEO */}
      {video && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-emerald-900">
          <iframe
            className="aspect-video w-full"
            src={video}
            loading="lazy"
            allowFullScreen
          />
        </div>
      )}

      {/* IMAGES */}
      {images && (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {images.map((img) => (
            <Image
              key={img}
              src={img}
              alt={title}
              width={800}
              height={500}
              className="rounded-xl transition hover:scale-[1.02]"
            />
          ))}
        </div>
      )}

      {/* TAGS */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="rounded-full bg-emerald-950 px-3 py-1 text-sm text-emerald-300"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
