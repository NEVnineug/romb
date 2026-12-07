// Equipment rental. Items, specs and prices are parsed from romb.company/rent-*-ua pages.
import { readFileSync } from 'node:fs';
const raw = JSON.parse(readFileSync(new URL('./rent.raw.json', import.meta.url), 'utf8'));

const META = {
  bashtovy: { slug: 'tower-cranes', short: 'Баштові крани', legacy: 'rent-bashtovy-ua' },
  avtokrany: { slug: 'truck-cranes', short: 'Автокрани', legacy: 'rent-avtokrany-ua' },
  manipuliatory: { slug: 'manipulators', short: 'Крани-маніпулятори', legacy: 'rent-manipuliatory-ua' },
  vantazhny: { slug: 'trucks', short: 'Вантажні автомобілі', legacy: 'rent-vantazhny-ua' },
  samoskydy: { slug: 'dump-trucks', short: 'Самоскиди', legacy: 'rent-samoskydy-ua' },
  eskavatory: { slug: 'excavators', short: 'Екскаватори', legacy: 'rent-eskavatory-ua' },
  betononasosy: { slug: 'concrete-pumps', short: 'Бетононасоси', legacy: 'rent-betononasosy-ua' },
  vyshky: { slug: 'aerial-platforms', short: 'Вишки-підйомники', legacy: 'rent-vyshky-ua' },
  zmishuvachi: { slug: 'concrete-mixers', short: 'Бетонозмішувачі', legacy: 'rent-zmishuvachi-ua' },
};

const tidy = (s) => s.replace(/\s*\|\s*/g, '\n').replace(/[,;.]\s*$/gm, '').replace(/вантажопідйомніст(?!ь)/g, 'вантажопідйомність').trim();

function blocks(list) {
  const out = [];
  for (const [tag, text] of list) {
    if (tag === 'li') {
      const last = out[out.length - 1];
      if (last && last.t === 'ul') last.items.push(text.replace(/[;.]$/, ''));
      else out.push({ t: 'ul', items: [text.replace(/[;.]$/, '')] });
    } else if (tag === 'h2' || tag === 'h3') out.push({ t: 'h', text });
    else out.push({ t: 'p', text });
  }
  return out;
}

export const rentCategories = raw.map((c) => {
  const m = META[c.key];
  let heads = c.head.slice(2); // [Опис, price cols...]
  // the trucks table reused the manipulators header on the original site
  if (c.key === 'vantazhny') heads = ['Опис', 'Ціна, грн/год', '', 'Доставка за межі міста, грн/км'];
  const items = c.items.map((it) => {
    const [spec, ...vals] = it.cells;
    const prices = [];
    vals.forEach((v, i) => {
      const h = (heads[i + 1] || '').replace('Достака', 'Доставка').replace('Доcтавка', 'Доставка');
      let value = v.replace(/^\(|\)$/g, '').replace(/-$/, '').trim();
      if (!h || !value || value === '-') return;
      const m = h.match(/^(.*?),\s*(грн.*)$/);
      let label = (m ? m[1] : h).replace(/^Ціна грн\/год$/, 'Ціна').replace(/^Ціна грн.*$/, 'Ціна').trim();
      const unit = m ? m[2].trim() : (/^Ціна грн\/год/.test(h) ? 'грн/год' : '');
      if (label === 'Інформація') { label = 'Примітка'; value = value.replace('дост/вивіз', 'доставка/вивіз').replace('уточняти', 'уточнюються'); }
      value = value.replace(/,00\b/g, '').replace(/(\d)грн/g, '$1 грн').replace(/\b(\d{1,3})(\d{3})\b/g, '$1\u00a0$2');
      if (!/грн|договірна|уточн/.test(value) && unit) value += ' ' + unit;
      prices.push({ label, value });
    });
    return {
      name: it.name.replace(/\s+/g, ' ').replace('МАN', 'MAN').trim(),
      img: it.img,
      specs: tidy(spec).split('\n').map((s) => s.trim()).filter(Boolean),
      prices,
    };
  });
  return { key: c.key, ...m, title: c.title, items, text: blocks(c.text), metaTitle: c.meta_title, metaDesc: c.meta_desc, cover: items[0]?.img };
});

export const rentIntro = {
  lead: 'Компанія РОМБ дає можливість на вигідних умовах взяти спецтехніку відомих торгових марок у довгострокову або короткострокову оренду. Комплексний сервіс, різноманітність техніки та індивідуальне ціноутворення.',
  uses: [
    'Землерийні роботи',
    'Облаштування підземних комунікацій',
    'Зведення будинків промислового, офісного, складського, житлового призначення',
    'Ландшафтний дизайн',
    'Будівництво та ремонт дорожнього полотна',
    'Монтаж і демонтаж фасадного декору та рекламних елементів',
    'Прибирання територій від снігу та будівельного сміття',
    'Переміщення, встановлення та демонтаж матеріалів і конструкцій',
  ],
  benefits: [
    { title: 'Зручний формат оплати', text: 'Погодинно, позмінно або помісячно — і зручний спосіб розрахунків.' },
    { title: 'Техніка з екіпажем', text: 'Кваліфікований оператор чи водій — вам не потрібно шукати персонал.' },
    { title: 'Доставка на об’єкт', text: 'За попередньою домовленістю доставляємо техніку за вказаною адресою у Львові та області.' },
    { title: 'Без клопоту з обслуговуванням', text: 'Перевірка справності, заміна деталей, гараж і дозвільна документація — на нас.' },
    { title: 'Офіційний договір', text: 'Типовий договір на обслуговування, зразок можемо надати для ознайомлення заздалегідь.' },
    { title: 'Знижки партнерам', text: 'При довгостроковому співробітництві — зниження вартості послуг та інші бонуси.' },
  ],
  steps: [
    'Визначтеся з необхідними характеристиками обладнання.',
    'Перегляньте каталог техніки та за потреби проконсультуйтеся з менеджером.',
    'Замовте техніку за телефоном або залиште заявку на сайті.',
    'Обговоріть усі деталі — від термінів до ціни послуг.',
    'Підпишіть типовий договір і отримайте справну техніку з кваліфікованим оператором.',
  ],
  note: 'Між собою техніка відрізняється за габаритами, конструктивними особливостями, додатковим оснащенням, маневровістю та вантажністю. При виборі враховуйте умови проведення робіт (рельєф, вільну площу, вузькі ділянки), обсяг і вид робіт, розташування об’єкта (у Львові або за межами міста) та бюджет.',
};
