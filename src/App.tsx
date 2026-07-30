import PersonaSimulation from './components/PersonaSimulation';

export default function App() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(219,234,254,0.7),_transparent_38%),linear-gradient(180deg,_#f7fbff_0%,_#ffffff_60%,_#eef6ff_100%)] text-care-ink">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-care-line bg-white/80 px-6 py-8 shadow-soft backdrop-blur sm:px-8 sm:py-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.14),_transparent_32%),radial-gradient(circle_at_bottom_left,_rgba(125,211,252,0.2),_transparent_28%)]" />
          <div className="relative max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-care-blue">CAREMAP DEMO</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              병원 방문 타임라인을 한눈에 보는 화면
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-care-ink/70 sm:text-base">
              실제 일정 기준으로 검사 간 공백, 대기 장소, 진료, 수납, 귀가 흐름을 정리했습니다.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full bg-care-sky/20 px-3 py-1.5 text-care-blue ring-1 ring-care-sky/40">실제 타임라인 반영</span>
              <span className="rounded-full bg-white px-3 py-1.5 text-care-ink ring-1 ring-care-line">문의 3회 → 0회</span>
              <span className="rounded-full bg-white px-3 py-1.5 text-care-ink ring-1 ring-care-line">대기 공백 55분 표시</span>
            </div>
          </div>
        </header>

        <div className="mt-6">
          <PersonaSimulation />
        </div>

        <footer className="py-8 text-center text-xs text-care-ink/50">
          CareMap persona simulation demo
        </footer>
      </div>
    </main>
  );
}
