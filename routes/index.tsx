import Navbar from "../islands/navbar.tsx";
import Projects from "../islands/projects.tsx";
import Experience from "../islands/experience.tsx";
import SocialIsland from "../islands/socials_island.tsx";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <section className="grid items-end gap-8 border-b border-slate-200 py-14 dark:border-slate-800 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-[#1f4e79]">
              Software Engineer
            </p>
            <h1 className="text-5xl font-bold leading-none text-slate-950 dark:text-white sm:text-6xl">
              Siddharth Sutar
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
              Cloud infrastructure, Kubernetes platforms, CI/CD, GitOps, and
              backend services.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <a
              href="/resume.pdf"
              className="rounded-md bg-[#1f4e79] px-5 py-3 text-sm font-semibold text-white shadow-sm"
            >
              View resume
            </a>
            <a
              href="mailto:ssiddharthsutar@gmail.com"
              className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              Email me
            </a>
          </div>
        </section>

        <section
          className="border-b border-slate-200 py-8 dark:border-slate-800"
          id="skills"
        >
          <h2 className="section-title">Technical Skills</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Languages", "Python, Rust, Go, Terraform, Swift, C, TypeScript"],
              ["Cloud", "AWS, Kubernetes, Helm, Flux CD, API Gateway"],
              ["Data & Backend", "MongoDB, SQL, FastAPI, Celery"],
              ["DevOps", "CI/CD, GitHub Actions, GitOps, Prometheus"],
            ].map(([label, value]) => (
              <div className="border-l-2 border-[#1f4e79] pl-4">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {label}
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="border-b border-slate-200 py-10 dark:border-slate-800"
          id="story"
        >
          <h2 className="section-title">Experience</h2>
          <div className="mt-6">
            <Experience />
          </div>
        </section>

        <section
          className="border-b border-slate-200 py-10 dark:border-slate-800"
          id="education"
        >
          <h2 className="section-title">Education</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="resume-card">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                July 2020 - July 2024
              </p>
              <h3 className="mt-1 font-bold dark:text-white">
                B.E. in Computer Science
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Vishwakarma Institute of Information Technology
              </p>
              <p className="mt-2 text-sm font-semibold text-[#1f4e79]">
                CGPA: 9.63
              </p>
            </div>
            <div className="resume-card">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                July 2018 - March 2020
              </p>
              <h3 className="mt-1 font-bold dark:text-white">HSC in Science</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Sir Parshurambhau College
              </p>
              <p className="mt-2 text-sm font-semibold text-[#1f4e79]">
                12th percentage: 82.67%
              </p>
            </div>
          </div>
        </section>

        <section
          className="border-b border-slate-200 py-10 dark:border-slate-800"
          id="projects"
        >
          <h2 className="section-title">Selected Projects</h2>
          <div className="mt-6">
            <Projects />
          </div>
        </section>

        <section className="border-b border-slate-200 py-10 dark:border-slate-800">
          <h2 className="section-title">Open Source & Community</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="resume-card">
              <h3 className="font-bold dark:text-white">CortexFlow</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Collaborating on container networking and metrics using Rust and
                eBPF.
              </p>
            </div>
            <div className="resume-card">
              <h3 className="font-bold dark:text-white">
                Apple Containerization
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Fixed a file-size allocation bug in Apple’s open-source
                Containerization project.
              </p>
              <a
                href="https://github.com/apple/containerization/issues/647"
                className="mt-3 inline-block text-sm font-semibold text-[#1f4e79]"
                target="_blank"
                rel="noreferrer"
              >
                Issue #647
              </a>
            </div>
            <div className="resume-card">
              <h3 className="font-bold dark:text-white">Guest Lectures</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Delivered two-day lectures at the University of Debrecen on AWS
                networking and storage.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col items-center justify-between gap-5 py-10 sm:flex-row">
          <div>
            <p className="font-bold dark:text-white">Let’s work together</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Pune, Maharashtra, India
            </p>
          </div>
          <SocialIsland />
        </section>
      </main>
    </div>
  );
}
