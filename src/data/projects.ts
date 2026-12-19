import { locales, pathFor, projectPath, type Locale } from './site.ts'

export interface Study {
  name: string
  title: string
  summary: string
  tags: string[]
  sections: [string, string][]
  milestones?: [string, string][]
}
export const projects = [
  {
    slug: 'theranest',
    width: 1400,
    height: 735,
    en: {
      name: 'TheraNest',
      title: 'TheraNest for mental health practices',
      summary:
        'I managed the Paralect team working on TheraNest, the EHR platform that became the foundation of Therapy Brands.',
      tags: ['HealthTech', 'B2B SaaS', 'EHR'],
      sections: [
        [
          'One appointment, several workflows',
          'A therapist needs to see the next appointment and document the session. A client wants to book or reschedule. The billing team needs the information to file an insurance claim. TheraNest brings those tasks into one practice management system.',
        ],
        [
          'My role at Paralect',
          'I managed the team working on TheraNest and coordinated delivery with the client. My responsibilities included clarifying requirements, agreeing on scope and timelines, and keeping the team and client informed when priorities changed.',
        ],
        [
          'How I discussed features',
          'I presented new functionality in English and answered questions from the client. My background in QA helped me explain features in terms of user actions and edge cases. A scheduling example is the difference between moving one appointment and changing every future appointment in a series.',
        ],
      ],
      milestones: [
        [
          '2013',
          'Founder Shegun Otulana brought an early prototype to Paralect. The team rebuilt the MVP from scratch and launched it in May. Paralect reports 100 paying business customers within seven months.',
        ],
        [
          '2017',
          'The acquisition of TheraNest formed the starting point for Therapy Brands. The group went on to complete 16 acquisitions in its first four years.',
        ],
        [
          '2021',
          'KKR acquired a majority stake in Therapy Brands in a deal worth over $1 billion, according to investor Greater Sum Ventures. The group is now called Ensora Health.',
        ],
      ],
    },
    ru: {
      name: 'TheraNest',
      title: 'TheraNest для клиник и частных практик',
      summary:
        'Руководила командой Paralect на проекте TheraNest. Эта система электронных медкарт для психотерапевтов стала основой группы Therapy Brands.',
      tags: ['HealthTech', 'B2B SaaS', 'EHR'],
      sections: [
        [
          'Один приём, несколько задач',
          'Психотерапевту нужно свериться с расписанием и описать итоги сеанса. Клиенту — записаться или перенести приём. Администратору — подготовить данные для страховой компании. В TheraNest эти задачи связаны в одной системе.',
        ],
        [
          'Моя роль в Paralect',
          'Я руководила командой разработки TheraNest и отвечала за взаимодействие с заказчиком. Уточняла требования, согласовывала объём работ и сроки, обсуждала с обеими сторонами изменения приоритетов.',
        ],
        [
          'Как я обсуждала новые функции',
          'Я проводила демонстрации на английском и отвечала на вопросы заказчика. Опыт в QA помогал объяснять поведение системы на конкретных ситуациях. Например, в расписании важно различать перенос одной встречи и изменение всех будущих встреч в серии.',
        ],
      ],
      milestones: [
        [
          '2013',
          'Основатель TheraNest Шегун Отулана (Shegun Otulana) обратился в Paralect с ранним прототипом. Команда заново разработала MVP и запустила его в мае. По данным Paralect, за семь месяцев у сервиса появилось 100 платящих B2B-клиентов.',
        ],
        [
          '2017',
          'С приобретения TheraNest началась история группы Therapy Brands. За первые четыре года группа провела 16 сделок по приобретению компаний.',
        ],
        [
          '2021',
          'KKR приобрела контрольный пакет Therapy Brands. По данным инвестора Greater Sum Ventures, сумма сделки превысила 1 млрд долларов. Сегодня группа называется Ensora Health.',
        ],
      ],
    },
  },
  {
    slug: 'delivery',
    width: 850,
    height: 850,
    en: {
      name: 'Growing a delivery team',
      title: 'Leading a team of around 15 people',
      summary:
        'I led a team of around 15. As the client funded new roles, I interviewed candidates, onboarded hires and supported their career development.',
      tags: ['Team leadership', 'Client management'],
      sections: [
        [
          'Keeping commitments clear',
          'My responsibilities covered both the client relationship and the people doing the work. I discussed requirements, agreed on scope and managed delivery dates. As the engagement grew, the client funded additional positions.',
        ],
        [
          'Hiring and onboarding',
          'I helped hire team members and supported them through probation. Beyond my own project I interviewed project managers and QA engineers. Having worked in both roles gave me a practical way to discuss the handoff between a client request and a testable feature.',
        ],
        [
          'Developing the team',
          'I also worked with colleagues on their career growth. In a team of around 15, one question I find particularly useful is which part of the next release someone is ready to own. It connects a development goal to a real piece of work.',
        ],
      ],
    },
    ru: {
      name: 'Рост команды',
      title: 'Управление командой из 15 человек',
      summary:
        'Управляла командой примерно из 15 человек. Когда заказчик выделил бюджет на расширение, участвовала в найме и помогала новичкам освоиться.',
      tags: ['Управление командой', 'Работа с клиентом'],
      sections: [
        [
          'Договорённости с заказчиком',
          'На мне были и общение с заказчиком, и работа с командой. Я уточняла требования, согласовывала объём работ и следила за сроками. По мере развития проекта заказчик финансировал новые позиции.',
        ],
        [
          'Найм и адаптация',
          'Я участвовала в подборе сотрудников и сопровождала новичков во время испытательного срока. За пределами своего проекта проводила собеседования с PM и QA. Опыт в обеих ролях помогал предметно обсуждать, как превратить запрос заказчика в задачу, результат которой можно проверить.',
        ],
        [
          'Профессиональное развитие',
          'В команде было около 15 человек. Я помогала коллегам планировать профессиональный рост. Один из полезных вопросов в таком разговоре — за какую часть следующего релиза человек готов отвечать самостоятельно. Так у карьерной цели появляется конкретная задача.',
        ],
      ],
    },
  },
  {
    slug: 'quality',
    width: 960,
    height: 640,
    en: {
      name: 'QA documentation',
      title: 'A shared standard for test documentation',
      summary:
        'I drew on five years of software testing to standardize how project teams documented QA work across the company.',
      tags: ['Quality assurance', 'Documentation'],
      sections: [
        [
          'A company-wide task',
          'Alongside client projects, I worked on the testing section of the company’s project documentation. My task was to bring structure and consistency to the way teams recorded their QA work.',
        ],
        [
          'What a useful standard should answer',
          'If a teammate picks up a feature tomorrow, can they tell what was expected, what was tested and what still needs a decision? These are the questions I use to judge whether documentation is useful.',
        ],
        [
          'How QA shapes my work as a PM',
          'When a requirement has more than one interpretation, I ask for a concrete example. In a feature demo, that same example gives the client and the team a common way to discuss what was delivered.',
        ],
      ],
    },
    ru: {
      name: 'Документация QA',
      title: 'Единый стандарт документации по тестированию',
      summary:
        'Опираясь на пять лет работы в QA, я привела документацию по тестированию к общей структуре для проектных команд компании.',
      tags: ['Качество ПО', 'Документация'],
      sections: [
        [
          'Задача на уровне компании',
          'Параллельно с клиентскими проектами я занималась разделом проектной документации, посвящённым тестированию. Нужно было договориться об общей структуре, по которой команды описывают работу QA.',
        ],
        [
          'Что важно сохранить',
          'Если завтра за функцию возьмётся другой специалист, сможет ли он понять, какого результата ждали, что уже проверили и какие вопросы ещё открыты? Для меня это главный критерий полезности документации.',
        ],
        [
          'Как опыт QA помогает в управлении',
          'Если требование можно понять по-разному, я прошу привести конкретный пример. Позже на демо по этому же примеру можно обсудить с заказчиком, соответствует ли реализованная функция его ожиданиям.',
        ],
      ],
    },
  },
] satisfies Array<{ slug: string; width: number; height: number } & Record<Locale, Study>>

export const pages = ['', 'projects', ...projects.map((p) => projectPath(p.slug)), 'about']
export const routes = locales.flatMap((lang) =>
  pages.map((page) => ({ lang, page, path: pathFor(lang, page) })),
)
export function studyFor(page: string) {
  return projects.find((p) => projectPath(p.slug) === page)
}
