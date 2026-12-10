import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  FileText,
  Layers,
  MessageSquareText,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';

const MODAL_CONTENT = {
  discover: {
    badge: 'Platform Overview',
    title: 'AI-powered sales intelligence',
    description:
      'Every conversation turned into structured insight—built for high-velocity revenue and product teams.',
    items: [
      {
        icon: BarChart3,
        label: 'Real-Time Call Analytics',
        detail: 'Track talk-to-listen ratios, buyer sentiment, and objection trends across every call.',
      },
      {
        icon: FileText,
        label: 'Instant Transcripts',
        detail: 'Speaker-attributed transcripts with searchable key moments in under two seconds.',
      },
      {
        icon: MessageSquareText,
        label: 'Actionable Summaries',
        detail: 'Automated deal briefs, next steps, and CRM field updates right after each meeting.',
      },
    ],
  },
  Features: {
    badge: 'Capabilities',
    title: 'Built for speed and clarity',
    description:
      'Minimal friction from live call capture to executive-ready summaries.',
    items: [
      {
        icon: Sparkles,
        label: 'Smart Deal Coaching',
        detail: 'Surface winning patterns and subtle risk signals before renewals slip.',
      },
      {
        icon: FileText,
        label: 'Multilingual Transcription',
        detail: 'High-accuracy capture across 30+ languages with custom domain vocabulary.',
      },
      {
        icon: BarChart3,
        label: 'Pipeline Pulse',
        detail: 'Live executive dashboard aggregating call momentum across your workspace.',
      },
    ],
  },
  Resources: {
    badge: 'Resources',
    title: 'Guides, benchmarks & API docs',
    description:
      'Everything your team needs to connect call streams and automate follow-ups.',
    items: [
      {
        icon: Layers,
        label: 'Integration Playbooks',
        detail: 'Connect Zoom, Google Meet, Slack, HubSpot, and Salesforce in minutes.',
      },
      {
        icon: FileText,
        label: 'Prompt & Summary Templates',
        detail: 'Tailor executive summaries for sales, customer success, and user research.',
      },
    ],
  },
  Community: {
    badge: 'Community',
    title: 'Join 14,000+ revenue operators',
    description:
      'Weekly office hours, shared workflows, and open templates from leading AI-native teams.',
    items: [
      {
        icon: Users,
        label: 'Operator Circle',
        detail: 'Compare call scoring rubrics and share automated playbooks with peers.',
      },
      {
        icon: MessageSquareText,
        label: 'Monthly Live Sessions',
        detail: 'Product deep-dives and Q&A directly with our founding engineering team.',
      },
    ],
  },
  Pricing: {
    badge: 'Pricing',
    title: 'Simple, transparent plans',
    description:
      'Start free with your team, then scale effortlessly as call volume grows.',
    items: [
      {
        icon: Sparkles,
        label: 'Starter — $0 / month',
        detail: 'Up to 15 analyzed calls per month, instant transcripts, and AI summaries.',
      },
      {
        icon: Zap,
        label: 'Pro — $29 / seat / month',
        detail: 'Unlimited call analytics, CRM sync, custom summary templates, and team dashboards.',
      },
    ],
  },
  'series-b': {
    badge: 'Announcement',
    title: 'Series B funding round was closed',
    description:
      'We raised $42M to expand real-time conversational intelligence, low-latency transcription, and automated revenue workflows worldwide.',
    items: [
      {
        icon: Zap,
        label: 'Next-Gen Inference Engine',
        detail: 'Sub-second call summaries and live coaching cues powered by custom models.',
      },
      {
        icon: BarChart3,
        label: 'Enterprise Scale',
        detail: 'SOC 2 Type II compliance, regional data residency, and workspace governance.',
      },
    ],
  },
};

/**
 * Minimalist glassmorphic dialog for interactive navigation, login, and onboarding flows.
 */
export function InteractiveModal({ modalType, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setEmail('');
    setPassword('');
    setSubmitted(false);
  }, [modalType]);

  useEffect(() => {
    if (!modalType) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalType, onClose]);

  if (!modalType) return null;

  const isAuthModal = modalType === 'get-started' || modalType === 'login';
  const infoContent = MODAL_CONTENT[modalType];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div className="relative z-10 w-full max-w-[460px] rounded-2xl border border-white/[0.1] bg-[#0D110F]/95 p-6 sm:p-7 text-[#F4F7F5] shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-2xl animate-scale-in">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-[#9AA49E] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CD693]"
        >
          <X className="h-4 w-4" />
        </button>

        {isAuthModal ? (
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5CD693]/25 bg-[#5CD693]/10 px-3 py-1 text-[11px] font-medium text-[#5CD693]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {modalType === 'login' ? 'Welcome back' : 'Start free workspace'}
            </span>

            <h2
              id="modal-title"
              className="mt-4 text-2xl font-normal tracking-[-0.02em] text-white"
            >
              {modalType === 'login' ? 'Sign in to your dashboard' : 'Create your AI workspace'}
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#9BA59F]">
              {modalType === 'login'
                ? 'Access live call analytics, searchable transcripts, and team summaries.'
                : 'Get started in under 60 seconds with automated call insights.'}
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#27BD6B]/30 bg-[#27BD6B]/10 p-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#27BD6B] text-[#05140C]">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[14px] font-medium text-white">
                      {modalType === 'login' ? 'Magic link sent' : 'Workspace invite ready'}
                    </p>
                    <p className="mt-1 text-[13px] text-[#A9B3AD]">
                      Check <span className="text-white">{email}</span> to continue into your
                      AI assistant dashboard.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                <div>
                  <label
                    htmlFor="work-email"
                    className="mb-1.5 block text-[12px] font-medium text-[#B8C2BC]"
                  >
                    Work email
                  </label>
                  <input
                    id="work-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[14px] text-white placeholder-[#6E7872] transition-colors focus:border-[#5CD693] focus:outline-none"
                  />
                </div>

                {modalType === 'login' && (
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-1.5 block text-[12px] font-medium text-[#B8C2BC]"
                    >
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[14px] text-white placeholder-[#6E7872] transition-colors focus:border-[#5CD693] focus:outline-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#27BD6B] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#05140C] transition-all duration-200 hover:bg-[#32CE78]"
                >
                  <span>{modalType === 'login' ? 'SIGN IN' : 'CONTINUE'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.25]" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        ) : infoContent ? (
          <div>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-[#5CD693]">
              {infoContent.badge}
            </span>

            <h2
              id="modal-title"
              className="mt-4 text-2xl font-normal tracking-[-0.02em] text-white"
            >
              {infoContent.title}
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#9BA59F]">
              {infoContent.description}
            </p>

            <div className="mt-5 space-y-3">
              {infoContent.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5CD693]/12 text-[#5CD693]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[13.5px] font-medium text-white">{item.label}</h3>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#96A09A]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
