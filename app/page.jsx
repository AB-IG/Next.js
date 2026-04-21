import Image from "next/image";
import Link from "next/link";

const profileImageUrl = "/profile.jpg";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16 lg:px-12">
        <div className="flex flex-col gap-10">
          <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:items-center">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/10">
              <Image
                src={profileImageUrl}
                alt="Portfolio profile photo"
                width={320}
                height={320}
                className="rounded-3xl object-cover"
              />
            </div>
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.28em] text-sky-600 dark:text-sky-400">
                Full-stack developer
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
                Hello! I build modern web apps with Next.js, React, and polished design systems.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
                This portfolio demonstrates a clean, responsive Next.js app with page-based routing,
                reusable components, and styled sections. Explore projects, skills, and contact
                details across multiple pages.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  About
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
                >
                  Projects
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>

          <section className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/10 lg:grid-cols-3">
            <div>
              <h2 className="text-xl font-semibold">Skills</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                React, Next.js, TypeScript, Tailwind CSS, responsive design, and component-driven workflows.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Modern tooling</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Built with Next.js App Router, Tailwind CSS, and local SVG images for fast page rendering.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Get in touch</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Use the contact page to connect, request a resume, or start a new project.
              </p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
