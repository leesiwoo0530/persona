export interface SimulationMetric {
  label: string;
  before: string;
  after: string;
  beforeValue?: number;
  afterValue?: number;
  unit?: string;
  changeMode: 'decrease' | 'increase';
  note: string;
}

export interface PainPoint {
  title: string;
  description: string;
  impact: string;
}

export interface GoalItem {
  title: string;
  description: string;
}

export interface PersonaOverview {
  id: string;
  label: string;
  accent: string;
  summary: string;
  painPoints: PainPoint[];
  goals: GoalItem[];
}

export const kimYoungJaeMetrics: SimulationMetric[] = [
  {
    label: '반복 문의 횟수',
    before: '수십 회',
    after: '0회',
    beforeValue: 30,
    afterValue: 0,
    unit: '회',
    changeMode: 'decrease',
    note: '길안내 시스템이 환자와 보호자의 질문을 대신 처리해 간호사가 반복 응대에서 벗어납니다.',
  },
  {
    label: '업무 흐름 단절',
    before: '잦음',
    after: '드묾',
    changeMode: 'decrease',
    note: '간호 본업을 수행하는 중에 중간에 끊기는 상황이 줄어듭니다.',
  },
  {
    label: '안내 불확실성',
    before: '높음',
    after: '낮음',
    changeMode: 'decrease',
    note: '병원 구조가 자주 바뀌어도 최신 동선과 위치를 바로 안내할 수 있습니다.',
  },
  {
    label: '환자/보호자 만족도',
    before: '보통',
    after: '높음',
    changeMode: 'increase',
    note: '헤매는 시간이 줄어들어 쉬는 공간을 더 빨리 찾고, 응대 경험도 좋아집니다.',
  },
];

export const kimYoungJaeOverview: PersonaOverview = {
  id: 'kim-minjeong',
  label: '김민정',
  accent: 'from-sky-400 to-blue-600',
  summary: '병동에서 반복 안내와 공간 혼란을 동시에 겪는 10년차 간호사',
  painPoints: [
    {
      title: '반복되는 단순 안내로 인한 업무 방해',
      description: '휴게실, 화장실, 쉼터 위치를 하루에도 수십 번 안내해야 해서 간호 본업이 자주 끊깁니다.',
      impact: '업무 집중도 저하',
    },
    {
      title: '정보 부재와 공간 변화의 혼란',
      description: '병원 내부 구조가 자주 바뀌어 본인도 정확한 동선을 실시간으로 파악하기 어렵습니다.',
      impact: '안내 정확도 불안',
    },
    {
      title: '감정적 소모',
      description: '성심껏 안내하고 싶어도 당황하거나, 환자가 다시 헤매는 모습을 보면 피로가 쌓입니다.',
      impact: '스트레스 누적',
    },
  ],
  goals: [
    {
      title: '업무 집중도 회복',
      description: '길 찾기나 휴게실 위치 안내를 시스템이 대신 처리해 간호사가 본업에 집중하고 싶습니다.',
    },
    {
      title: '환자/보호자 만족도 향상',
      description: '지방에서 올라온 보호자도 헤매지 않고 편안하게 쉴 수 있는 공간을 빠르게 찾게 하고 싶습니다.',
    },
    {
      title: '직원 스트레스 감소',
      description: '불필요한 반복 응대를 줄여 의료진이 환자 케어에 온전히 집중할 수 있기를 바랍니다.',
    },
  ],
};
