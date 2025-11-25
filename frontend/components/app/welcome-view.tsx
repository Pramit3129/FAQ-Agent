import { Button } from '@/components/livekit/button';

function WelcomeGlyph() {
  return (
    <div className="relative flex size-14 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/70 text-slate-100 shadow-inner">
      <span className="text-lg font-semibold">Tt</span>
      <span className="pointer-events-none absolute inset-0 rounded-2xl border border-white/5" />
    </div>
  );
}

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
}

const modes = [
  {
    id: 'learn',
    title: 'Learn',
    voice: 'Murf · Matthew',
    summary: 'Hear a short, structured explanation of the concept you pick.',
    emphasis: 'uses the curated summary from the course file',
  },
  {
    id: 'quiz',
    title: 'Quiz',
    voice: 'Murf · Alicia',
    summary: 'Answer lightweight comprehension checks to reinforce recall.',
    emphasis: 'pulls from the sample questions list',
  },
  {
    id: 'teach_back',
    title: 'Teach Back',
    voice: 'Murf · Ken',
    summary: 'Explain the idea in your own words, then get qualitative feedback.',
    emphasis: 'scores delivery + clarity in plain language',
  },
];

const demoConcepts = [
  {
    id: 'variables',
    title: 'Variables',
    summary: 'Variables store values so you can reuse or change them later.',
    sample: 'What is a variable and why is it useful?',
  },
  {
    id: 'loops',
    title: 'Loops',
    summary: 'Loops let you repeat an action multiple times without rewriting it.',
    sample: 'Explain the difference between a for loop and a while loop.',
  },
];

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  return (
    <div ref={ref} className="relative min-h-screen bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-10 flex justify-center opacity-30">
        <div className="h-px w-3/4 bg-linear-to-r from-transparent via-white/30 to-transparent" />
      </div>

      <section className="relative mx-auto flex min-h-screen max-w-4xl flex-col gap-10 px-6 py-12 md:py-16">
        <header className="flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
          <div className="flex items-center gap-4">
            <WelcomeGlyph />
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Teach the tutor</p>
              <h1 className="text-balance text-3xl font-semibold text-white sm:text-4xl">Coach Mode for Learners</h1>
              <p className="mt-2 text-sm text-slate-300">
                The agent explains, quizzes, then listens to you teach back—always ready to switch modes on request.
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 shadow-lg shadow-black/40">
            <span className="motion-safe:animate-pulse inline-flex size-2 rounded-full bg-emerald-400" />
            Live tutoring link is standing by
          </div>
        </header>

        <div className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 text-left shadow-2xl shadow-black/40 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-widest text-slate-400">How it flows</p>
            <p className="text-lg text-slate-200">
              Start in any mode, then say “switch to quiz” (or teach-back) whenever you need variety. Each flow reads from
              the shared content file so guidance stays consistent.
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={onStartCall}
              className="w-full border border-slate-300/20 bg-slate-100 text-slate-900 transition duration-300 ease-out hover:-translate-y-0.5"
            >
              {startButtonText}
            </Button>
          </div>

          <div className="grid gap-3">
            {modes.map((mode, index) => (
              <article
                key={mode.id}
                className="group flex flex-col gap-1 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 transition duration-300 ease-out hover:border-slate-200/40 hover:bg-slate-900"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span className="font-semibold uppercase tracking-widest text-slate-500">{mode.title}</span>
                  <span>{mode.voice}</span>
                </div>
                <p className="text-sm text-slate-200">{mode.summary}</p>
                <p className="text-xs text-slate-400">{mode.emphasis}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 text-sm text-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Content preview</p>
              <p className="text-base text-slate-200">Sourced from shared-data/day4_tutor_content.json</p>
            </div>
            <span className="rounded-full border border-slate-800 px-3 py-1 text-xs text-slate-400">2 starter topics</span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {demoConcepts.map((concept, index) => (
              <article
                key={concept.id}
                className="rounded-2xl border border-slate-800 bg-slate-950/40 px-4 py-4 transition duration-500 ease-out hover:-translate-y-0.5 hover:bg-slate-950"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>#{concept.id}</span>
                  <span>Sample prompt</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-white">{concept.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{concept.summary}</p>
                <p className="mt-3 text-xs text-slate-400">{concept.sample}</p>
              </article>
            ))}
          </div>
        </div>

        <footer className="text-center text-xs text-slate-500">
          Switch modes any time by telling the agent—your session will stay in sync with the same content source.
        </footer>
      </section>
    </div>
  );
};
