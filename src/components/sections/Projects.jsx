const projects = [
  {
    name: "E.N.G.R.A.M.",
    category: "Mobile diary",
    role: "Lead developer",
    summary: "Ask a question about a past experience and get an answer grounded in your own diary entries.",
    details: "I built the API for saving and retrieving entries and connected the chat screen to the AI service. A hash chain helps detect changes to earlier entries.",
    tags: ["React Native", "Expo", "FastAPI", "SQLAlchemy"],
    icon: "M4 4h12a3 3 0 0 1 3 3v13H6a2 2 0 0 1-2-2V4Zm0 14a2 2 0 0 1 2-2h13M8 4v12m4-8h4m-4 4h2",
  },
  {
    name: "QuestLog",
    category: "Mobile task manager",
    role: "Developer",
    summary: "Turn your to-do list into RPG quests. Earn XP and level up as you finish everyday tasks and tackle bigger goals.",
    details: "QuestLog suggests a difficulty when you create a task. You can change it to a Daily, Side Quest or Boss Fight, then sort your quests by deadline to decide what to tackle next.",
    tags: ["React Native", "Expo", "TypeScript", "Firebase"],
    repo: "https://github.com/Blancchi/QuestLog",
    icon: "M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8 14l3 3 5-6",
  },
  {
    name: "Expirex",
    category: "Inventory web app",
    role: "Backend Developer",
    summary: "Track product expiration dates and see which items need attention before they expire.",
    details: "The dashboard shows separate counts for products nearing expiry and those already expired. Status badges help the team spot which items to check first.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    repo: "https://github.com/Ivivitwives/Expirex",
    icon: "M5 5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 2v6m10-6v6M3 11h18m-9 3v3m0 2v.1",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative min-h-[60vh] border-t border-white/10 bg-base px-6 py-24 text-white md:px-12"
    >
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal-teal">
        Development // Archive
      </p>
      <h2 id="projects-title" className="mt-2 font-display text-4xl font-bold uppercase md:text-5xl">
        Projects
      </h2>
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <article
            key={project.name}
            className="group relative flex h-fit min-w-0 flex-col border border-white/15 bg-white/[0.035] p-6 transition-colors hover:border-signal-teal focus-within:border-signal-teal md:p-8"
            style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%)" }}
          >
            <div className="flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest text-signal-teal">
              <span>{String(index + 1).padStart(2, "0")} // {project.category}</span>
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
                <path d={project.icon} />
              </svg>
            </div>
            <h3 className="mt-6 font-display text-3xl font-bold uppercase leading-tight">
              {project.repo ? (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-wrap items-center gap-3 hover:text-signal-teal focus-visible:outline focus-visible:outline-offset-4"
                >
                  {project.name}
                  <span className="font-mono text-xs tracking-wider text-signal-teal">
                    GitHub <span aria-hidden="true">↗</span>
                  </span>
                </a>
              ) : project.name}
            </h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-[#ff7846]">
              {project.role}
            </p>
            <p className="mt-4 max-w-prose font-sans text-base leading-7 text-white/80 lg:min-h-[8.75rem] xl:min-h-[7rem] 2xl:min-h-[5.25rem]">
              {project.summary}
            </p>
            <ul className="mt-5 flex flex-wrap content-start gap-2 lg:min-h-[4rem] 2xl:min-h-[2rem]">
              {project.tags.map(tag => (
                <li key={tag} className="border border-white/15 px-2 py-1 font-mono text-xs text-white/90">
                  {tag}
                </li>
              ))}
            </ul>
            <details className="mt-5 border-t border-white/15">
              <summary className="cursor-pointer py-3 font-mono text-xs uppercase tracking-widest text-signal-teal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                Project details<span className="sr-only"> for {project.name}</span>
              </summary>
              <p className="max-w-prose pb-2 font-sans text-sm leading-6 text-white/80">
                {project.details}
              </p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
