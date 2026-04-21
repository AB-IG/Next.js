export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900 dark:bg-slate-950 dark:text-slate-100 lg:px-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <section className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-600 p-px shadow-2xl shadow-slate-300/30 dark:shadow-black/40">
          <div className="rounded-[1.85rem] bg-slate-950 px-6 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-col gap-4 text-slate-100 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">
                  Let’s collaborate
                </p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                  Ready to build something great together?
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  I’m available for freelance projects, contract work, and new development opportunities.
                  Use the contact form or email below to start the conversation.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-700 bg-slate-900/90 px-5 py-4 text-center text-sm text-slate-300 shadow-xl shadow-slate-950/50 sm:w-[240px]">
                <p className="font-semibold text-white">Fast response</p>
                <p className="mt-2">Typical reply in less than 24 hours.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/10 sm:p-10">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold">Contact details</h2>
              <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
                Prefer email? Send a message directly, or use the contact form to provide project details.
                I’m happy to discuss timelines, scope, and next steps.
              </p>
            </div>
            <div className="mt-8 space-y-6">
              <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-950">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">Email</p>
                <a href="mailto:hello@example.com" className="mt-3 block text-lg font-medium text-slate-900 transition hover:text-slate-600 dark:text-slate-100 dark:hover:text-slate-300">
                 chigozirim2000@mail.com
                </a>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-950">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">
                  Social
                </p>
                <ul className="mt-3 space-y-3 text-base leading-7 text-slate-700 dark:text-slate-300">
                  <li>
                    <a href="https://github.com/Kingchigozirim" target="_blank" rel="noreferrer" className="transition hover:text-slate-900 dark:hover:text-slate-100">
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/chika-joshua-360418385" target="_blank" rel="noreferrer" className="transition hover:text-slate-900 dark:hover:text-slate-100">
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/10 sm:p-10">
            <h2 className="text-3xl font-semibold">Send a message</h2>
            <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
              Share your project details below and I’ll reply with a plan tailored to your goals.
            </p>
            <form className="mt-8 space-y-5">
              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Name</span>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-cyan-400 dark:focus:ring-cyan-500/20"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-cyan-400 dark:focus:ring-cyan-500/20"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</span>
                <textarea
                  rows={6}
                  placeholder="Tell me about your project"
                  className="mt-3 w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-cyan-400 dark:focus:ring-cyan-500/20"
                />
              </label>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
              >
                Send message
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
