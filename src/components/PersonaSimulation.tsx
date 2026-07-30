import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Armchair,
  BellRing,
  ClipboardList,
  Clock3,
  Droplets,
  HelpCircle,
  Home,
  Map,
  MapPinOff,
  Navigation,
  Receipt,
  Route,
  ScanLine,
  Soup,
  Stethoscope,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import type { PersonaTimeline, SimulationMetric, TimelineStep } from '../data/personaKimYoungJae';
import { kimYoungJaeAfterTimeline, kimYoungJaeBeforeTimeline, kimYoungJaeMetrics } from '../data/personaKimYoungJae';

const iconMap: Record<string, LucideIcon> = {
  Activity,
  Armchair,
  BellRing,
  ClipboardList,
  Clock3,
  Droplets,
  HelpCircle,
  Home,
  Map,
  MapPinOff,
  Navigation,
  Receipt,
  Route,
  ScanLine,
  Soup,
  Stethoscope,
  UtensilsCrossed,
};

const emotionStyles: Record<TimelineStep['emotion'], { pill: string; dot: string; emoji: string }> = {
  불안: { pill: 'bg-orange-50 text-orange-700 ring-orange-200', dot: 'bg-orange-400', emoji: '⚠' },
  혼란: { pill: 'bg-slate-100 text-slate-700 ring-slate-200', dot: 'bg-slate-400', emoji: '…' },
  번잡: { pill: 'bg-zinc-100 text-zinc-700 ring-zinc-200', dot: 'bg-zinc-400', emoji: '↯' },
  경고: { pill: 'bg-amber-50 text-amber-700 ring-amber-200', dot: 'bg-amber-400', emoji: '!' },
  지침: { pill: 'bg-rose-50 text-rose-700 ring-rose-200', dot: 'bg-rose-400', emoji: '⋯' },
  안도: { pill: 'bg-care-sky/20 text-care-blue ring-care-sky/40', dot: 'bg-care-blue', emoji: '✓' },
  여유: { pill: 'bg-sky-50 text-sky-700 ring-sky-200', dot: 'bg-sky-500', emoji: '◎' },
};

function formatPercent(beforeValue: number, afterValue: number, mode: SimulationMetric['changeMode']) {
  if (beforeValue === 0) {
    return mode === 'increase' && afterValue > 0 ? '+100%' : '0%';
  }

  const delta = ((afterValue - beforeValue) / beforeValue) * 100;
  const normalized = mode === 'decrease' ? -Math.abs(delta) : Math.abs(delta);
  const rounded = Math.abs(normalized) % 1 === 0 ? Math.abs(normalized).toFixed(0) : Math.abs(normalized).toFixed(1);
  return `${normalized >= 0 ? '+' : '-'}${rounded}%`;
}

function getMetricChange(metric: SimulationMetric) {
  if (typeof metric.beforeValue === 'number' && typeof metric.afterValue === 'number') {
    return formatPercent(metric.beforeValue, metric.afterValue, metric.changeMode);
  }

  return metric.changeMode === 'decrease' ? '감소' : '증가';
}

function MetricCard({ metric }: { metric: SimulationMetric }) {
  const change = getMetricChange(metric);

  return (
    <div className="rounded-2xl border border-care-line bg-white/90 p-4 shadow-soft backdrop-blur">
      <div className="text-sm font-semibold text-care-ink">{metric.label}</div>
      <div className="mt-3 flex items-end gap-2">
        <span className="text-lg font-bold text-orange-500">{metric.before}</span>
        <span className="pb-0.5 text-xs text-care-ink/50">→</span>
        <span className="text-lg font-bold text-care-blue">{metric.after}</span>
      </div>
      <div className="mt-2 inline-flex rounded-full bg-care-sky/15 px-2.5 py-1 text-xs font-semibold text-care-blue ring-1 ring-care-sky/30">
        {change}
      </div>
      <p className="mt-2 text-xs leading-5 text-care-ink/60">{metric.note}</p>
    </div>
  );
}

function TimelinePanel({ timeline }: { timeline: PersonaTimeline }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="rounded-3xl border border-care-line bg-white/90 p-5 shadow-soft">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <div className={`inline-flex rounded-full bg-gradient-to-r ${timeline.accent} px-3 py-1 text-xs font-semibold text-white shadow-sm`}>
            {timeline.label}
          </div>
          <h3 className="mt-3 text-lg font-bold text-care-ink">{timeline.summary}</h3>
        </div>
        <div className="rounded-2xl bg-care-sky/10 px-3 py-2 text-right">
          <div className="text-[10px] uppercase tracking-[0.24em] text-care-blue/70">문의 횟수</div>
          <div className="text-xl font-bold text-care-blue">{timeline.id === 'before' ? '3회' : '0회'}</div>
        </div>
      </div>

      <motion.div
        className="relative space-y-5 pl-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          show: {
            transition: reduceMotion ? { duration: 0 } : { staggerChildren: 0.11, delayChildren: 0.08 },
          },
        }}
      >
        <div className="absolute left-5 top-2 bottom-2 w-px bg-care-line" />
        {timeline.steps.map((step) => {
          const Icon = iconMap[step.icon] ?? HelpCircle;
          const emotion = emotionStyles[step.emotion];

          return (
            <motion.div
              key={`${timeline.id}-${step.time}-${step.title}`}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0 },
              }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: 'easeOut' }}
              className="relative flex gap-4 rounded-2xl border border-care-line/80 bg-care-sky/5 p-4"
            >
              <div className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${emotion.dot} text-white shadow-sm`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-care-blue">{step.time}</span>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${emotion.pill}`}>
                    <span>{emotion.emoji}</span>
                    <span>{step.emotion}</span>
                  </span>
                  {typeof step.seatGainMinutes === 'number' && step.seatGainMinutes > 0 ? (
                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      대기 +{step.seatGainMinutes}분
                    </span>
                  ) : null}
                </div>
                <h4 className="mt-1 text-base font-semibold text-care-ink">{step.title}</h4>
                <p className="mt-1 text-sm leading-6 text-care-ink/70">{step.description}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

export interface PersonaSimulationProps {
  beforeTimeline?: PersonaTimeline;
  afterTimeline?: PersonaTimeline;
  metrics?: SimulationMetric[];
}

export function PersonaSimulation({
  beforeTimeline = kimYoungJaeBeforeTimeline,
  afterTimeline = kimYoungJaeAfterTimeline,
  metrics = kimYoungJaeMetrics,
}: PersonaSimulationProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-care-line bg-white/85 px-4 py-6 shadow-soft backdrop-blur sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-care-blue/10 via-transparent to-care-sky/25" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-6 max-w-3xl">
          <div className="inline-flex rounded-full border border-care-line bg-white px-3 py-1 text-xs font-semibold tracking-[0.18em] text-care-blue">
            PERSONA SIMULATION
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-care-ink sm:text-3xl">
            병원 동선을 타임라인으로 정리한 화면
          </h2>
          <p className="mt-3 text-sm leading-7 text-care-ink/70 sm:text-base">
            사용자가 준 실제 일정 기준으로 검사, 대기, 진료, 수납, 귀가 흐름을 보기 쉽게 맞췄습니다.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <TimelinePanel timeline={beforeTimeline} />
          <TimelinePanel timeline={afterTimeline} />
        </div>
      </div>
    </section>
  );
}

export default PersonaSimulation;
