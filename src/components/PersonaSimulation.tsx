import { motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, Target, Users, Workflow, type LucideIcon } from 'lucide-react';
import type { GoalItem, PainPoint, PersonaOverview, SimulationMetric } from '../data/personaKimYoungJae';
import { kimYoungJaeMetrics, kimYoungJaeOverview } from '../data/personaKimYoungJae';

const iconMap: Record<string, LucideIcon> = {
  AlertTriangle,
  Target,
  Users,
  Workflow,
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
        <span className="pb-0.5 text-xs text-care-ink/50">/</span>
        <span className="text-lg font-bold text-care-blue">{metric.after}</span>
      </div>
      <div className="mt-2 inline-flex rounded-full bg-care-sky/15 px-2.5 py-1 text-xs font-semibold text-care-blue ring-1 ring-care-sky/30">
        {change}
      </div>
      <p className="mt-2 text-xs leading-5 text-care-ink/60">{metric.note}</p>
    </div>
  );
}

function SectionHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-4 max-w-3xl">
      <h3 className="text-lg font-bold text-care-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-care-ink/70">{description}</p>
    </div>
  );
}

function CardList<T extends { title: string; description: string; impact?: string }>({
  items,
  icon,
}: {
  items: T[];
  icon: LucideIcon;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = icon;

  return (
    <motion.div
      className="grid gap-4 md:grid-cols-3"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        show: { transition: reduceMotion ? { duration: 0 } : { staggerChildren: 0.08 } },
      }}
    >
      {items.map((item) => (
        <motion.div
          key={item.title}
          variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.35 }}
          className="rounded-2xl border border-care-line/80 bg-care-sky/5 p-5"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-care-blue text-white shadow-sm">
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h4 className="text-base font-semibold text-care-ink">{item.title}</h4>
              <p className="mt-1 text-sm leading-6 text-care-ink/70">{item.description}</p>
              {item.impact ? (
                <span className="mt-3 inline-flex rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-care-blue ring-1 ring-care-sky/30">
                  {item.impact}
                </span>
              ) : null}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export interface PersonaSimulationProps {
  overview?: PersonaOverview;
  metrics?: SimulationMetric[];
}

export function PersonaSimulation({
  overview = kimYoungJaeOverview,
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
            {overview.summary}
          </h2>
          <p className="mt-3 text-sm leading-7 text-care-ink/70 sm:text-base">
            시간별 감정보다, 실제 현장에서 반복되는 고충과 그에 따른 니즈·목표가 한눈에 보이도록 정리했습니다.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>

        <div className="mt-8">
          <SectionHeader
            title="주요 고충"
            description="김민정 간호사가 실제로 겪는 반복 업무와 스트레스 요인을 정리했습니다."
          />
          <CardList items={overview.painPoints} icon={AlertTriangle} />
        </div>

        <div className="mt-8">
          <SectionHeader
            title="니즈 및 목표"
            description="고충을 줄이기 위해 김민정이 바라는 변화와 시스템에 기대하는 역할입니다."
          />
          <CardList items={overview.goals} icon={Target} />
        </div>
      </div>
    </section>
  );
}

export default PersonaSimulation;
