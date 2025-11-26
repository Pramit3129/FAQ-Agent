import { Button } from '@/components/livekit/button';

function CallIcon() {
  return (
    <div className="relative flex size-16 items-center justify-center rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 text-white shadow-lg">
      <svg className="size-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
      <span className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10" />
    </div>
  );
}

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
}

const features = [
  {
    id: 'faq',
    title: 'Instant Answers',
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    description: 'Get quick answers about Uber for Business pricing, features, and integrations.',
  },
  {
    id: 'qualify',
    title: 'Smart Qualification',
    description: 'Natural conversation flow that gathers key information about your business needs.',
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    id: 'capture',
    title: 'Lead Capture',
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      </svg>
    ),
    description: 'Seamlessly collect contact details and requirements for personalized follow-up.',
  },
];

const faqExamples = [
  {
    question: 'What is Uber for Business?',
    category: 'General',
  },
  {
    question: 'How does billing work?',
    category: 'Pricing',
  },
  {
    question: 'What integrations are available?',
    category: 'Features',
  },
  {
    question: 'Is there a free tier?',
    category: 'Pricing',
  },
];

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  return (
    <div ref={ref} className="relative min-h-screen bg-slate-950 text-white">
      {/* Subtle gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-900/20 via-transparent to-slate-900/20" />

      <section className="relative mx-auto flex min-h-screen max-w-5xl flex-col gap-12 px-6 py-16 md:py-20">
        {/* Header */}
        <header className="flex flex-col items-center gap-8 text-center">
          <CallIcon />

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-4 py-1.5 text-xs font-medium text-slate-300">
              <span className="inline-flex size-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
              AI-Powered Sales Assistant
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Uber for Business
              <span className="block text-slate-400">SDR Assistant</span>
            </h1>

            <p className="mx-auto max-w-2xl text-lg text-slate-300">
              Your intelligent sales development representative. Ask questions, get instant answers,
              and let us help you discover how Uber for Business can transform your company's travel.
            </p>
          </div>

          <Button
            variant="primary"
            size="lg"
            onClick={onStartCall}
            className="group relative overflow-hidden border border-white/10 bg-white px-8 py-6 text-lg font-semibold text-slate-900 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <span className="relative z-10">{startButtonText}</span>
            <div className="absolute inset-0 -z-0 bg-gradient-to-r from-slate-100 to-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Button>
        </header>

        {/* Features Grid */}
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => (
            <article
              key={feature.id}
              className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-sm transition-all duration-300 hover:border-slate-700 hover:bg-slate-900/60"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 text-slate-300">{feature.icon}</div>
              <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{feature.description}</p>
            </article>
          ))}
        </div>

        {/* FAQ Examples */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/30 p-8 backdrop-blur-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Example Questions</p>
              <h2 className="mt-1 text-xl font-semibold text-white">What You Can Ask</h2>
            </div>
            <span className="rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1 text-xs text-slate-400">
              {faqExamples.length} samples
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {faqExamples.map((example, index) => (
              <div
                key={index}
                className="group flex items-start gap-3 rounded-xl border border-slate-800/50 bg-slate-950/30 p-4 transition-all duration-200 hover:border-slate-700 hover:bg-slate-950/50"
              >
                <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 text-xs font-medium text-slate-400">
                  ?
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-200">{example.question}</p>
                  <p className="mt-1 text-xs text-slate-500">{example.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="rounded-2xl border border-slate-800/50 bg-gradient-to-br from-slate-900/40 to-slate-950/40 p-6 backdrop-blur-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Powered by LiveKit Agents</p>
              <p className="text-sm text-slate-300">Real-time voice AI with natural conversation flow</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-full bg-emerald-400" />
                <span>Voice: Murf AI</span>
              </div>
              <span className="text-slate-700">•</span>
              <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-full bg-blue-400" />
                <span>LLM: Gemini 2.5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-500">
          Your conversation is private and secure. Lead information is stored locally for follow-up.
        </footer>
      </section>
    </div>
  );
};
