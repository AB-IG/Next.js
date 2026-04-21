import Image from "next/image";

const profileImageUrl = "/profile.jpg";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900 dark:bg-slate-950 dark:text-slate-100 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-10">
        <section className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/10">
          <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
            <div className="flex items-center justify-center rounded-3xl bg-slate-100 p-6 dark:bg-slate-800">
              <Image
                src={profileImageUrl}
                alt="Profile photo"
                width={220}
                height={220}
                className="h-auto w-full max-w-[220px] rounded-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold">About Me</h1>
              <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
                I create thoughtful web experiences using modern frontend technologies, with a focus on scalability,
                performance, and clean design. This portfolio showcases sample work and provides a clear route for
                getting in touch.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Experience</p>
                  <p className="mt-3 text-base leading-7 text-slate-700 dark:text-slate-200">Building web apps and interactive dashboards for modern businesses.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Approach</p>
                  <p className="mt-3 text-base leading-7 text-slate-700 dark:text-slate-200">Writing maintainable code, following best practices, and using component-driven architecture.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Technical Skills</h2>
            <ul className="mt-5 space-y-3 text-slate-600 dark:text-slate-300">
              <li>• Next.js / React</li>
              <li>• TypeScript</li>
              <li>• Tailwind CSS</li>
              <li>• Responsive design</li>
              <li>• Server-side rendering and performance optimization</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Personal Strengths</h2>
            <ul className="mt-5 space-y-3 text-slate-600 dark:text-slate-300">
              <li>• Clear communication and collaboration</li>
              <li>• User-focused design decisions</li>
              <li>• Iterative improvement and testing</li>
              <li>• Fast, maintainable web experiences</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
