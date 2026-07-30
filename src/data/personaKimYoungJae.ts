export type EmotionTag = '불안' | '혼란' | '번잡' | '경고' | '지침' | '안도' | '여유';

export interface TimelineStep {
  time: string;
  title: string;
  description: string;
  emotion: EmotionTag;
  icon: string;
  seatGainMinutes?: number;
}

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

export interface PersonaTimeline {
  id: string;
  label: string;
  accent: string;
  summary: string;
  steps: TimelineStep[];
}

export const kimYoungJaeMetrics: SimulationMetric[] = [
  {
    label: '안내 문의 횟수',
    before: '3회',
    after: '0회',
    beforeValue: 3,
    afterValue: 0,
    unit: '회',
    changeMode: 'decrease',
    note: '진료 동선과 대기 안내가 사전에 정리되면 현장 문의를 크게 줄일 수 있습니다.',
  },
  {
    label: '착석 대기 시간',
    before: '불확실',
    after: '안정',
    changeMode: 'increase',
    note: '대기 공간과 다음 검사 위치가 미리 안내되면 기다림의 스트레스가 줄어듭니다.',
  },
  {
    label: '불안 지속 시간',
    before: '과다',
    after: '줄어듦',
    changeMode: 'decrease',
    note: '안내가 정확해지면 불안이 머무는 구간이 눈에 띄게 줄어듭니다.',
  },
  {
    label: '목적지 안내 시간',
    before: '1시간 20분',
    after: '50분',
    beforeValue: 80,
    afterValue: 50,
    unit: '분',
    changeMode: 'decrease',
    note: '한 번에 목적지까지 안내되면 이동과 재문의에 쓰는 시간이 줄어듭니다.',
  },
  {
    label: '검사 사이 공백',
    before: '0분',
    after: '55분',
    beforeValue: 0,
    afterValue: 55,
    unit: '분',
    changeMode: 'increase',
    note: '검사 간 대기 시간은 생기지만, 어디서 기다릴지까지 함께 안내되면 훨씬 편해집니다.',
  },
];

export const kimYoungJaeBeforeTimeline: PersonaTimeline = {
  id: 'before',
  label: 'Before',
  accent: 'from-orange-400 to-amber-500',
  summary: '안내가 없어서 직접 물어봐야 했던 병원 동선',
  steps: [
    { time: '07:10', title: '수원 자택 출발', description: '금식 상태로 병원을 향해 이동을 시작합니다.', emotion: '불안', icon: 'Navigation' },
    { time: '08:30', title: '본관 도착 후 별관 이동', description: '이동 중에 두 번 문의했지만 원하는 안내를 바로 얻지 못합니다.', emotion: '혼란', icon: 'HelpCircle' },
    { time: '08:50', title: '별관 B2 검사접수', description: '7번 위치에서 검사를 접수하고 다음 순서를 기다립니다.', emotion: '불안', icon: 'ClipboardList' },
    { time: '09:05', title: '채혈', description: '첫 검사를 마치고 다음 일정까지 다시 이동해야 합니다.', emotion: '혼란', icon: 'Droplets' },
    { time: '09:20', title: '다음 검사 대기', description: '55분 공백이 생겼지만 어디서 기다려야 할지 알기 어렵습니다.', emotion: '불안', icon: 'Clock3' },
    { time: '09:25', title: '9번 대기공간 착석', description: '호명을 놓칠까봐 자리를 쉽게 뜨지 못하고 계속 머뭅니다.', emotion: '지침', icon: 'BellRing' },
    { time: '10:15', title: '심전도', description: '검사 진행 상황을 확인하며 다음 장소로 이어집니다.', emotion: '혼란', icon: 'Activity' },
    { time: '10:35', title: '심장초음파실 문의', description: '검사실 위치를 다시 찾지 못해 안내데스크에 세 번째로 문의합니다.', emotion: '번잡', icon: 'MapPinOff' },
    { time: '11:00', title: '심장초음파', description: '드디어 검사에 들어가지만 이동 과정의 피로는 그대로 남아 있습니다.', emotion: '혼란', icon: 'ScanLine' },
    { time: '11:40', title: '오후 진료 전 대기', description: '2시간 공백이 남아 식사와 휴식 계획을 스스로 알아봐야 합니다.', emotion: '경고', icon: 'Soup' },
    { time: '13:50', title: '외래 진료', description: '짧은 진료만 진행되고 바로 다음 단계로 넘어갑니다.', emotion: '혼란', icon: 'Stethoscope' },
    { time: '14:30', title: '수납 / 처방전 수령', description: '마지막 처방과 수납을 확인한 뒤 마무리 절차를 진행합니다.', emotion: '지침', icon: 'Receipt' },
    { time: '16:10', title: '귀가', description: '총 체류 5시간 40분 만에 병원을 나와 귀가합니다.', emotion: '혼란', icon: 'Home' },
  ],
};

export const kimYoungJaeAfterTimeline: PersonaTimeline = {
  id: 'after',
  label: 'After',
  accent: 'from-sky-400 to-blue-600',
  summary: '안내가 미리 보이는 병원 동선',
  steps: [
    { time: '07:10', title: '수원 자택 출발', description: '금식 상태와 예상 동선을 미리 확인하고 출발합니다.', emotion: '여유', icon: 'Navigation' },
    { time: '08:30', title: '본관 도착 후 별관 이동', description: '위치 안내가 보이니 이동 중 다시 묻지 않아도 됩니다.', emotion: '여유', icon: 'Route' },
    { time: '08:50', title: '별관 B2 검사접수', description: '7번 위치로 바로 연결되어 접수가 빠르게 진행됩니다.', emotion: '여유', icon: 'ClipboardList' },
    { time: '09:05', title: '채혈', description: '다음 검사 위치와 예상 대기 시간을 함께 확인합니다.', emotion: '안도', icon: 'Droplets' },
    { time: '09:20', title: '55분 공백 안내', description: '다음 검사가 55분 뒤라는 점과 대기 장소를 바로 안내받습니다.', emotion: '여유', icon: 'BellRing', seatGainMinutes: 55 },
    { time: '09:25', title: '대기공간 착석', description: '호명 시스템이 안내되어 잠깐 자리를 비워도 불안이 적습니다.', emotion: '여유', icon: 'Armchair', seatGainMinutes: 55 },
    { time: '10:15', title: '심전도', description: '검사 후 다음 단계가 자동으로 이어집니다.', emotion: '안도', icon: 'Activity' },
    { time: '10:35', title: '심장초음파실 이동', description: '안내데스크에 다시 묻지 않아도 위치를 바로 찾습니다.', emotion: '여유', icon: 'Map' },
    { time: '11:00', title: '심장초음파', description: '필요한 준비와 흐름이 미리 보여 추가 문의가 없습니다.', emotion: '여유', icon: 'ScanLine' },
    { time: '11:40', title: '점심 및 휴식 안내', description: '오후 진료 전 금식 해제와 식사 장소를 함께 안내받습니다.', emotion: '안도', icon: 'UtensilsCrossed' },
    { time: '13:50', title: '외래 진료', description: '예약 시간에 맞춰 짧고 매끄럽게 진료가 진행됩니다.', emotion: '안도', icon: 'Stethoscope' },
    { time: '14:30', title: '수납 / 처방전 수령', description: '마지막 절차까지 명확해져 곧바로 마무리됩니다.', emotion: '여유', icon: 'Receipt' },
    { time: '16:10', title: '귀가', description: '예상보다 덜 지치고 일정이 끝납니다.', emotion: '여유', icon: 'Home' },
  ],
};
