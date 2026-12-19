import type { Locale } from './site.ts'

export interface Profile {
  name: string
  role: string
  focus: string
  intro: string
  title: string
  description: string
  education: string
  experience: { role: string; context: string; points: string[] }[]
  skills: [string, string][]
  bio: string
  about: [string, string][]
  other: [string, string][]
  contact: string
}

export const profile: Record<Locale, Profile> = {
  en: {
    name: 'Veronika Glebova',
    role: 'IT Project Manager',
    focus: 'HealthTech · B2B SaaS · Software delivery',
    title: 'Veronika Glebova | IT Project Manager · HealthTech & SaaS',
    description:
      'IT Project Manager at the intersection of software delivery and QA. Explore Veronika Glebova’s work on TheraNest at Paralect, team leadership and client projects.',
    intro:
      'At Paralect, I led delivery for TheraNest, a platform for US mental health practices. I’ve managed a team of around 15 and bring 3+ years in project management and five years in QA.',
    education: 'Belarusian State University of Informatics and Radioelectronics (BSUIR), 2008–2013.',
    experience: [
      {
        role: 'Project Manager',
        context: 'Paralect',
        points: [
          'Managed client projects for 3+ years, including TheraNest, an electronic health record (EHR) and practice management platform for US therapists.',
          'Worked directly with clients on requirements, scope and timelines. Presented new features, answered questions and maintained project documentation in English.',
          'Led a team of around 15 people. Helped hire and onboard new colleagues as the client funded additional positions, and supported their career development.',
          'Estimated prospective projects, joined presales discussions and interviewed project managers and QA engineers.',
        ],
      },
      {
        role: 'Software Quality Assurance',
        context: 'About 5 years in QA',
        points: [
          'Tested software before moving into project management. I now use examples and edge cases to clarify requirements with clients.',
          'Brought that experience into a company-wide initiative to standardize how project teams document testing.',
        ],
      },
    ],
    skills: [
      [
        'Project delivery',
        'Software development, requirements gathering, scope management, project estimation, scheduling',
      ],
      [
        'Client communication',
        'Stakeholder management, feature demos, English-language documentation, presales',
      ],
      [
        'Team leadership',
        'PM and QA interviews, hiring, onboarding, probation reviews, career development',
      ],
      ['Quality assurance', 'Software testing, QA processes, test documentation standards'],
      ['Products and markets', 'Healthcare IT, behavioral health, EHR, SaaS, B2B and B2C products'],
    ],
    bio: 'I moved into project management after about five years in QA. I still start feature discussions with a tester’s question: what should the person using this product be able to do?',
    about: [
      [
        'From testing to delivery',
        'A feature can pass every test and still be hard to use. My time in QA taught me to ask about the person on the other side of the screen. As a project manager, I bring those questions to the client while the scope is still open.',
      ],
      [
        'Working in English',
        'I worked with English-speaking clients and teams in a software services company with operations in Belarus and the US. I discussed requirements, challenged assumptions, presented new features and answered questions in English. We kept the project documentation in English as well.',
      ],
      [
        'The teams I want to join',
        'I’m interested in product teams where a project manager can stay close to customers, work through trade-offs with engineers and see how a release changes someone’s working day. My focus is on delivery leadership, particularly in healthcare and B2B software.',
      ],
    ],
    other: [
      [
        'Presales and estimation',
        'I helped estimate potential software projects and joined conversations with prospective clients before development began.',
      ],
      [
        'Marketing campaigns',
        'I worked with marketers to develop a marketing strategy and launch advertising campaigns.',
      ],
      [
        'Hiring across teams',
        'I interviewed both project managers and QA engineers, drawing on my experience in each role.',
      ],
    ],
    contact:
      'Hiring a Senior Project Manager or Delivery Manager? Tell me about the product, the team and the first problem you’d like me to tackle.',
  },
  ru: {
    name: 'Вероника Глебова',
    role: 'IT Project Manager',
    focus: 'HealthTech · B2B SaaS · Разработка ПО',
    title: 'Вероника Глебова | Менеджер IT-проектов · HealthTech и SaaS',
    description:
      'Портфолио Вероники Глебовой, менеджера IT-проектов. Разработка TheraNest в Paralect, управление командой, работа с заказчиками и опыт в QA.',
    intro:
      'В Paralect я отвечала за разработку TheraNest — сервиса для психотерапевтов в США. У меня больше трёх лет в управлении проектами, пять лет в QA и опыт руководства командой из 15 человек.',
    education:
      'Белорусский государственный университет информатики и радиоэлектроники (БГУИР), 2008–2013.',
    experience: [
      {
        role: 'Менеджер IT-проектов',
        context: 'Paralect',
        points: [
          'Более трёх лет вела клиентские проекты, включая TheraNest — систему электронных медкарт (EHR) и управления частной практикой в США.',
          'Согласовывала с заказчиками требования, объём работ и сроки. Проводила демо новых функций, отвечала на вопросы и вела документацию на английском.',
          'Вела команду из 15 человек. Заказчик оплачивал новые позиции. Участвовала в найме, адаптации и развитии сотрудников.',
          'Оценивала будущие проекты, участвовала в пресейле и проводила собеседования с менеджерами проектов и QA-инженерами.',
        ],
      },
      {
        role: 'Тестирование ПО',
        context: 'Около 5 лет в QA',
        points: [
          'Уточняю требования на примерах, включая пограничные случаи.',
          'Использовала опыт в QA, чтобы привести документацию по тестированию к единому стандарту для проектов компании.',
        ],
      },
    ],
    skills: [
      [
        'Управление разработкой',
        'Сбор требований, оценка трудозатрат, планирование сроков и управление объёмом работ',
      ],
      [
        'Работа с заказчиками',
        'Согласование решений, демо новых функций, документация на английском, пресейл',
      ],
      [
        'Управление командой',
        'Собеседования с PM и QA, найм, адаптация, оценка по итогам испытательного срока, развитие сотрудников',
      ],
      ['Обеспечение качества', 'Тестирование ПО, процессы QA, стандарты тестовой документации'],
      [
        'Продукты и рынки',
        'Медицинское ПО, психическое здоровье, электронные медкарты, SaaS, B2B и B2C',
      ],
    ],
    bio: 'В управление проектами я пришла после пяти лет в тестировании. Обсуждение новой функции до сих пор начинаю с вопроса из QA: какую задачу человек сможет решить с её помощью?',
    about: [
      [
        'От тестирования к управлению',
        'Функция может пройти все тесты и всё равно оказаться неудобной. В QA я привыкла смотреть на продукт глазами пользователя. Теперь обсуждаю его задачи с заказчиком, пока ещё можно изменить требования.',
      ],
      [
        'Работа на английском',
        'Я работала в компании с командами в Беларуси и США. На английском обсуждала с заказчиками требования, отстаивала позицию команды, показывала новые функции и отвечала на вопросы. Всю проектную документацию мы тоже вели на английском.',
      ],
      [
        'Какая команда мне интересна',
        'Мне близки продуктовые команды, где менеджер общается с клиентами, обсуждает с инженерами варианты реализации и видит, как после релиза меняется рабочий день пользователя. Особенно интересны медицинские сервисы и B2B-продукты.',
      ],
    ],
    other: [
      [
        'Пресейл и оценка проектов',
        'Ещё до старта разработки я участвовала в переговорах с потенциальными заказчиками и оценивала будущие проекты.',
      ],
      [
        'Маркетинг',
        'Вместе с маркетологами разрабатывала стратегию продвижения и запускала рекламные кампании.',
      ],
      [
        'Подбор сотрудников',
        'Проводила собеседования с менеджерами проектов и QA-инженерами. При оценке кандидатов опиралась на свой опыт в обеих ролях.',
      ],
    ],
    contact:
      'Ищете Senior Project Manager или Delivery Manager? Расскажите о продукте, команде и первой задаче, которую хотите мне доверить.',
  },
}
