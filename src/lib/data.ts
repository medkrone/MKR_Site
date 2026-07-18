export type Category = 'endoscopic' | 'surgical' | 'components' | 'oem' | 'rd' | 'line-optalis' | 'line-orvion';

export interface Product {
  id: string;
  name: string;
  category: Category;
  shortDescription: { ru: string; en: string };
  fullDescription: { ru: string; en: string };
  features: { ru: string[]; en: string[] };
  specifications: { ru: Record<string, string>; en: Record<string, string> };
  applications: { ru: string[]; en: string[] };
  imageUrl: string;
  pdfUrl?: string;
  nomenclature?: any[];
  extraSections?: { title: { ru: string; en: string }; content: { ru: string; en: string } }[];
}

export const CATEGORIES: { id: Category; label: { ru: string; en: string }; href: string }[] = [
  { id: 'endoscopic', label: { ru: 'Телескопы', en: 'Endoscopic Equipment' }, href: '/products/endoscopic' },
  { id: 'surgical', label: { ru: 'Хирургическое оборудование', en: 'Surgical Equipment' }, href: '/products/surgical' },
  { id: 'oem', label: { ru: 'OEM-решения', en: 'OEM Solutions' }, href: '/products/oem' },
  { id: 'rd', label: { ru: 'R&D-проекты', en: 'R&D Projects' }, href: '/products/rd' },
  { id: 'line-optalis', label: { ru: 'Линейка OPTALIS', en: 'OPTALIS Line' }, href: '/products?cat=line-optalis' },
  { id: 'line-orvion', label: { ru: 'Линейка ORVION', en: 'ORVION Line' }, href: '/products?cat=line-orvion' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'laparoscopes-all-series',
    name: 'Лапароскопы серии HD · 4KU · 4KC',
    category: 'endoscopic',
    shortDescription: {
      ru: 'Высокоточные жёсткие эндоскопы для минимально инвазивной хирургии.',
      en: 'High-precision rigid endoscopes for minimally invasive surgery.'
    },
    fullDescription: {
      ru: 'Лапароскопы Медкрона — это высокоточные жёсткие эндоскопы, разработанные для минимально инвазивной хирургии. Приборы обеспечивают исключительную чёткость изображения и точную цветопередачу, что критически важно при проведении сложных лапароскопических операций.\n\nВ основе конструкции — инновационная оптическая система на базе высокоточных цилиндрических линз с многослойным просветляющим покрытием. Оптически оптимизированная архитектура повышает разрешение и обеспечивает реалистичное воспроизведение цвета для точной клинической картины.\n\nЛинейка включает три серии: HD (5 мм), 4KU (5,5 мм и 10 мм) и 4KC (10 мм) — с различными углами обзора 0° и 30°, что позволяет подобрать оптимальный инструмент для каждой операции.',
      en: 'MEDKRONE laparoscopes are high-precision rigid endoscopes designed for minimally invasive surgery. These instruments provide exceptional image clarity and accurate color reproduction.'
    },
    features: {
      ru: [
        'Стержневая линзовая система с цилиндрическими линзами',
        'Корпус из нержавеющей стали немецкого производства',
        'Герметичность подтверждена гелиевым тестом',
        'Защита оптики сапфировым стеклом',
        'Совместимость с автоклавированием (134°C)',
        'Соответствие ISO 13485'
      ],
      en: [
        'Rod lens system with cylindrical lenses',
        'Body made of high-quality stainless steel (Germany)',
        'Hermeticity confirmed by helium leak test',
        'Optics protected by sapphire glass',
        'Fully compatible with autoclaving (134°C)',
        'ISO 13485 compliance'
      ]
    },
    specifications: {
      ru: {
        'Оптика': 'Цилиндрические линзы',
        'Корпус': 'Нержавеющая сталь / Лазерная сварка',
        'Стерилизация': 'Автоклав 134°C (до 500 циклов)',
        'Тестирование': 'Гелиевый детектор утечек'
      },
      en: {
        'Optics': 'Cylindrical Lenses',
        'Body': 'Stainless Steel / Laser Welded',
        'Sterilization': 'Autoclave 134°C (up to 500 cycles)',
        'Testing': 'Helium Leak Detection'
      }
    },
    applications: {
      ru: ['Общая хирургия', 'Гинекология', 'Урология', 'Педиатрия'],
      en: ['General Surgery', 'Gynecology', 'Urology', 'Pediatrics']
    },
    imageUrl: '/images/laparoscope.jpg',
    pdfUrl: '/docs/laparoscope-specs.pdf',
    nomenclature: [
      { name: 'Лапароскоп HD 5мм прямой', diameter: '5 мм', length: '305 мм', angle: '0°', fov: '68°', series: 'HD', ref: 'LP-HD-0500' },
      { name: 'Лапароскоп HD 5мм угловой', diameter: '5 мм', length: '305 мм', angle: '30°', fov: '68°', series: 'HD', ref: 'LP-HD-0530' },
      { name: 'Лапароскоп 4KU 5,5мм прямой NIR', diameter: '5,5 мм', length: '305 мм', angle: '0°', fov: '72°', series: '4KU', ref: 'LP-4KU-5500' },
      { name: 'Лапароскоп 4KU 5,5мм угловой NIR', diameter: '5,5 мм', length: '305 мм', angle: '30°', fov: '72°', series: '4KU', ref: 'LP-4KU-5530' },
      { name: 'Лапароскоп 4KU 10мм прямой', diameter: '10 мм', length: '325 мм', angle: '0°', fov: '80°', series: '4KU', ref: 'LP-4KU-1000' },
      { name: 'Лапароскоп 4KU 10мм угловой', diameter: '10 мм', length: '325 мм', angle: '30°', fov: '80°', series: '4KU', ref: 'LP-4KU-1030' },
      { name: 'Лапароскоп 4KC 10мм прямой', diameter: '10 мм', length: '327 мм', angle: '0°', fov: '73°', series: '4KC', ref: 'LP-4KC-1000' },
      { name: 'Лапароскоп 4KC 10мм угловой', diameter: '10 мм', length: '327 мм', angle: '30°', fov: '73°', series: '4KC', ref: 'LP-4KC-1030' }
    ],
    extraSections: [
      {
        title: { ru: 'Цветовая кодировка углов обзора', en: 'Color Coding for Viewing Angles' },
        content: { 
          ru: 'Зелёный: 0° — прямой обзор\nБелый: 12° — слегка отклонённый\nКрасный: 30° — наклонный\nЖёлтый: 70° — боковой обзор',
          en: 'Green: 0° — direct\nWhite: 12° — slightly angled\nRed: 30° — angled\nYellow: 70° — side view'
        }
      },
      {
        title: { ru: 'Адаптеры световода', en: 'Light Guide Adapters' },
        content: {
          ru: 'Лапароскопы поставляются с адаптерами для подключения к основным типам источников света: ACMI, WOLF, STORZ / OLYMPUS.',
          en: 'Laparoscopes come with adapters for major light sources: ACMI, WOLF, STORZ / OLYMPUS.'
        }
      }
    ]
  },
  {
    id: 'surgical-light-led',
    name: 'Хирургический светодиодный осветитель',
    category: 'surgical',
    shortDescription: {
      ru: 'Мощный и стабильный источник света для эндоскопических операций.',
      en: 'Powerful and stable light source for endoscopic surgery.'
    },
    fullDescription: {
      ru: 'Профессиональный LED-осветитель Медкрона обеспечивает цветовую температуру, максимально приближенную к естественному солнечному свету.',
      en: 'Medkrone professional LED illuminator provides a color temperature as close as possible to natural sunlight.'
    },
    features: {
      ru: ['Срок службы LED до 50 000 часов', 'Низкое тепловыделение', 'Плавная регулировка яркости'],
      en: ['LED lifespan up to 50,000 hours', 'Low heat emission', 'Smooth brightness adjustment']
    },
    specifications: {
      ru: { 'Мощность': '150 Вт', 'Тип': 'LED' },
      en: { 'Power': '150W', 'Type': 'LED' }
    },
    applications: {
      ru: ['Все виды лапароскопии', 'Артроскопия'],
      en: ['All types of laparoscopy', 'Arthroscopy']
    },
    imageUrl: 'https://picsum.photos/seed/light/800/600'
  },
  {
    id: 'optalis-full-hd',
    name: 'Видеосистема OPTALIS Full HD',
    category: 'line-optalis',
    shortDescription: {
      ru: 'Базовая видеосистема для широкого спектра задач.',
      en: 'Basic video system for a wide range of tasks.'
    },
    fullDescription: {
      ru: 'Система OPTALIS обеспечивает качественную визуализацию в формате FullHD и стабильную работу.',
      en: 'The OPTALIS system provides high-quality FullHD visualization.'
    },
    features: {
      ru: ['Разрешение Full HD', 'Реалистичная цветопередача'],
      en: ['Full HD resolution', 'Realistic color reproduction']
    },
    specifications: {
      ru: { 'Разрешение': '1920x1080' },
      en: { 'Resolution': '1920x1080' }
    },
    applications: {
      ru: ['Лапароскопия', 'Гистероскопия'],
      en: ['Laparoscopy', 'Hysteroscopy']
    },
    imageUrl: 'https://picsum.photos/seed/optalis/800/600'
  },
  {
    id: 'orvion-4k-icg',
    name: 'Экспертная 4K система ORVION',
    category: 'line-orvion',
    shortDescription: {
      ru: 'Расширенная линейка экспертного класса с поддержкой ICG.',
      en: 'Expert-class extended line with ICG support.'
    },
    fullDescription: {
      ru: 'Флагманская система ORVION включает 4K камеру и инновационный осветитель с функцией флуоресцентной навигации (ICG).',
      en: 'The flagship ORVION system includes a 4K camera and ICG navigation.'
    },
    features: {
      ru: ['Разрешение 4K UHD', 'Флуоресцентная навигация ICG'],
      en: ['4K UHD resolution', 'ICG fluorescence navigation']
    },
    specifications: {
      ru: { 'Разрешение': '3840x2160', 'Режим ICG': 'Встроенный' },
      en: { 'Resolution': '3840x2160', 'ICG Mode': 'Integrated' }
    },
    applications: {
      ru: ['Онкология', 'Сложная лапароскопия'],
      en: ['Oncology', 'Complex laparoscopy']
    },
    imageUrl: 'https://picsum.photos/seed/orvion/800/600'
  },
  {
    id: 'oem-eyepiece',
    name: 'Окуляр для эндоскопа (OEM)',
    category: 'oem',
    shortDescription: {
      ru: 'Индивидуальная разработка окуляров с масками под заказчика.',
      en: 'Custom development of eyepieces with customer-specific masks.'
    },
    fullDescription: {
      ru: 'Медкрона предлагает изготовление окуляров с индивидуальной маской под анатомические особенности хирурга и нанесение логотипа.',
      en: 'Medkrone offers the manufacture of eyepieces with an individual mask and logo application.'
    },
    features: {
      ru: ['Индивидуальная маска', 'Нанесение логотипа', 'Высокая прочность'],
      en: ['Individual mask', 'Logo application', 'High durability']
    },
    specifications: {
      ru: { 'Материал': 'Титан / Нержавеющая сталь', 'Тип': 'OEM' },
      en: { 'Material': 'Titanium / Stainless Steel', 'Type': 'OEM' }
    },
    applications: {
      ru: ['Микрохирургия', 'Эндоскопия'],
      en: ['Microsurgery', 'Endoscopy']
    },
    imageUrl: 'https://picsum.photos/seed/oem-part/800/600'
  },
  {
    id: 'rd-insufflator',
    name: 'Интеллектуальный инсуффлятор (R&D)',
    category: 'rd',
    shortDescription: {
      ru: 'Инновационная разработка для автоматического поддержания давления.',
      en: 'Innovative development for automatic pressure maintenance.'
    },
    fullDescription: {
      ru: 'Прототип высокоскоростного инсуффлятора с интеллектуальной системой компенсации утечек и подогревом газа.',
      en: 'Prototype of a high-speed insufflator with an intelligent leak compensation system and gas heating.'
    },
    features: {
      ru: ['Интеллектуальный контроль', 'Подогрев газа', 'Высокая скорость потока'],
      en: ['Intelligent control', 'Gas heating', 'High flow rate']
    },
    specifications: {
      ru: { 'Макс. поток': '45 л/мин', 'Статус': 'Прототип' },
      en: { 'Max flow': '45 l/min', 'Status': 'Prototype' }
    },
    applications: {
      ru: ['Лапароскопия будущего'],
      en: ['Future laparoscopy']
    },
    imageUrl: 'https://picsum.photos/seed/rd-device/800/600'
  }
];
