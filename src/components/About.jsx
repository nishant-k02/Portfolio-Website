import { useState } from "react";

const stats = [
  { label: "Projects", value: "15+" },
  { label: "Years of experience", value: "1+" },
  { label: "Master's GPA", value: "3.8" },
];

// Every figure comes from the bio: percent change, in the direction that is better.
const outcomes = [
  { value: 97, label: "Fewer Firestore calls", where: "GCP reporting pipeline" },
  { value: 83, label: "Less manual ETL effort", where: "Nokia RAG pipeline", lead: true },
  { value: 71, label: "Less manual review time", where: "ONEBIT categorisation" },
  { value: 50, label: "Higher processing throughput", where: "Nokia PCAP analysis" },
  { value: 20, label: "Shorter code review time", where: "Nokia review automation" },
];

const highlights = [
  {
    title: "AI & RAG systems",
    text: "Built an internal RAG pipeline at Nokia that cut manual ETL effort by 83% and sped up automated test-plan generation.",
  },
  {
    title: "Cloud-native backends",
    text: "Async reporting pipelines on GCP Pub/Sub and Cloud Functions, Firestore query optimisation with 97% fewer DB calls.",
  },
  {
    title: "Mentoring & leadership",
    text: "Graduate Teaching Assistant at IIT and Android Developer Lead for a 50-student team at GDSC Pune.",
  },
];

const principles = [
  {
    title: "Production-ready by default",
    text: "Reliability, testing and observability are built in, not added afterwards.",
  },
  {
    title: "Measurable outcomes",
    text: "Every system is tied to a metric it is expected to move, and measured against it.",
  },
  {
    title: "Built with the team",
    text: "Clear pull requests, documentation and mentoring keep the whole team moving.",
  },
];

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">01 / About</span>
          <h2 className="headline-2">
            Software engineer working on full‑stack and AI systems
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="card reveal p-6 sm:p-8">
            <p className="font-mono text-xs text-ink-500 dark:text-ink-400">
              Full-stack · Cloud architecture · AI-driven systems
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-ink-700 dark:text-ink-200">
              I&apos;m a Software Engineer focused on full-stack development, AI
              systems, and scalable backend applications, building tools that
              solve real problems and improve how teams work. I recently
              completed my Master&apos;s in Computer Science at Illinois
              Institute of Technology with a 3.8 GPA. During my program, I also
              worked as a Graduate Teaching Assistant and led coding sessions
              for students in software engineering courses.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-700 dark:text-ink-200">
              At Nokia, I built an internal RAG pipeline using ChromaDB to
              automate ETL processing for feature PDFs. The system reduced
              manual effort by 83% and improved how teams generated automated
              test plans. I also developed a code review automation pipeline
              that reduced review time by 20% and built a PCAP traffic analysis
              tool that increased processing throughput by 50%. Previously at
              ONEBIT, I improved transaction categorization for 200–400
              businesses by building intelligent filters and AI-based
              categorization systems. This reduced manual review time by 71% and
              improved reporting accuracy. I also helped increase platform
              reliability by implementing automated testing with 90%+ test
              coverage.
            </p>

            <div className={`md:block ${isExpanded ? "block" : "hidden"}`}>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-700 dark:text-ink-200">
                My technical background includes React, Next.js, Node.js, Flask,
                MongoDB, Python, AWS, Docker, Kubernetes, and AI/LLM-based
                systems. Outside of engineering, I enjoy mentoring developers
                and leading technical workshops. I previously led a team of 50
                students as Android Developer Lead at Google Developer Student
                Clubs in Pune. Open to software engineering, full-stack and AI
                roles.
              </p>
            </div>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-3 inline-flex items-center gap-1 text-sm text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 md:hidden"
            >
              {isExpanded ? "View less" : "View more"}
              <span
                className={`material-symbols-rounded text-base transition-transform duration-200 ${
                  isExpanded ? "rotate-180" : ""
                }`}
              >
                keyboard_arrow_down
              </span>
            </button>

            <div className="divider my-6" />

            <dl className="grid grid-cols-3 gap-4">
              {stats.map(({ label, value }) => (
                <div key={label}>
                  <dd className="font-display text-3xl font-medium tabular-nums leading-none">
                    {value}
                  </dd>
                  <dt className="mt-2 text-xs text-ink-500 dark:text-ink-400">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>

            <div className="divider my-6" />

            <ul className="grid gap-5 sm:grid-cols-3">
              {principles.map(({ title, text }) => (
                <li key={title}>
                  <p className="text-sm font-medium">{title}</p>
                  <p className="mt-1 text-[13px] leading-5 text-ink-600 dark:text-ink-300">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid content-start gap-6">
            {/* Moment: the measured outcomes, one accent for the lead result */}
            <figure
              className="card reveal p-6"
              style={{ transitionDelay: "80ms" }}
            >
              <figcaption className="flex items-baseline justify-between gap-4">
                <span className="title-1">Measured outcomes</span>
                <span className="font-mono text-xs text-ink-500 dark:text-ink-400">
                  % improvement
                </span>
              </figcaption>
              <ul className="mt-6 grid gap-5">
                {outcomes.map(({ value, label, where, lead }) => (
                  <li key={label}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-sm text-ink-800 dark:text-ink-100">
                        {label}
                      </span>
                      <span className="font-mono text-sm tabular-nums text-ink-900 dark:text-ink-50">
                        {value}%
                      </span>
                    </div>
                    <div
                      className="mt-2 h-1.5 rounded-sm bg-ink-100 dark:bg-ink-800"
                      role="img"
                      aria-label={`${label}: ${value}%`}
                    >
                      <div
                        className={`h-full rounded-sm ${
                          lead
                            ? "bg-brand-400"
                            : "bg-ink-300 dark:bg-ink-600"
                        }`}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <p className="mt-1.5 font-mono text-xs text-ink-500 dark:text-ink-400">
                      {where}
                    </p>
                  </li>
                ))}
              </ul>
            </figure>

            <ul className="grid gap-4">
              {highlights.map(({ title, text }, i) => (
                <li
                  key={title}
                  className="reveal border-t border-black/[0.08] pt-4 dark:border-white/[0.08]"
                  style={{ transitionDelay: `${120 + i * 40}ms` }}
                >
                  <h3 className="title-1">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
