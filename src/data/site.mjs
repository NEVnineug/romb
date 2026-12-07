// Global company data. All facts are taken from the original romb.company website.
export const site = {
  name: 'РОМБ',
  fullName: 'Проектно-будівельна компанія «РОМБ»',
  legalName: 'ТзОВ «РОМБ»',
  domain: 'https://romb.company',
  founded: 2007,
  tagline: 'Ми будуємо будинки, в яких хочеться жити',
  email: 'r_project-build@ukr.net',
  phones: [
    { label: '+38 073 808-88-81', href: 'tel:+380738088881' },
    { label: '+38 067 313-24-35', href: 'tel:+380673132435' },
  ],
  address: {
    legal: '79062, Україна, Львівська область, м. Львів, вул. Шевченка, 317',
    actual: '79062, Україна, м. Львів, вул. Шевченка, 317',
    postal: '79069, м. Львів, а/с 3471',
    short: 'м. Львів, вул. Шевченка, 317',
    street: 'вул. Шевченка, 317',
    city: 'Львів',
    postalCode: '79062',
    mapQuery: 'вул. Шевченка, 317, Львів',
  },
  hours: [
    { days: 'Пн–Пт', time: '8:30 – 17:00' },
  ],
  salesOffices: {
    'park-arena': {
      title: 'Відділ продажу ЖК «Парк Арена»',
      address: 'вул. Стрийська, 199 (навпроти стадіону «Арена Львів»)',
      phone: { label: '067 538 88 88', href: 'tel:+380675388888' },
      email: 'info.parkarena@gmail.com',
      hours: 'Пн–Пт: 10:00 – 19:00',
    },
    'royal-park': {
      title: 'Відділ продажу ЖК «Роял Парк» та Waldhausen',
      address: 'м. Дубляни, поворот з Київської траси',
      phone: { label: '(067) 008 00 02', href: 'tel:+380670080002' },
      email: 'royalparkdublyany@gmail.com',
      hours: 'Пн–Пт: 09:00 – 18:00',
    },
  },
  // Form handler: send.php is included in the site root (works on PHP hosting, like the current one).
  formEndpoint: 'send.php',
};

// Primary navigation (6 items) + utility links.
export const nav = [
  { key: 'about', label: 'Про компанію', href: 'about/' },
  { key: 'services', label: 'Послуги', href: 'services/' },
  { key: 'projects', label: 'Проекти', href: 'projects/' },
  { key: 'rent', label: 'Оренда техніки', href: 'rent/' },
  { key: 'news', label: 'Новини', href: 'news/' },
  { key: 'contacts', label: 'Контакти', href: 'contacts/' },
];

export const utilityNav = [
  { key: 'documents', label: 'Документи', href: 'documents/' },
  { key: 'careers', label: 'Вакансії', href: 'careers/' },
  { key: 'tenders', label: 'Тендери', href: 'tenders/' },
  { key: 'blog', label: 'Блог', href: 'blog/' },
];

// Key figures — every number is stated on the original site.
export const stats = [
  { value: '2007', label: 'рік заснування компанії' },
  { value: '143', label: 'штатні працівники групи компаній' },
  { value: '500+', label: 'робочих місць для будівельних бригад' },
  { value: '56 000 м²', label: 'наймасштабніший проект — ЖК «Парк Арена»' },
];

export const team = {
  total: 143,
  intro:
    'Найвищим досягненням будь-якої компанії є її персонал. Довгі роки пошуку і виховання кадрового потенціалу створили професійний та цілеспрямований колектив, якому до снаги реалізація проектів будь-якої складності.',
  breakdown: [
    { value: 25, label: 'Менеджери керівної ланки' },
    { value: 45, label: 'Інженери та інші фахівці з вищою освітою' },
    { value: 20, label: 'Спеціалісти з продажу та маркетингу' },
    { value: 48, label: 'Спеціалісти будівельних спеціальностей' },
    { value: 25, label: 'Спеціалісти з обслуговування спецтехніки' },
    { value: 95, label: 'Спеціалісти з охорони' },
  ],
  extra: [
    'Групою компаній «РОМБ» забезпечено понад 500 робочих місць для будівельних бригад, які працюють вахтовим методом на договірній основі.',
    'Партнерські стосунки з 25 компаніями-субпідрядниками, через яких до робіт залучається понад 600 людей.',
  ],
  photos: [
    { src: 'photos/cat_3/f/32659.jpg', caption: 'Ми — Україна' },
    { src: 'photos/cat_3/f/125468.jpg', caption: 'Ми — Україна' },
    { src: 'photos/cat_3/f/2465596.jpg', caption: 'Ми — Україна' },
    { src: 'photos/cat_3/f/977422.jpg', caption: 'До нових вершин' },
    { src: 'photos/cat_3/f/Screenshot_16.jpg', caption: 'Робочий процес' },
    { src: 'photos/cat_3/f/Screenshot_18.jpg', caption: 'Робочий процес' },
  ],
};

export const pillars = [
  {
    title: 'Досвідчені фахівці',
    text: 'Висококласні досвідчені фахівці швидко і якісно виконують проектну документацію будь-якої складності.',
  },
  {
    title: 'Новітні технології',
    text: 'Проекти розробляються із застосуванням новітніх економічних, енергозберігаючих технологій і систем.',
  },
  {
    title: 'Повний супровід об’єкта',
    text: 'Супровід на всіх стадіях — від збору початкових даних до здачі в експлуатацію.',
  },
  {
    title: 'Бездоганна репутація',
    text: 'Компанія стежить за своєю репутацією і працює за принципом — максимально задовольнити вимоги Замовника.',
  },
];

// Group of companies (from the article "формула залізобетонної репутації").
export const group = [
  { name: 'ПП «Р.О.М.Б.»', text: 'Будівництво житлових та промислових будинків усіх категорій складності' },
  { name: 'ПП «РОМБ+»', text: 'Будівництво житлових та промислових будинків усіх категорій складності' },
  { name: 'ПП «Спецбуд-Захід»', text: 'Будівництво житлових та промислових будинків усіх категорій складності' },
  { name: 'СП «Трейден»', text: 'Власне виробництво ліфтів, монтаж і демонтаж будівельних баштових кранів' },
  { name: '«Охорона і спецзахист» та «Охорона і спецзахист 2»', text: 'Порядок і безпека на об’єктах, які реалізує група' },
];

export const partners = [
  { src: 'photos/cat_3/f/pa_logo_m.png', alt: 'Житловий комплекс «Парк Арена»' },
  { src: 'photos/cat_3/f/log000o.png', alt: 'Житловий комплекс «Роял Парк»' },
  { src: 'photos/cat_3/f/Untitled-1.png', alt: 'Traden — ліфтові системи' },
  { src: 'photos/cat_3/f/Screenshot_1.png', alt: 'Охорона спецзахист' },
];

export const documents = [
  { src: 'photos/cat_3/f/licens1.jpg', title: 'Ліцензія' },
  { src: 'photos/cat_3/f/perel.jpg', title: 'Перелік робіт' },
  { src: 'photos/cat_3/f/зображення_viber_2020-02-18_17-14-44.jpg', title: 'Виписка з ЄДР' },
  { src: 'photos/cat_3/f/212121212121.jpg', title: 'Сертифікат' },
  { src: 'photos/cat_3/f/DSC_0046.JPG', title: 'Диплом' },
  { src: 'photos/cat_3/f/DSC_0004.JPG', title: 'Нагорода' },
  { src: 'photos/cat_3/f/DSC_0043.JPG', title: 'Нагорода «Кришталева цегла»' },
];
