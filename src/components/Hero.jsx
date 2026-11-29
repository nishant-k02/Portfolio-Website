import { ButtonPrimary, ButtonOutline } from "./Button";

const roles = ["Software Engineer", "Full-Stack", "AI / ML", "Backend"];

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "Flask",
  "GCP",
  "AWS",
  "Docker",
  "LLMs / RAG",
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24"
    >
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p
              className="reveal inline-flex items-center gap-2 font-mono text-xs text-ink-600 dark:text-ink-300"
              aria-label="Availability"
            >
              <span className="status-dot" aria-hidden="true" />
              Available for work · Chicago, IL · Open to relocate
            </p>

            <h1
              className="headline-1 reveal mt-6"
              style={{ transitionDelay: "40ms" }}
            >
              Nishant Khandhar
            </h1>

            <p
              className="reveal mt-4 max-w-xl text-xl leading-snug text-ink-800 dark:text-ink-100 sm:text-[22px]"
              style={{ transitionDelay: "80ms" }}
            >
              Full-stack products and LLM-powered systems, built to run in
              production.
            </p>

            <p
              className="lead reveal mt-5"
              style={{ transitionDelay: "120ms" }}
            >
              Software Engineer specialising in full-stack development, cloud
              architecture and LLM-powered automation. Currently at Reliance IQ;
              previously Nokia and ONEBIT.
            </p>

            <div
              className="reveal mt-8 flex flex-wrap items-center gap-3"
              style={{ transitionDelay: "160ms" }}
            >
              <ButtonPrimary
                href="/files/resume.pdf"
                label="Download CV"
                icon="download"
                download
                classes="!h-12"
              />
              <ButtonOutline
                href="#contact"
                label="Schedule a meeting"
                icon="calendar_month"
                classes="!h-12"
              />
            </div>

            <ul
              className="reveal mt-10 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-ink-500 dark:text-ink-400"
              style={{ transitionDelay: "200ms" }}
              aria-label="Roles I'm open to"
            >
              {roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
            <ul
              className="reveal mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-ink-500 dark:text-ink-400"
              style={{ transitionDelay: "220ms" }}
              aria-label="Core stack"
            >
              {stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div
            className="reveal relative hidden w-full lg:block"
            style={{ transitionDelay: "120ms" }}
          >
            <figure className="card p-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-ink-100 dark:bg-ink-800">
                <img
                  src="/images/profile2.png"
                  width={656}
                  height={800}
                  alt="Nishant Khandhar"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="grid gap-2 px-3 pb-3 pt-4 font-mono text-xs">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-ink-500 dark:text-ink-400">Now</span>
                  <span className="text-right text-ink-900 dark:text-ink-50">
                    Reliance IQ
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-ink-500 dark:text-ink-400">Role</span>
                  <span className="text-right text-ink-900 dark:text-ink-50">
                    Associate AI Software Engineer
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-ink-500 dark:text-ink-400">Based in</span>
                  <span className="flex items-center gap-2 text-right text-ink-900 dark:text-ink-50">
                    Chicago, IL
                    <span className="status-dot" aria-hidden="true" />
                  </span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
