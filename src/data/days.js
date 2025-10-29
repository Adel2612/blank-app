const focusAreas = [
  {
    key: 'mindset',
    label: 'Мышление',
    color: '#6366f1',
    description: 'Развитие устойчивого мышления и эмоциональной гибкости.'
  },
  {
    key: 'body',
    label: 'Тело',
    color: '#f97316',
    description: 'Укрепление тела, выносливости и энергетического потенциала.'
  },
  {
    key: 'systems',
    label: 'Системы',
    color: '#10b981',
    description: 'Создание ежедневных систем и продуктивных привычек.'
  },
  {
    key: 'relationships',
    label: 'Связи',
    color: '#ec4899',
    description: 'Углубление отношений и работы в команде.'
  },
  {
    key: 'strategy',
    label: 'Стратегия',
    color: '#14b8a6',
    description: 'Стратегическое планирование, видение и цели.'
  }
];

const intensityCycle = ['фундамент', 'нагрузка', 'интеграция', 'рывок', 'восстановление'];

const challengeBlueprint = [
  {
    title: 'Ментальная перезагрузка',
    challenge: '30 минут глубокой визуализации и запись 3 триггеров, которые вызывают сопротивление.',
    practice: 'Утренняя запись мыслей и дыхание по квадрату 5 минут.',
    reflection: 'Как бы ты отреагировал(а), если бы не боялся(ась) ошибиться?'
  },
  {
    title: 'Дисциплина тела',
    challenge: '45 минут функциональной тренировки и холодный душ.',
    practice: 'Планирование питания и 3-минутная растяжка в течение дня.',
    reflection: 'Какие сигналы тела ты чаще всего игнорируешь?'
  },
  {
    title: 'Системность',
    challenge: 'Спроектируй свою утреннюю рутина v2.0 и протестируй её сегодня.',
    practice: 'Определи 3 ключевых триггера, которые запускают продуктивный день.',
    reflection: 'Что нужно автоматизировать, чтобы освободить внимание?'
  },
  {
    title: 'Сила окружения',
    challenge: 'Организуй честный разговор с человеком, который тянет тебя вверх.',
    practice: 'Сделай 2 признательности в адрес команды или близких.',
    reflection: 'Какое окружение приближает тебя к сильной версии себя?'
  },
  {
    title: 'Стратегический обзор',
    challenge: 'Сделай ревизию текущих проектов, выдели 2 рычаговых действия.',
    practice: 'Сформулируй «почему» на ближайшие 30 дней.',
    reflection: 'Какая цель сейчас достойна твоих 100%?'
  }
];

export const focusMap = Object.fromEntries(focusAreas.map((item) => [item.key, item]));

export const days = Array.from({ length: 75 }, (_, index) => {
  const base = challengeBlueprint[index % challengeBlueprint.length];
  const focus = focusAreas[index % focusAreas.length];
  const intensity = intensityCycle[index % intensityCycle.length];

  return {
    id: index + 1,
    title: `День ${index + 1}: ${base.title}`,
    challenge: base.challenge,
    practice: base.practice,
    reflection: base.reflection,
    focus: focus.key,
    focusLabel: focus.label,
    intensity,
    milestone: (index + 1) % 15 === 0,
    celebration: (index + 1) % 15 === 0
      ? 'Время зафиксировать победы, обновить цели и перезагрузить энергию.'
      : 'Отметь 1 победу дня и сделай micro-ретроспективу на 5 минут.'
  };
});
