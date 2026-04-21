import Image from "next/image";

const projects = [
  {
    title: "Design System Dashboard",
    description: "A responsive dashboard built with reusable components and data visualization.",
    image: "/project-1.svg",
  },
  {
    title: "E-commerce Landing Page",
    description: "A conversion-focused storefront design with smooth interactions and product highlights.",
    image: "/project-2.svg",
  },
  {
    title: "Portfolio Showcase",
    description: "A modern portfolio layout demonstrating routing, imagery, and cross-page navigation.",
    image: "/project-3.svg",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900 dark:bg-slate-950 dark:text-slate-100 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-10">
        <section className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/10">
          <h1 className="text-4xl font-semibold">Projects</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
            Explore a few examples of Next.js apps and frontend work. Each project card includes a short overview and a visual preview.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/10"
            >
              <div className="bg-slate-100 p-6 dark:bg-slate-800">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={580}
                  height={360}
                  className="h-auto w-full rounded-3xl"
                />
              </div>
              <div className="space-y-4 p-6">
                <h2 className="text-2xl font-semibold">{project.title}</h2>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
