/* ==========================================================================
   OTOMOSHI — premium mobile-first SPA
   Vanilla JS, no dependencies. Views switch instantly via hash routing.
   ========================================================================== */
(() => {
  'use strict';

  document.documentElement.classList.add('js-anim');

  /* ---------- DATA (real OTOMOSHI products from otomoshi.com) ---------- */
  const PRODUCTS = [
    {"slug": "active-drive-5w30", "category": "passenger", "line": "active", "eyebrow": "ACTIVE DRIVE · Универсальное масло", "display": "ACTIVE DRIVE 5W-30", "article": "MF221005", "viscosity": "5W-30", "volumes": ["1 л", "4 л", "5 л", "20 л", "60 л", "208 л"], "specs": {"viscosity": "5W-30", "api": "SN/CF", "acea": "A3/B3, A3/B4", "ilsac": "", "composition": "Синтетическое", "analogs": ""}, "fits": ["Бензиновые и дизельные двигатели легковых автомобилей", "Современные атмосферные и турбированные двигатели", "Городской и трассовый режим эксплуатации", "Автомобили европейских, азиатских и американских марок"], "desc": "Уверенная защита для повседневных поездок и высоких нагрузок.", "popular": false, "image": "images/products/active-drive-5w30.webp", "url": "/catalog/universalnoe-motornoe-maslo/active-drive/universalnoe-motornoe-maslo-otomoshi-active-drive-5w-30/?oid=1911", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/active-drive/universalnoe-motornoe-maslo-otomoshi-active-drive-5w-30/?oid=1911"},
    {"slug": "active-drive-5w40", "category": "passenger", "line": "active", "eyebrow": "ACTIVE DRIVE · Универсальное масло", "display": "ACTIVE DRIVE 5W-40", "article": "MF220933", "viscosity": "5W-40", "volumes": ["1 л", "4 л", "5 л", "20 л", "60 л", "208 л"], "specs": {"viscosity": "5W-40", "api": "SN/CF", "acea": "A3/B3, A3/B4", "ilsac": "", "composition": "Синтетическое", "analogs": ""}, "fits": ["Бензиновые и дизельные двигатели легковых автомобилей", "Турбированные двигатели и двигатели с прямым впрыском", "Автомобили с повышенными нагрузками", "Городской и трассовый режим эксплуатации"], "desc": "Баланс защиты и стабильности для современных двигателей.", "popular": false, "image": "images/products/active-drive-5w40.webp", "url": "/catalog/universalnoe-motornoe-maslo/active-drive/universalnoe-motornoe-maslo-otomoshi-active-drive-5w-40/?oid=1909", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/active-drive/universalnoe-motornoe-maslo-otomoshi-active-drive-5w-40/?oid=1909"},
    {"slug": "active-drive-10w40", "category": "passenger", "line": "active", "eyebrow": "ACTIVE DRIVE · Универсальное масло", "display": "ACTIVE DRIVE 10W-40", "article": "MF220861", "viscosity": "10W-40", "volumes": ["1 л", "4 л", "5 л", "20 л", "60 л", "208 л"], "specs": {"viscosity": "10W-40", "api": "SN/CF", "acea": "A3/B3, A3/B4", "ilsac": "", "composition": "Полусинтетическое", "analogs": ""}, "fits": ["Бензиновые и дизельные двигатели легковых автомобилей", "Автомобили с большим пробегом", "Современные атмосферные двигатели", "Ежедневные городские и трассовые поездки"], "desc": "Практичный выбор для двигателей с большим пробегом.", "popular": false, "image": "images/products/active-drive-10w40.webp", "url": "/catalog/universalnoe-motornoe-maslo/active-drive/universalnoe-motornoe-maslo-otomoshi-active-drive-10w-40/?oid=1907", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/active-drive/universalnoe-motornoe-maslo-otomoshi-active-drive-10w-40/?oid=1907"},
    {"slug": "gold-5w30", "category": "passenger", "line": "gold", "eyebrow": "GOLD · Универсальное масло", "display": "GOLD 5W-30", "article": "MF216459", "viscosity": "5W-30", "volumes": ["1 л", "4 л", "5 л"], "specs": {"viscosity": "5W-30", "api": "SP/CF", "acea": "A3/B4", "ilsac": "", "composition": "Полностью синтетическое", "analogs": ""}, "fits": ["Бензиновые и дизельные двигатели легковых автомобилей", "Современные двигатели с катализаторами и сажевыми фильтрами", "Автомобили европейских, азиатских и американских марок", "Городской и трассовый режим эксплуатации"], "desc": "Уверенный выбор для повседневной эксплуатации.", "popular": true, "image": "images/products/gold-5w30.webp", "url": "/catalog/universalnoe-motornoe-maslo/gold/universalnoe-motornoe-maslo-otomoshi-gold-5w-30/?oid=1867", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/gold/universalnoe-motornoe-maslo-otomoshi-gold-5w-30/?oid=1867"},
    {"slug": "gold-5w40", "category": "passenger", "line": "gold", "eyebrow": "GOLD · Универсальное масло", "display": "GOLD 5W-40", "article": "MF213946", "viscosity": "5W-40", "volumes": ["1 л", "4 л", "5 л"], "specs": {"viscosity": "5W-40", "api": "SP/CF", "acea": "A3/B3, A3/B4", "ilsac": "", "composition": "Синтетическое", "analogs": ""}, "fits": ["Бензиновые и дизельные двигатели легковых автомобилей", "Турбированные двигатели и двигатели с прямым впрыском", "Автомобили с повышенными нагрузками", "Эксплуатация при высоких температурах"], "desc": "Надёжная защита при повышенных нагрузках и высоких температурах.", "popular": false, "image": "images/products/gold-5w40.webp", "url": "/catalog/universalnoe-motornoe-maslo/gold/universalnoe-motornoe-maslo-otomoshi-gold-5w-40/?oid=1957", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/gold/universalnoe-motornoe-maslo-otomoshi-gold-5w-40/?oid=1957"},
    {"slug": "gold-10w40", "category": "passenger", "line": "gold", "eyebrow": "GOLD · Универсальное масло", "display": "GOLD 10W-40", "article": "MF213885", "viscosity": "10W-40", "volumes": ["1 л", "4 л", "5 л"], "specs": {"viscosity": "10W-40", "api": "SN/CF", "acea": "A3/B3, A3/B4", "ilsac": "", "composition": "Полусинтетическое", "analogs": ""}, "fits": ["Бензиновые и дизельные двигатели легковых автомобилей", "Автомобили с большим пробегом", "Городской ритм и трассовые пробеги", "Современные атмосферные двигатели"], "desc": "Сбалансированное решение для городского ритма и трассовых пробегов.", "popular": false, "image": "images/products/gold-10w40.webp", "url": "/catalog/universalnoe-motornoe-maslo/gold/universalnoe-motornoe-maslo-otomoshi-gold-10w-40/?oid=1837", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/gold/universalnoe-motornoe-maslo-otomoshi-gold-10w-40/?oid=1837"},
    {"slug": "gold-platinum-5w50", "category": "passenger", "line": "gold-platinum", "eyebrow": "GOLD PLATINUM · Универсальное масло", "display": "GOLD PLATINUM 5W-50", "article": "MF219661", "viscosity": "5W-50", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-50", "api": "SN/CF", "acea": "A3/B3, A3/B4", "ilsac": "", "composition": "Полностью синтетическое", "analogs": ""}, "fits": ["Форсированные бензиновые двигатели", "Спортивные автомобили и автомобили с тюнингом", "Турбированные двигатели с высокими нагрузками", "Тяжёлые городские и трассовые условия"], "desc": "Максимальная стойкость масляной плёнки для форсированных двигателей.", "popular": false, "image": "images/products/gold-platinum-5w50.webp", "url": "/catalog/universalnoe-motornoe-maslo/gold-platinum/universalnoe-motornoe-maslo-otomoshi-gold-platinum-5w-50/?oid=1903", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/gold-platinum/universalnoe-motornoe-maslo-otomoshi-gold-platinum-5w-50/?oid=1903"},
    {"slug": "gold-platinum-10w60", "category": "passenger", "line": "gold-platinum", "eyebrow": "GOLD PLATINUM · Универсальное масло", "display": "GOLD PLATINUM 10W-60", "article": "MF219721", "viscosity": "10W-60", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "10W-60", "api": "SN/CF", "acea": "A3/B4", "ilsac": "", "composition": "Синтетическое", "analogs": ""}, "fits": ["Высокофорсированные бензиновые двигатели", "Спортивные автомобили и трек-дни", "Двигатели с большим рабочим объёмом и турбонаддувом", "Продолжительные нагрузки при высоких температурах"], "desc": "Для высокофорсированных двигателей и спортивного стиля вождения.", "popular": false, "image": "images/products/gold-platinum-10w60.webp", "url": "/catalog/universalnoe-motornoe-maslo/gold-platinum/universalnoe-motornoe-maslo-otomoshi-gold-platinum-10w-60/?oid=1905", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/gold-platinum/universalnoe-motornoe-maslo-otomoshi-gold-platinum-10w-60/?oid=1905"},
    {"slug": "innovation-longlife-iv-0w20", "category": "passenger", "line": "innovation", "eyebrow": "INNOVATION · Универсальное масло", "display": "INNOVATION LONGLIFE IV 0W-20", "article": "MF218910", "viscosity": "0W-20", "volumes": ["1 л", "5 л"], "specs": {"viscosity": "0W-20", "api": "SP", "acea": "C5/C6", "ilsac": "", "composition": "HC-синтетика / hybrid", "analogs": ""}, "fits": ["Гибриды и подзаряжаемые гибриды (HEV / PHEV)", "Автомобили китайских брендов с допусками ACEA C5/C6", "Современные бензиновые двигатели с прямым впрыском", "Автомобили с сажевыми фильтрами и катализаторами"], "desc": "Идеально для автомобилей китайских брендов и современных гибридов.", "popular": true, "image": "images/products/innovation-longlife-iv-0w20.webp", "url": "/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-longlife-iv-0w-20/?oid=2010", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-longlife-iv-0w-20/?oid=2010"},
    {"slug": "innovation-rs-0w20", "category": "passenger", "line": "innovation", "eyebrow": "INNOVATION · Универсальное масло", "display": "INNOVATION RS 0W-20", "article": "MF218859", "viscosity": "0W-20", "volumes": ["1 л", "5 л"], "specs": {"viscosity": "0W-20", "api": "SN, SP RC", "acea": "A1/B1, C5/C6", "ilsac": "GF-5, GF-6A", "composition": "HC-синтетика / hybrid", "analogs": ""}, "fits": ["Современные бензиновые двигатели", "Гибриды и автомобили с системой старт-стоп", "Автомобили марок Toyota, Honda, Mazda, Subaru", "Двигатели с прямым впрыском и турбонаддувом"], "desc": "Энергоэффективное масло для современных бензиновых двигателей.", "popular": false, "image": "images/products/innovation-rs-0w20.webp", "url": "/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-rs-0w-20/?oid=2007", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-rs-0w-20/?oid=2007"},
    {"slug": "innovation-fe-0w20", "category": "passenger", "line": "innovation", "eyebrow": "INNOVATION · Универсальное масло", "display": "INNOVATION FE 0W-20", "article": "MF218798", "viscosity": "0W-20", "volumes": ["1 л", "5 л"], "specs": {"viscosity": "0W-20", "api": "SQ RC", "acea": "", "ilsac": "GF-7A", "composition": "HC-синтетика / hybrid", "analogs": ""}, "fits": ["Автомобили с прямым впрыском (GDI)", "Гибриды и гибридные силовые установки", "Двигатели стандарта ILSAC GF-7A", "Современные азиатские и китайские автомобили"], "desc": "Новое поколение защиты для двигателей с прямым впрыском.", "popular": false, "image": "images/products/innovation-fe-0w20.webp", "url": "/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-fe-0w-20/?oid=2004", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-fe-0w-20/?oid=2004"},
    {"slug": "innovation-c3-0w30", "category": "passenger", "line": "innovation", "eyebrow": "INNOVATION · Универсальное масло", "display": "INNOVATION C3 0W-30", "article": "MF218675", "viscosity": "0W-30", "volumes": ["1 л", "5 л"], "specs": {"viscosity": "0W-30", "api": "SP", "acea": "C3", "ilsac": "", "composition": "HC-синтетика", "analogs": ""}, "fits": ["Дизельные двигатели с сажевыми фильтрами (DPF)", "Бензиновые двигатели с катализаторами", "Европейские автомобили с допусками ACEA C3", "Двигатели с системами рециркуляции выхлопных газов (EGR)"], "desc": "Для двигателей с системами нейтрализации и сажевыми фильтрами.", "popular": false, "image": "images/products/innovation-c3-0w30.webp", "url": "/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-c3-0w-30/?oid=2001", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-c3-0w-30/?oid=2001"},
    {"slug": "innovation-dpf-5w30", "category": "passenger", "line": "innovation", "eyebrow": "INNOVATION · Универсальное масло", "display": "INNOVATION DPF 5W-30", "article": "MF213588", "viscosity": "5W-30", "volumes": ["1 л", "4 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-30", "api": "SP", "acea": "C3", "ilsac": "GF-5", "composition": "Полностью синтетическое", "analogs": ""}, "fits": ["Автомобили китайских брендов с DPF", "Дизельные двигатели с сажевыми фильтрами", "Бензиновые турбодвигатели с прямым впрыском", "Современные допуски ACEA C3 и ILSAC GF-5"], "desc": "Идеально для автомобилей китайских брендов с DPF и современными допусками.", "popular": true, "image": "images/products/innovation-dpf-5w30.webp", "url": "/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-dpf-5w-30/?oid=1831", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/innovation/universalnoe-motornoe-maslo-otomoshi-innovation-dpf-5w-30/?oid=1831"},
    {"slug": "platinum-5w30", "category": "passenger", "line": "platinum", "eyebrow": "PLATINUM · Универсальное масло", "display": "PLATINUM 5W-30", "article": "MF213526", "viscosity": "5W-30", "volumes": ["1 л", "5 л"], "specs": {"viscosity": "5W-30", "api": "SP", "acea": "", "ilsac": "GF-5, GF-6A", "composition": "Полностью синтетическое", "analogs": ""}, "fits": ["Современные бензиновые двигатели", "Автомобили японских, корейских и американских марок", "Двигатели с катализаторами и прямым впрыском", "Ежедневная городская и трассовая эксплуатация"], "desc": "Чистая защита и уверенный старт в любую погоду.", "popular": false, "image": "images/products/platinum-5w30.webp", "url": "/catalog/universalnoe-motornoe-maslo/platinum/universalnoe-motornoe-maslo-otomoshi-platinum-5w-30/?oid=1829", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/platinum/universalnoe-motornoe-maslo-otomoshi-platinum-5w-30/?oid=1829"},
    {"slug": "platinum-5w40", "category": "passenger", "line": "platinum", "eyebrow": "PLATINUM · Универсальное масло", "display": "PLATINUM 5W-40", "article": "MF213403", "viscosity": "5W-40", "volumes": ["1 л", "4 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-40", "api": "SQ/CF", "acea": "A3/B4", "ilsac": "", "composition": "Синтетическое", "analogs": ""}, "fits": ["Бензиновые и дизельные двигатели с высокими требованиями к стабильности", "Турбированные двигатели", "Европейские и азиатские автомобили", "Автомобили с повышенными нагрузками"], "desc": "Чистая защита для двигателей с высокими требованиями к стабильности.", "popular": true, "image": "images/products/platinum-5w40.webp", "url": "/catalog/universalnoe-motornoe-maslo/platinum/universalnoe-motornoe-maslo-otomoshi-platinum-5w-40/?oid=1827", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/platinum/universalnoe-motornoe-maslo-otomoshi-platinum-5w-40/?oid=1827"},
    {"slug": "platinum-10w40", "category": "passenger", "line": "platinum", "eyebrow": "PLATINUM · Универсальное масло", "display": "PLATINUM 10W-40", "article": "MF213229", "viscosity": "10W-40", "volumes": ["1 л", "4 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "10W-40", "api": "SN/CF", "acea": "A3/B3, A3/B4", "ilsac": "", "composition": "Полусинтетическое", "analogs": ""}, "fits": ["Бензиновые и дизельные двигатели легковых автомобилей", "Автомобили с большим пробегом", "Ежедневные городские поездки", "Трассовые пробеги с повышенной нагрузкой"], "desc": "Проверенная защита для ежедневных поездок и высокой нагрузки.", "popular": false, "image": "images/products/platinum-10w40.webp", "url": "/catalog/universalnoe-motornoe-maslo/platinum/universalnoe-motornoe-maslo-otomoshi-platinum-10w-40/?oid=1825", "shopUrl": "https://shop.otomoshi.com/catalog/universalnoe-motornoe-maslo/platinum/universalnoe-motornoe-maslo-otomoshi-platinum-10w-40/?oid=1825"},
    {"slug": "service-special-5w30-4l", "category": "passenger", "line": "service", "eyebrow": "TOYOTA / LEXUS · SPECIAL SERIES", "display": "Special series 5W-30", "article": "MF210358", "viscosity": "5W-30", "volumes": ["1 л", "4 л"], "specs": {"viscosity": "5W-30", "api": "SN/CF", "acea": "", "ilsac": "GF-5", "composition": "Premium", "analogs": ""}, "fits": ["Toyota и Lexus", "Бензиновые двигатели современных японских автомобилей", "Городской и трассовый режим", "Автомобили с допусками ILSAC GF-5"], "desc": "Рождено в Японии, сделано в России. Жестяная канистра для Toyota и Lexus.", "popular": true, "image": "images/products/service-special-5w30-4l.webp", "url": "/catalog/servisnoe-motornoe-maslo/toyota-lexus/motornoe-maslo-5w-30-special-series-otomoshi/?oid=1742", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/toyota-lexus/motornoe-maslo-5w-30-special-series-otomoshi/?oid=1742"},
    {"slug": "service-special-0w20-4l", "category": "passenger", "line": "service", "eyebrow": "TOYOTA / LEXUS · SPECIAL SERIES", "display": "Special series 0W-20", "article": "MF210082", "viscosity": "0W-20", "volumes": ["1 л", "4 л"], "specs": {"viscosity": "0W-20", "api": "SN", "acea": "", "ilsac": "GF-5", "composition": "Синтетическое", "analogs": ""}, "fits": ["Toyota и Lexus", "Гибридные силовые установки Toyota", "Современные бензиновые двигатели", "Энергоэффективные двигатели с низким расходом топлива"], "desc": "Специальная серия в жестяной канистре для автомобилей Toyota и Lexus.", "popular": false, "image": "images/products/service-special-0w20-4l.webp", "url": "/catalog/servisnoe-motornoe-maslo/toyota-lexus/motornoe-maslo-0w-20-special-series-otomoshi/?oid=1729", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/toyota-lexus/motornoe-maslo-0w-20-special-series-otomoshi/?oid=1729"},
    {"slug": "service-toyota-5w30-premium", "category": "passenger", "line": "service", "eyebrow": "TOYOTA / LEXUS · PREMIUM", "display": "for Toyota/Lexus Premium 5W-30", "article": "MF210389", "viscosity": "5W-30", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-30", "api": "SN/CF", "acea": "C2", "ilsac": "", "composition": "Premium", "analogs": "08880-13705, 08880-83478, 08880-83051"}, "fits": ["Toyota и Lexus", "Бензиновые двигатели японских автомобилей", "Городской и трассовый режим", "Двигатели с высокими требованиями к чистоте"], "desc": "Премиальное сервисное масло для двигателей Toyota и Lexus.", "popular": false, "image": "images/products/service-toyota-5w30-premium.webp", "url": "/catalog/servisnoe-motornoe-maslo/toyota-lexus/motornoe-maslo-5w-30-otomoshi-for-toyota-lexus-premium/?oid=1744", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/toyota-lexus/motornoe-maslo-5w-30-otomoshi-for-toyota-lexus-premium/?oid=1744"},
    {"slug": "service-toyota-0w20", "category": "passenger", "line": "service", "eyebrow": "TOYOTA / LEXUS · СЕРВИСНАЯ ЛИНЕЙКА", "display": "for Toyota/Lexus 0W-20", "article": "MF210020", "viscosity": "0W-20", "volumes": ["1 л", "5 л", "20 л", "60 л", "208 л"], "specs": {"viscosity": "0W-20", "api": "SN+", "acea": "", "ilsac": "GF-5", "composition": "Синтетическое", "analogs": "08880-83265GO, 08880-83263"}, "fits": ["Toyota и Lexus", "Гибридные силовые установки Toyota", "Бензиновые двигатели с прямым впрыском", "Энергоэффективные двигатели"], "desc": "Энергоэффективное сервисное масло для двигателей Toyota и Lexus.", "popular": false, "image": "images/products/service-toyota-0w20.webp", "url": "/catalog/servisnoe-motornoe-maslo/toyota-lexus/motornoe-maslo-0w-20-otomoshi-for-toyota-lexus/?oid=1724", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/toyota-lexus/motornoe-maslo-0w-20-otomoshi-for-toyota-lexus/?oid=1724"},
    {"slug": "service-bmw-5w30-ll04", "category": "passenger", "line": "service", "eyebrow": "BMW · LL-04", "display": "Eco Twinpower Turbo 5W-30", "article": "MF219505", "viscosity": "5W-30", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-30", "api": "SL", "acea": "C3", "ilsac": "", "composition": "Синтетическое", "analogs": "83212465849"}, "fits": ["Бензиновые двигатели BMW", "Двигатели с допуском BMW Longlife-04", "Турбированные двигатели с прямым впрыском", "Автомобили с сажевыми фильтрами"], "desc": "Сервисное масло для двигателей BMW с допуском Longlife-04.", "popular": true, "image": "images/products/service-bmw-5w30-ll04.webp", "url": "/catalog/servisnoe-motornoe-maslo/bmw/motornoe-maslo-5w-30-otomoshi-eco-twinpower-turbo-for-bmw-ll-04/?oid=1928", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/bmw/motornoe-maslo-5w-30-otomoshi-eco-twinpower-turbo-for-bmw-ll-04/?oid=1928"},
    {"slug": "service-bmw-0w30-ll04", "category": "passenger", "line": "service", "eyebrow": "BMW · LL-04", "display": "Eco Twinpower Turbo 0W-30", "article": "MF219385", "viscosity": "0W-30", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "0W-30", "api": "SN", "acea": "C3", "ilsac": "", "composition": "Синтетическое", "analogs": "83212465854"}, "fits": ["Бензиновые двигатели BMW", "Двигатели с допуском BMW Longlife-04", "Турбированные двигатели с прямым впрыском", "Автомобили с сажевыми фильтрами"], "desc": "Сервисное масло для двигателей BMW с допуском Longlife-04.", "popular": false, "image": "images/products/service-bmw-0w30-ll04.webp", "url": "/catalog/servisnoe-motornoe-maslo/bmw/motornoe-maslo-0w-30-otomoshi-eco-twinpower-turbo-for-bmw-ll-04/?oid=1923", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/bmw/motornoe-maslo-0w-30-otomoshi-eco-twinpower-turbo-for-bmw-ll-04/?oid=1923"},
    {"slug": "service-mercedes-5w40-2295", "category": "passenger", "line": "service", "eyebrow": "MERCEDES-BENZ · 229.5", "display": "for Mercedes-Benz 229.5 5W-40", "article": "MF212604", "viscosity": "5W-40", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-40", "api": "SN/CF", "acea": "A3/B4", "ilsac": "", "composition": "Синтетическое", "analogs": "A000989860613"}, "fits": ["Бензиновые двигатели Mercedes-Benz", "Двигатели с допуском MB 229.5", "Турбированные двигатели", "Автомобили с повышенными требованиями к защите"], "desc": "Сервисное масло для двигателей Mercedes-Benz с допуском 229.5.", "popular": false, "image": "images/products/service-mercedes-5w40-2295.webp", "url": "/catalog/servisnoe-motornoe-maslo/mercedes-benz/motornoe-maslo-5w-40-otomoshi-for-mercedes-benz-229-5/?oid=1933", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/mercedes-benz/motornoe-maslo-5w-40-otomoshi-for-mercedes-benz-229-5/?oid=1933"},
    {"slug": "service-mercedes-5w30-22951", "category": "passenger", "line": "service", "eyebrow": "MERCEDES-BENZ · 229.51", "display": "for Mercedes-Benz 229.51 5W-30", "article": "MF212482", "viscosity": "5W-30", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-30", "api": "", "acea": "A3/B4, C3", "ilsac": "", "composition": "Синтетическое", "analogs": "A000989690613"}, "fits": ["Дизельные и бензиновые двигатели Mercedes-Benz", "Двигатели с допуском MB 229.51", "Автомобили с сажевыми фильтрами (DPF)", "Системы очистки выхлопных газов"], "desc": "Сервисное масло для двигателей Mercedes-Benz с допуском 229.51.", "popular": false, "image": "images/products/service-mercedes-5w30-22951.webp", "url": "/catalog/servisnoe-motornoe-maslo/mercedes-benz/motornoe-maslo-5w-30-otomoshi-for-mercedes-benz-229-51/?oid=1797", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/mercedes-benz/motornoe-maslo-5w-30-otomoshi-for-mercedes-benz-229-51/?oid=1797"},
    {"slug": "service-ford-5w30", "category": "passenger", "line": "service", "eyebrow": "FORD · ECO", "display": "Eco for Ford 5W-30", "article": "MF212369", "viscosity": "5W-30", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-30", "api": "SN/CF", "acea": "A5/B5", "ilsac": "", "composition": "Синтетическое", "analogs": ""}, "fits": ["Бензиновые двигатели Ford EcoBoost", "Ford Focus, Fiesta, Kuga, Mondeo", "Двигатели с допуском ACEA A5/B5", "Гибриды Ford"], "desc": "Сервисное масло для бензиновых двигателей Ford EcoBoost.", "popular": false, "image": "images/products/service-ford-5w30.webp", "url": "/catalog/servisnoe-motornoe-maslo/ford/motornoe-maslo-otomoshi-eco-for-ford-5w-30/?oid=2038", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/ford/motornoe-maslo-otomoshi-eco-for-ford-5w-30/?oid=2038"},
    {"slug": "service-hyundai-kia-5w30", "category": "passenger", "line": "service", "eyebrow": "HYUNDAI / KIA · СЕРВИСНАЯ ЛИНЕЙКА", "display": "for Hyundai/Kia 5W-30", "article": "MF212307", "viscosity": "5W-30", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-30", "api": "SN/CF", "acea": "A3/B4", "ilsac": "GF-3, GF-4, GF-5", "composition": "Синтетическое", "analogs": "05100-00441, 05200-00620, 05200-00411, 05100-00410"}, "fits": ["Hyundai и Kia", "Бензиновые двигатели с распределённым и прямым впрыском", "Кроссоверы и седаны", "Автомобили с допусками ILSAC GF-3/GF-4/GF-5"], "desc": "Сервисное масло для двигателей Hyundai и Kia.", "popular": false, "image": "images/products/service-hyundai-kia-5w30.webp", "url": "/catalog/servisnoe-motornoe-maslo/hyundai-kia/motornoe-maslo-5w-30-otomoshi-for-hyundai-kia/?oid=1793", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/hyundai-kia/motornoe-maslo-5w-30-otomoshi-for-hyundai-kia/?oid=1793"},
    {"slug": "service-vw-longlife-iii-5w30", "category": "passenger", "line": "service", "eyebrow": "VOLKSWAGEN · LONGLIFE III", "display": "ECO for VW LongLife III 5W-30", "article": "MF212864", "viscosity": "5W-30", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "5W-30", "api": "SP", "acea": "C3", "ilsac": "", "composition": "Синтетическое", "analogs": "G052195M4"}, "fits": ["Volkswagen, Audi, Škoda, SEAT", "Двигатели с допуском VW 504 00/507 00", "Дизельные двигатели с сажевыми фильтрами", "Бензиновые турбодвигатели"], "desc": "Сервисное масло для двигателей Volkswagen с допуском Longlife III.", "popular": false, "image": "images/products/service-vw-longlife-iii-5w30.webp", "url": "/catalog/servisnoe-motornoe-maslo/vw/motornoe-maslo-5w-30-otomoshi-eco-for-vw-longlife-iii/?oid=1813", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/vw/motornoe-maslo-5w-30-otomoshi-eco-for-vw-longlife-iii/?oid=1813"},
    {"slug": "service-vw-longlife-iv-0w20", "category": "passenger", "line": "service", "eyebrow": "VOLKSWAGEN · LONGLIFE IV", "display": "ECO for VW LongLife IV 0W-20", "article": "MF212925", "viscosity": "0W-20", "volumes": ["1 л", "5 л", "60 л", "208 л"], "specs": {"viscosity": "0W-20", "api": "", "acea": "C5", "ilsac": "", "composition": "Синтетическое", "analogs": "GS60577M4"}, "fits": ["Volkswagen, Audi, Škoda, SEAT", "Двигатели с допуском VW 508 00/509 00", "Бензиновые двигатели с прямым впрыском и DPF", "Гибриды концерна Volkswagen"], "desc": "Сервисное масло для двигателей Volkswagen с допуском Longlife IV.", "popular": false, "image": "images/products/service-vw-longlife-iv-0w20.webp", "url": "/catalog/servisnoe-motornoe-maslo/vw/motornoe-maslo-0w-20-otomoshi-eco-for-vw-longlife-iv/?oid=1817", "shopUrl": "https://shop.otomoshi.com/catalog/servisnoe-motornoe-maslo/vw/motornoe-maslo-0w-20-otomoshi-eco-for-vw-longlife-iv/?oid=1817"},
    {"slug": "truck-logistis-ch4-15w40", "category": "truck", "line": "logistis", "eyebrow": "LOGISTIS · Грузовые масла", "display": "Logistis CH-4/SJ 15W-40", "article": "MF215216", "viscosity": "15W-40", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Вязкость", "15W-40"], ["API", "CH-4, SJ"], ["ACEA", "A3/B4-10, E5"], ["Тип двигателя", "Дизельный"], ["Тип транспорта", "Грузовой транспорт"], ["Состав", "Минеральное"], ["Допуски", "ALLISON C4, CATERPILLAR ECF-1A, CUMMINS CES 20071, CUMMINS CES 20072, CUMMINS CES 20076, CUMMINS CES 20077, DEUTZ DQC II-05, MACK EO-M PLUS, MAN M3275-1, MB 228.3, MB 229.1"]], "fits": ["Магистральные тягачи и самосвалы", "Грузовой транспорт в тяжёлых условиях", "Дизельные двигатели с турбонаддувом и без", "Техника Caterpillar, Cummins, MAN, Mack"], "desc": "Всесезонное минеральное моторное масло для современных высоконагруженных и высокооборотистых дизельных двигателей с турбоннаддувом и без него, работающих в тяжелых условиях. Разработано специально для обеспечения защиты техники вне зависимости от условий её эксплуатации. OTOMOSHI Logistis CH-4/SJ 15W-40 предназначено для шоссейного, внедорожного грузового транспорта, работающего в условиях интенсивных нагрузок.", "popular": false, "image": "images/products/truck-logistis-ch4-15w40.webp", "url": "/catalog/gruzovoe-motornoe-maslo/logistis/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-logistis-ch-4-sj-15w-40/?oid=1851", "shopUrl": "https://shop.otomoshi.com/catalog/gruzovoe-motornoe-maslo/logistis/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-logistis-ch-4-sj-15w-40/?oid=1851"},
    {"slug": "truck-logistis-ci4-15w40", "category": "truck", "line": "logistis", "eyebrow": "LOGISTIS · Грузовые масла", "display": "Logistis CI-4/SL 15W-40", "article": "MF215285", "viscosity": "15W-40", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Вязкость", "15W-40"], ["API", "CG-4, CH-4, CI-4, SL"], ["ACEA", "A3/B4-12, E7-16"], ["Тип двигателя", "Дизельный"], ["Тип транспорта", "Грузовой транспорт"], ["Состав", "Полусинтетическое"], ["Допуски", "ALLISON C4, CATERPILLAR ECF-1A, CATERPILLAR ECF-2, CUMMINS CES 20076, CUMMINS CES 20077, CUMMINS CES 20078 , DETROIT DIESEL 93K215 , DEUTZ DQC III-10, GLOBAL DHD-1"]], "fits": ["Большегрузные магистральные тягачи", "Строительная и карьерная техника", "Дизели малой мощности на лёгком коммерческом транспорте", "Европейские, американские и японские дизели"], "desc": "Всесезонное полусинтетическое моторное масло для дизельных двигателей с высокими мощностными характеристиками на большегрузной технике, а также дизелей малой мощности, устанавливаемых на легковые и грузовые автомобили. Рекомендуется для двигателей, обслуживание которых требует смазочных материалов, соответствующих указанным спецификациям по API и ACEA.", "popular": false, "image": "images/products/truck-logistis-ci4-15w40.webp", "url": "/catalog/gruzovoe-motornoe-maslo/logistis/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-logistis-ci-4-sl-e7-15w-40/?oid=1854", "shopUrl": "https://shop.otomoshi.com/catalog/gruzovoe-motornoe-maslo/logistis/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-logistis-ci-4-sl-e7-15w-40/?oid=1854"},
    {"slug": "truck-logistis-ci4-10w40", "category": "truck", "line": "logistis", "eyebrow": "LOGISTIS · Грузовые масла", "display": "Logistis CI-4/SL 10W-40", "article": "MF215353", "viscosity": "10W-40", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Вязкость", "10W-40"], ["API", "CI-4, SL"], ["ACEA", "A3/B4-12, E7-16"], ["Тип двигателя", "Дизельный"], ["Тип транспорта", "Грузовой транспорт"], ["Состав", "Полусинтетическое"], ["Допуски", "ALLISON C4, CATERPILLAR ECF-2, CUMMINS CES 20076, CUMMINS CES 20077, CUMMINS CES 20078 , DETROIT DIESEL 93K215 , DEUTZ DQC III-10, GLOBAL DHD-1, JASO DH-2, MACK EO-M PLUS, MACK EO-N, MAN M3275-1"]], "fits": ["Магистральные тягачи с интервалом замены до 45 000 км", "Большегрузная техника Euro I–V", "Дизельные двигатели с турбонаддувом", "Техника Caterpillar, Cummins, MAN, Volvo"], "desc": "Всесезонное полусинтетическое моторное масло OTOMOSHI Logistis CI-4/SL E7 10W-40 подходит для дизельных двигателей с высокими мощностными характеристиками и удлиненным интервалом замены от 45 000 км, а также дизелей малой мощности, для которых производитель указывает смазочные материалы, соответствующие указанным спецификации API и ACEA.", "popular": false, "image": "images/products/truck-logistis-ci4-10w40.webp", "url": "/catalog/gruzovoe-motornoe-maslo/logistis/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-logistis-ci-4-sl-e7-10w-40/?oid=1857", "shopUrl": "https://shop.otomoshi.com/catalog/gruzovoe-motornoe-maslo/logistis/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-logistis-ci-4-sl-e7-10w-40/?oid=1857"},
    {"slug": "truck-excava-pro-r3-10w40", "category": "truck", "line": "excava", "eyebrow": "EXCAVA · Грузовые масла", "display": "Excava Pro R3 10W-40", "article": "MF214752", "viscosity": "10W-40", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Вязкость", "10W-40"], ["API", "CH-4, CI-4, CI-4+, CJ-4, CK-4, SN"], ["ACEA", "E7, E9"], ["Тип двигателя", "Дизельный"], ["Тип транспорта", "Грузовой транспорт"], ["Состав", "Синтетическое"], ["Допуски", "CATERPILLAR ECF-2, CATERPILLAR ECF-3, CUMMINS CES 20086, DETROIT DIESEL DDC 93K222, Deutz DQC-III-10 LA, ISUZU List 2018, JASO DH-2, MACK: EO-S 4.5, RENAULT RLD-4, VOLVO VDS-4.5"]], "fits": ["Карьерные самосвалы и строительная техника Komatsu, Hitachi, JCB, Kobelco", "Внедорожная и горная техника", "Дизели Euro Stage IV / Tier 4F и Euro 6", "Техника с системами очистки выхлопа (Low SAPS)"], "desc": "Всесезонное синтетическое моторное масло с пониженным значением сульфатной зольности и низким содержанием серы, фосфора, металлов (Low SAPS) для современных тяжело нагруженных дизельных двигателей строительной, карьерной и горной техники Рекомендовано для двигателей: KOMATSU, HITACHI, JCB, KOBELCO. Предназначено для американских, европейских и японских двигателей, используемых во внедорожных работах (карьерная техника, строительство, горная техника, железные дороги т.д.), для которых требуется API CK-4 или CJ-4.", "popular": false, "image": "images/products/truck-excava-pro-r3-10w40.webp", "url": "/catalog/gruzovoe-motornoe-maslo/excava/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-exsava-pro-r3-10w-40/?oid=2159", "shopUrl": "https://shop.otomoshi.com/catalog/gruzovoe-motornoe-maslo/excava/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-exsava-pro-r3-10w-40/?oid=2159"},
    {"slug": "truck-extend-s7-5w30", "category": "truck", "line": "extend", "eyebrow": "EXTEND · Грузовые масла", "display": "Extend S7 5W-30", "article": "MF215971", "viscosity": "5W-30", "volumes": ["20 л", "208 л"], "specs": [["Вязкость", "5W-30"], ["API", "CK-4/SN"], ["ACEA", "E6, E7, E9"], ["Тип двигателя", "Дизельный"], ["Тип транспорта", "Грузовой транспорт"], ["Состав", "Полностью синтетическое"], ["Допуски", "CATERPILLAR ECF-3, CUMMINS CES 20086, DETROIT DIESEL DDC 93K222, DEUTZ DQC IV-10 LA, JASO DH-2, MACK: EO-S 4.5, MB 228.51, MTU TYPE 3.1, RENAULT RLD-4, VOLVO VDS-4.5"]], "fits": ["Тяжелонагруженные дизели Euro 6", "Магистральные тягачи с удлинённым интервалом замены", "Техника Caterpillar, Cummins, Volvo, MAN, Renault", "Дизельное топливо с содержанием серы до 500 ppm"], "desc": "Всесезонное синтетическое моторное масло премиум-класса для тяжелонагруженных дизельных двигателей, класса USHPD (Ultra Super High Performance Diesel Oil). Производится по технологии Low-SAPS — низкое содержание золы, фосфора и серы, для применения в двигателях, работающих на дизельном топливе с содержанием серы до 500 ppm. Предназначено для тяжелонагруженных дизельных двигателей последнего поколения, отвечающих экологическим требованиям Евро-6, и работающих в тяжелых условиях эксплуатации с удлиненными интервалами замены.", "popular": false, "image": "images/products/truck-extend-s7-5w30.webp", "url": "/catalog/gruzovoe-motornoe-maslo/extend/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-extend-s7-5w-30-ck-4-sn-e9-e7-e6/?oid=2155", "shopUrl": "https://shop.otomoshi.com/catalog/gruzovoe-motornoe-maslo/extend/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-extend-s7-5w-30-ck-4-sn-e9-e7-e6/?oid=2155"},
    {"slug": "truck-extend-s7-10w40", "category": "truck", "line": "extend", "eyebrow": "EXTEND · Грузовые масла", "display": "Extend S7 10W-40", "article": "MF215889", "viscosity": "10W-40", "volumes": ["20 л", "208 л"], "specs": [["Вязкость", "10W-40"], ["API", "CK-4/SN"], ["ACEA", "E6, E7, E9"], ["Тип двигателя", "Дизельный"], ["Тип транспорта", "Грузовой транспорт"], ["Состав", "Полностью синтетическое"], ["Допуски", "CATERPILLAR ECF-3, CUMMINS CES 20086, DETROIT DIESEL DDC 93K222, DEUTZ DQC IV-10 LA, JASO DH-2, MACK: EO-S 4.5, MB 228.51, MTU TYPE 3.1, RENAULT RLD-4, VOLVO VDS-4.5"]], "fits": ["Тяжелонагруженные дизели Euro 6", "Магистральные тягачи с удлинённым интервалом замены", "Техника Caterpillar, Cummins, Volvo, MAN, Renault", "Дизельное топливо с содержанием серы до 500 ppm"], "desc": "Всесезонное синтетическое моторное масло премиум-класса для тяжелонагруженных дизельных двигателей, класса USHPD (Ultra Super High Performance Diesel Oil). Производится по технологии Low-SAPS — низкое содержание золы, фосфора и серы, для применения в двигателях, работающих на дизельном топливе с содержанием серы до 500 ppm. Предназначено для тяжелонагруженных дизельных двигателей последнего поколения, отвечающих экологическим требованиям Евро-6, и работающих в тяжелых условиях эксплуатации с удлиненными интервалами замены.", "popular": false, "image": "images/products/truck-extend-s7-10w40.webp", "url": "/catalog/gruzovoe-motornoe-maslo/extend/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-extend-s7-10w-40-ck-4-sn-e9-e7-e6/?oid=2151", "shopUrl": "https://shop.otomoshi.com/catalog/gruzovoe-motornoe-maslo/extend/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-extend-s7-10w-40-ck-4-sn-e9-e7-e6/?oid=2151"},
    {"slug": "truck-professional-ci4-10w40", "category": "truck", "line": "professional", "eyebrow": "PROFESSIONAL · Грузовые масла", "display": "Professional CI-4 10W-40", "article": "MF215841", "viscosity": "10W-40", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Вязкость", "10W-40"], ["API", "CI-4"], ["ACEA", "E6, E7, E9"], ["Тип двигателя", "Дизельный"], ["Тип транспорта", "Грузовой транспорт"], ["Состав", "Синтетическое"], ["Допуски", "CUMMINS CES 20076, CUMMINS CES 20077, DAF MEET REQUIREMENTS, Deutz DQC-III-10 LA, JASO DH-2, MACK EO-N, MAN 3271-1, MAN M3477, MB 226.9, MB 228.51, MTU OIL CATEGORY 3.1, RENAULT RGD, RENAULT RLD-2, RENAULT RXD, VOLVO VDS-3"]], "fits": ["Магистральные тягачи и автобусы", "Дизели с EGR и сажевым фильтром", "Газомоторная техника CNG / LPG", "Техника DAF, MAN, Mercedes-Benz, Renault, Volvo"], "desc": "Всесезонное синтетическое моторное масло OTOMOSHI Professional CI-4 E6/E7/E9 10W-40 предназначено для современных дизельных двигателей, работающих с максимальными нагрузками в удлиненных интервалах замены, в двигателях с системой рециркуляции выхлопных газов, с или без сажевого фильтра, в двигателях с системами снижения выбросов оксидов азота, а также в газомоторных автомобилях на природном (CNG) и сжиженном (LPG) газе.", "popular": false, "image": "images/products/truck-professional-ci4-10w40.webp", "url": "/catalog/gruzovoe-motornoe-maslo/professional/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-professional-ci-4-e6-e7-e9-10w-40/?oid=1863", "shopUrl": "https://shop.otomoshi.com/catalog/gruzovoe-motornoe-maslo/professional/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-professional-ci-4-e6-e7-e9-10w-40/?oid=1863"},
    {"slug": "truck-excava-pro-r1-15w40", "category": "truck", "line": "excava", "eyebrow": "EXCAVA · Грузовые масла", "display": "Excava Pro R1 15W-40", "article": "MF214691", "viscosity": "15W-40", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Вязкость", "15W-40"], ["API", "CF, CH-4, CI-4, SL"], ["ACEA", "A3/B3, A3/B4, E5, E7"], ["Тип двигателя", "Дизельный"], ["Тип транспорта", "Грузовой транспорт"], ["Состав", "Минеральное"], ["Допуски", "CATERPILLAR ECF-2, CUMMINS CES 20076, CUMMINS CES 20077, CUMMINS CES 20078 , DETROIT DIESEL 93K215 , DEUTZ DQC III-10, Global DHD-2, MACK EO-M PLUS, MACK EO-N, MAN M 3275 , MB 228.3, MB 229.1, RENAULT RLD-2, VOLVO VDS-3"]], "fits": ["Магистральные и внедорожные грузовики", "Техника Caterpillar ACERT, Cummins, Detroit Diesel", "Строительная, горная и сельскохозяйственная техника", "Газовые двигатели CNG / LNG"], "desc": "Всесезонное универсальное минеральное моторное масло для тяжелонагруженных дизельных двигателей, работающих в тяжелых условиях эксплуатации. Производится из высококачественных базовых масел с высоким индексом вязкости. Этот смазочный материал предназначено для применения в дизельных двигателях с низким уровнем токсичности отработавших газов, включая двигатели Caterpillar с технологией ACERT.", "popular": false, "image": "images/products/truck-excava-pro-r1-15w40.webp", "url": "/catalog/gruzovoe-motornoe-maslo/excava/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-exsava-pro-r1-15w-40/?oid=2184", "shopUrl": "https://shop.otomoshi.com/catalog/gruzovoe-motornoe-maslo/excava/motornoe-maslo-dlya-gruzovogo-transporta-otomoshi-exsava-pro-r1-15w-40/?oid=2184"},
    {"slug": "transmission-atf-ws", "category": "transmission", "line": "atf", "eyebrow": "ATF · Трансмиссионные жидкости", "display": "ATF WS", "article": "MF210846", "viscosity": "ATF WS", "volumes": ["1 л", "5 л", "20 л", "60 л", "208 л"], "specs": [["Стандарт", "Toyota / Lexus ATF WS"], ["Область применения", "АКПП Aisin-Warner последнего поколения"], ["Тип транспорта", "Коммерческий транспорт, Легковой транспорт"], ["Состав", "Синтетическое"], ["Аналоги", "08886-02305"]], "fits": ["Toyota и Lexus с АКПП Aisin-Warner", "Легковые, коммерческие и внедорожные автомобили", "АКПП, требующие жидкость ATF WS", "Системы ГУР и гидроприводы"], "desc": "Высококачественное трансмиссионное масло для автоматических трансмиссий последнего поколения Aisin-Warner автомобилей Toyota и Lexus. Рекомендовано к использованию в трансмиссиях АКПП легковых, легковых коммерческих, внедорожных автомобилях с системами гидроусилителя рулевого управления и гидроприводом. Трансмиссионная жидкость ATF WS разработана с учетом требований мировых стандартов и обеспечивает выполнение большинства требований OEM–производителей.", "popular": false, "image": "images/products/transmission-atf-ws.webp", "url": "/catalog/transmissionnoe-maslo/akpp/transmissionnaya-zhidkost-otomoshi-atf-ws/?oid=1772", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/akpp/transmissionnaya-zhidkost-otomoshi-atf-ws/?oid=1772"},
    {"slug": "transmission-atf-ws-special", "category": "transmission", "line": "atf", "eyebrow": "ATF · Трансмиссионные жидкости", "display": "ATF WS Special Series", "article": "MF210839", "viscosity": "ATF WS", "volumes": ["4 л"], "specs": [["Стандарт", "Toyota / Lexus ATF WS"], ["Тип транспорта", "Коммерческий транспорт, Легковой транспорт"], ["Состав", "Синтетическое"], ["Серия", "Special Series"], ["Аналоги", "08886-02305"]], "fits": ["Toyota и Lexus с АКПП Aisin-Warner", "Современные АКПП с блокировкой гидротрансформатора", "Легковые, коммерческие и внедорожные автомобили", "Аналоги Toyota 08886-02305"], "desc": "Высококачественное трансмиссионное масло для автоматических трансмиссий последнего поколения Aisin-Warner автомобилей Toyota и Lexus. Трансмиссионная жидкость ATF WS Special series разработана с учетом требований мировых стандартов и обеспечивает выполнение большинства требований OEM–производителей. Имеет низкую степень вязкости и, уменьшая потери на внутреннее сопротивление, способствует сокращению расхода топлива.", "popular": false, "image": "images/products/transmission-atf-ws-special.webp", "url": "/catalog/transmissionnoe-maslo/akpp/transmissionnoe-maslo-atf-ws-special-series-otomoshi/?oid=1771", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/akpp/transmissionnoe-maslo-atf-ws-special-series-otomoshi/?oid=1771"},
    {"slug": "transmission-atf-t4", "category": "transmission", "line": "atf", "eyebrow": "ATF · Трансмиссионные жидкости", "display": "ATF Type T-IV", "article": "MF210785", "viscosity": "ATF T-IV", "volumes": ["1 л", "5 л", "20 л", "60 л", "208 л"], "specs": [["Стандарт", "Toyota ATF Type T-IV"], ["Тип транспорта", "Коммерческий транспорт, Легковой транспорт"], ["Состав", "Синтетическое"], ["Аналоги", "08886-82025"]], "fits": ["Toyota и Lexus с АКПП Aisin-Warner", "Современные АКПП с блокировкой гидротрансформатора", "Легковой и коммерческий транспорт", "Аналоги Toyota 08886-82025"], "desc": "Синтетическая всесезонная универсальная жидкость на основе сбалансированного пакета присадок и базовых масел надёжной степени очистки для широкого диапазона автоматических трансмиссий. Предназначена для использования в современных АКПП грузовых и легковых автомобилей, в том числе с блокировкой гидротрансформатора. Трансмиссионное масло OTOMOSHI ATF type T-IV снижает потери энергии на трение, эффективно отводит тепло от трущихся поверхностей, предохраняя их от износа и заедания.", "popular": false, "image": "images/products/transmission-atf-t4.webp", "url": "/catalog/transmissionnoe-maslo/akpp/transmissionnoe-maslo-otomoshi-atf-type-t-iv/?oid=1766", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/akpp/transmissionnoe-maslo-otomoshi-atf-type-t-iv/?oid=1766"},
    {"slug": "transmission-atf-dex-vi", "category": "transmission", "line": "atf", "eyebrow": "ATF · Трансмиссионные жидкости", "display": "ATF DEX-VI FS", "article": "MF211300", "viscosity": "ATF DEX-VI", "volumes": ["1 л"], "specs": [["Стандарт", "GM Dexron VI"], ["Тип транспорта", "Грузовой транспорт, Легковой транспорт"], ["Состав", "Синтетическое"], ["Допуски", "Aisin Warner AW-1, FORD MERCON LV, FORD MERCON SP, GM DEXRON VI, GM J-60331, GMN 10060, Honda ATF DW-1, Hyundai ATF SP-IV, Infiniti Matic-S, JASO M315-2013 1A-LV, Kia ATF SP-IV, MB 236.41, Mazda ATF FZ, Mazda ATF M-V, Mitsubishi ATF PA, Mitsubishi ATF SP-IV, Nissan Matic-S, Toyota ATF WS (JWS-3324)"]], "fits": ["АКПП последнего поколения GM Dexron VI", "Ford Mercon LV / SP, Honda DW-1, Hyundai/Kia SP-IV", "Toyota ATF WS (JWS-3324), Nissan Matic-S", "Легковые и грузовые автомобили с АКПП"], "desc": "Синтетическая гидравлическая жидкость для автоматических трансмиссий последнего поколения, где требуются рабочие жидкости уровня Dexron VI. Предназначена для применения в автоматических коробках передач легковых и грузовых автомобилей, а также рекомендована к применению в АКПП азиатских производителей, где требуются энергосберегающие масла. Обеспечивает оптимальную работу при низких температурах и холодных запусках.", "popular": false, "image": "images/products/transmission-atf-dex-vi.webp", "url": "/catalog/transmissionnoe-maslo/akpp/transmissionnaya-zhidkost-otomoshi-atf-dex-vi-fs/?oid=2164", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/akpp/transmissionnaya-zhidkost-otomoshi-atf-dex-vi-fs/?oid=2164"},
    {"slug": "transmission-atf-sp-iv", "category": "transmission", "line": "atf", "eyebrow": "ATF · Трансмиссионные жидкости", "display": "ATF SP-IV Fluid", "article": "MF211126", "viscosity": "ATF SP-IV", "volumes": ["1 л"], "specs": [["Стандарт", "Hyundai / Kia SP-IV"], ["Тип транспорта", "Легковой транспорт"], ["Состав", "Синтетическое"], ["Допуски", "Hyundai, Kia"]], "fits": ["Hyundai и Kia с 6-ступенчатыми АКПП A6LF1/2/3, A6GF1, A6MF1/2", "Hyundai и Kia с 8-ступенчатыми АКПП A8LF1/2, A8MF1", "Легковые автомобили и кроссоверы"], "desc": "Синтетическое масло для автоматических коробок передач, предназначенное для 6-ти и 8-ми ступенчатых автоматических коробок передач Hyundai и KIA. OTOMOSHI ATF SP-IV FLUID рекомендуется для всех автомобилей с 6-ступенчатой автоматической коробкой передач Hyundai/KIA A6LF1/2/3, A6GF1, A6MF1/2 и 8-ступенчатой автоматической коробкой передач Hyundai/KIA A8LF1/2, A8MF1.", "popular": false, "image": "images/products/transmission-atf-sp-iv.webp", "url": "/catalog/transmissionnoe-maslo/akpp/transmissionnaya-zhidkost-otomoshi-atf-sp-iv-fluid/?oid=2168", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/akpp/transmissionnaya-zhidkost-otomoshi-atf-sp-iv-fluid/?oid=2168"},
    {"slug": "transmission-cvt-ns-iii", "category": "transmission", "line": "cvt", "eyebrow": "CVT · Трансмиссионные жидкости", "display": "CVT NS-III Fluid", "article": "MF211003", "viscosity": "CVT NS-III", "volumes": ["1 л", "20 л", "60 л", "208 л"], "specs": [["Стандарт", "Nissan CVT NS-3, ATF NS-3"], ["Область применения", "Вариаторы JATCO CVT8 JF016E / JF017E"], ["Тип транспорта", "Легковой транспорт"], ["Состав", "Синтетическое"], ["Допуски", "ATF J4, ATF NS-3, Suzuki CVT Fluid Green-2"]], "fits": ["Вариаторы JATCO CVT8 JF016E / JF017E", "Nissan, Suzuki и другие автомобили с CVT", "Клиноременные бесступенчатые АКПП"], "desc": "Синтетическая трансмиссионная жидкость для бесступенчатых автоматических коробок передач автомобилей клиноременного типа CVTF (Continuously Variable Transmisison Fluid). OTOMOSHI CVT NS-III FLUID является современной жидкостью для вариаторов CVTF, специально разработана для применения в вариаторах JATCO CVT8 JF016E/JF017E. Является жидкостью зеленого цвета.", "popular": false, "image": "images/products/transmission-cvt-ns-iii.webp", "url": "/catalog/transmissionnoe-maslo/akpp/transmissionnoe-maslo-otomoshi-ns-3-cvt-fluid/?oid=1787", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/akpp/transmissionnoe-maslo-otomoshi-ns-3-cvt-fluid/?oid=1787"},
    {"slug": "transmission-gear-gl5-ls-75w140", "category": "transmission", "line": "gear", "eyebrow": "GEAR · Трансмиссионные масла", "display": "Gear GL-5 LS 75W-140", "article": "MF213984", "viscosity": "75W-140", "volumes": ["1 л", "20 л", "208 л"], "specs": [["Вязкость", "75W-140"], ["API", "GL-5"], ["Состав", "Синтетическое"]], "fits": ["Механические КПП и раздаточные коробки", "Гипоидные передачи и задние мосты", "Дифференциалы повышенного трения (Limited Slip)", "Автомобили 4×4, внедорожная и специальная техника"], "desc": "Синтетическое трансмиссионное масло для механических коробок передач, раздаточных коробок передач, гипоидных передач, задних мостов и всех типов дифференциалов, в том числе и для дифференциалов повышенного трения, где требуется масло \"Limited Slip Oil API GL5\". Рекомендуется для автомобилей 4X4 в сегменте PC MO, DO и Off Road.", "popular": false, "image": "images/products/transmission-gear-gl5-ls-75w140.webp", "url": "/catalog/transmissionnoe-maslo/mkpp/transmissionnoe-maslo-otomoshi-gear-gl-5-ls-75w140/?oid=1841", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/mkpp/transmissionnoe-maslo-otomoshi-gear-gl-5-ls-75w140/?oid=1841"},
    {"slug": "transmission-gear-gl4-plus-75w90", "category": "transmission", "line": "gear", "eyebrow": "GEAR · Трансмиссионные масла", "display": "Gear GL-4+ 75W-90", "article": "MF214349", "viscosity": "75W-90", "volumes": ["1 л", "20 л", "208 л"], "specs": [["Вязкость", "75W-90"], ["API", "GL-4/GL-5"], ["Тип транспорта", "Легковой транспорт"], ["Состав", "Синтетическое"]], "fits": ["МКПП легковых автомобилей", "Высоконагруженные трансмиссии", "Синхронизированные коробки передач"], "desc": "Синтетическое трансмиссионное масло высшего качества Otomoshi GEAR GL-4+ 75W-90 для МКПП легковых автомобилей и высоконагруженных систем трансмиссий. Высокий индекс вязкости и широкий диапазон рабочих температур обеспечивает плавное переключение передач в умеренных и тяжелых условиях эксплуатации. Гидролитическая устойчивость, противопенные свойства, термостабильность и постоянство вязкостных характеристик всесезонного масла Otomoshi GEAR GL-4+ 75W-90 значительно повышает эффективность функционирования коробки передач: надежно защищает от чрезмерных…", "popular": false, "image": "images/products/transmission-gear-gl4-plus-75w90.webp", "url": "/catalog/transmissionnoe-maslo/mkpp/transmissionnoe-maslo-otomoshi-gear-gl-4-75w-90/?oid=1847", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/mkpp/transmissionnoe-maslo-otomoshi-gear-gl-4-75w-90/?oid=1847"},
    {"slug": "transmission-gear-gl4-75w80", "category": "transmission", "line": "gear", "eyebrow": "GEAR · Трансмиссионные масла", "display": "Gear GL-4 75W-80", "article": "MF214288", "viscosity": "75W-80", "volumes": ["1 л", "20 л", "208 л"], "specs": [["Вязкость", "75W-80"], ["API", "GL-4"], ["Состав", "Полусинтетическое"]], "fits": ["МКПП легковых и коммерческих автомобилей", "Микроавтобусы и лёгкий коммерческий транспорт", "Трансмиссии с продлённым интервалом обслуживания"], "desc": "Высококачественное всесезонное полусинтетическое трансмиссионное масло GEAR GL-4 75W80 для механических трансмиссионных систем автомобилей. Благодаря своему уникальному составу оно обеспечивает отличные противоизносные и противоабразивные свойства, которые значительно продлевают срок службы технического оборудования даже в самых экстремальных режимах работы, в широком диапазоне температур окружающей среды.", "popular": false, "image": "images/products/transmission-gear-gl4-75w80.webp", "url": "/catalog/transmissionnoe-maslo/mkpp/transmissionnoe-maslo-otomoshi-gear-gl-4-75w-80/?oid=1845", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/mkpp/transmissionnoe-maslo-otomoshi-gear-gl-4-75w-80/?oid=1845"},
    {"slug": "transmission-gear-gl5-ls-75w90", "category": "transmission", "line": "gear", "eyebrow": "GEAR · Трансмиссионные масла", "display": "Gear GL-5 LS 75W-90", "article": "MF214103", "viscosity": "75W-90", "volumes": ["1 л", "20 л", "208 л"], "specs": [["Вязкость", "75W-90"], ["API", "GL-5"], ["Состав", "Синтетическое"]], "fits": ["Механические и раздаточные коробки передач", "Гипоидные передачи и задние мосты", "Дифференциалы повышенного трения (Limited Slip)", "Легковые и высоконагруженные трансмиссии"], "desc": "Трансмиссионное масло GEAR GL-5 LS 75W-90 создано на синтетической основе с использованием уникальной системы присадок специально для легко- и высоконагруженных трансмиссий: механических коробок, раздаточных коробок передач, гипоидных передач, задних мостов. Современные механизмы значительно повысили требования к трансмиссионным маслам.", "popular": false, "image": "images/products/transmission-gear-gl5-ls-75w90.webp", "url": "/catalog/transmissionnoe-maslo/mkpp/transmissionnoe-maslo-otomoshi-gear-gl-5-ls-75w-90/?oid=1843", "shopUrl": "https://shop.otomoshi.com/catalog/transmissionnoe-maslo/mkpp/transmissionnoe-maslo-otomoshi-gear-gl-5-ls-75w-90/?oid=1843"},
    {"slug": "moto-motorbike-4t-10w40", "category": "moto", "line": "motorbike", "eyebrow": "MOTORBIKE · Мото", "display": "Motorbike 4T 10W-40", "article": "MF221053", "viscosity": "4T 10W-40", "volumes": ["1 л"], "specs": [["Вязкость", "10W-40"], ["API", "SP"], ["JASO", "MA2"], ["Тип двигателя", "4-х тактный"], ["Тип транспорта", "Мототехника"], ["Состав", "Синтетическое"]], "fits": ["Мотоциклы для мотокросса и эндуро", "Квадроциклы, SxS и снегоходы", "4-тактные двигатели воздушного и водяного охлаждения", "Двигатели 156fmi, 165fmm, 166fmm, 172fmm, 177fmm"], "desc": "OTOMOSHI Motorbike 4T 10W-40 Offroad Racing синтетическое моторное масло для 4х-тактных двигателей универсального применения. Для эксплуатации разнообразной мототехники на бездорожье. Подходит для мотокросса, мотоциклов эндуро (156fmi, 165fmm, 166fmm, 172fmm, 177fmm), квадроциклов, SxS и снегоходов с муфтой сцепления, работающей в масле, и без нее, воздушного и водяного охлаждения.", "popular": false, "image": "images/products/moto-motorbike-4t-10w40.webp", "url": "/catalog/moto-masla/4t/motornoe-maslo-otomoshi-motorbike-4t-offroad-racing-10w-40/?oid=1981", "shopUrl": "https://shop.otomoshi.com/catalog/moto-masla/4t/motornoe-maslo-otomoshi-motorbike-4t-offroad-racing-10w-40/?oid=1981"},
    {"slug": "moto-motorbike-4t-10w50", "category": "moto", "line": "motorbike", "eyebrow": "MOTORBIKE · Мото", "display": "Motorbike 4T 10W-50", "article": "MF221067", "viscosity": "4T 10W-50", "volumes": ["1 л"], "specs": [["Вязкость", "10W-50"], ["API", "SN Plus"], ["JASO", "MA2"], ["Тип двигателя", "4-х тактный"], ["Тип транспорта", "Мототехника"], ["Состав", "Синтетическое"]], "fits": ["Мотоциклы для мотокросса и эндуро", "Гоночная мототехника для бездорожья", "Квадроциклы, SxS и снегоходы", "Высоконагруженные 4-тактные двигатели"], "desc": "OTOMOSHI Motorbike 4T 10W-50 Offroad Racing синтетическое моторное масло для 4х-тактных двигателей универсального применения. Подходит для мотокросса, мотоциклов эндуро (156fmi, 165fmm, 166fmm, 172fmm, 177fmm), квадроциклов, SxS и снегоходов. Для эксплуатации гоночной мототехники на бездорожье, высоконагруженных мотоциклетных двигателей с муфтой сцепления, работающей в масле, и без нее, воздушного и водяного охлаждения.", "popular": false, "image": "images/products/moto-motorbike-4t-10w50.webp", "url": "/catalog/moto-masla/4t/motornoe-maslo-otomoshi-motorbike-4t-offroad-racing-10w-50/?oid=1983", "shopUrl": "https://shop.otomoshi.com/catalog/moto-masla/4t/motornoe-maslo-otomoshi-motorbike-4t-offroad-racing-10w-50/?oid=1983"},
    {"slug": "moto-motorbike-4t-5w40", "category": "moto", "line": "motorbike", "eyebrow": "MOTORBIKE · Мото", "display": "Motorbike 4T 5W-40", "article": "MF221081", "viscosity": "4T 5W-40", "volumes": ["1 л"], "specs": [["Вязкость", "5W-40"], ["API", "SP"], ["JASO", "MA2"], ["Тип двигателя", "4-х тактный"], ["Тип транспорта", "Мототехника"], ["Состав", "Полностью синтетическое"]], "fits": ["Мотоциклы для мотокросса и эндуро", "Квадроциклы, SxS и снегоходы", "4-тактные двигатели воздушного и водяного охлаждения", "Двигатели 156fmi, 165fmm, 166fmm, 172fmm, 177fmm"], "desc": "OTOMOSHI Motorbike 4T 5W-40 Offroad Racing синтетическое моторное масло для 4х-тактных двигателей универсального применения. Подходит для мотокросса, мотоциклов эндуро (156fmi, 165fmm, 166fmm, 172fmm, 177fmm), квадроциклов, SxS и снегоходов. Для эксплуатации гоночной мототехники на бездорожье, высоконагруженных мотоциклетных двигателей с муфтой сцепления, работающей в масле, и без нее, воздушного и водяного охлаждения.", "popular": false, "image": "images/products/moto-motorbike-4t-5w40.webp", "url": "/catalog/moto-masla/4t/motornoe-maslo-otomoshi-motorbike-4t-offroad-racing-5w-40/?oid=1985", "shopUrl": "https://shop.otomoshi.com/catalog/moto-masla/4t/motornoe-maslo-otomoshi-motorbike-4t-offroad-racing-5w-40/?oid=1985"},
    {"slug": "moto-motorbike-4t-10w60", "category": "moto", "line": "motorbike", "eyebrow": "MOTORBIKE · Мото", "display": "Motorbike 4T 10W-60", "article": "MF221095", "viscosity": "4T 10W-60", "volumes": ["1 л"], "specs": [["Вязкость", "10W-60"], ["API", "SN Plus"], ["JASO", "MA2"], ["Тип двигателя", "4-х тактный"], ["Тип транспорта", "Мототехника"], ["Состав", "Синтетическое"]], "fits": ["Специально подготовленные гоночные мотоциклы", "Мотокросс, эндуро, квадроциклы, SxS и снегоходы", "Высокофорсированные 4-тактные двигатели"], "desc": "OTOMOSHI Motorbike 4T 10W-60 Offroad Racing синтетическое моторное масло для 4х-тактных двигателей универсального применения. Предназначено для специально подготовленных двигателей мотоциклов. Подходит для мотокросса, мотоциклов эндуро, квадроциклов, SxS и снегоходов.", "popular": false, "image": "images/products/moto-motorbike-4t-10w60.webp", "url": "/catalog/moto-masla/4t/motornoe-maslo-otomoshi-motorbike-4t-offroad-racing-10w-60/?oid=1987", "shopUrl": "https://shop.otomoshi.com/catalog/moto-masla/4t/motornoe-maslo-otomoshi-motorbike-4t-offroad-racing-10w-60/?oid=1987"},
    {"slug": "moto-outboard-bio-2t", "category": "moto", "line": "outboard", "eyebrow": "OUTBOARD · Мото", "display": "Outboard Bio 2T", "article": "MF219601", "viscosity": "2T Bio", "volumes": ["1 л"], "specs": [["API", "TC"], ["JASO", "FB"], ["NMMA", "TC-W3"], ["Тип двигателя", "2-тактный"], ["Состав", "Биоразлагаемое"]], "fits": ["Двухтактные лодочные моторы (Outboard)", "Системы непосредственного и предкамерного впрыска", "Раздельная и совмещённая смазка", "BRP, Evinrude, Johnson, Mariner, Mercury, Suzuki, Tohatsu, Yamaha"], "desc": "Биоразлагаемое масло, предназначенное для современных двухтактных лодочных двигателей, оснащенных системой непосредственного или предкамерного впрыска. Подходит для раздельных и совмещенных систем смазки двигателя. Может применяться с различными системами смешивания с топливом: BRP, EVINRYDE, JOHNSON, MARINER, MERCURY, SEAGULL, SELVA, SUZUKI, TOHATSU, YAMAHA и др.", "popular": false, "image": "images/products/moto-outboard-bio-2t.webp", "url": "/catalog/moto-masla/2t/motornoe-maslo-otomoshi-outboard-bio-2t/?oid=1979", "shopUrl": "https://shop.otomoshi.com/catalog/moto-masla/2t/motornoe-maslo-otomoshi-outboard-bio-2t/?oid=1979"},
    {"slug": "moto-garden-2t", "category": "moto", "line": "garden", "eyebrow": "GARDEN · Мото", "display": "Garden 2T", "article": "MF220009", "viscosity": "2T Garden", "volumes": ["1 л"], "specs": [["API", "TC"], ["JASO", "FC"], ["ISO", "L-EGC"], ["Тип двигателя", "2-тактный"], ["Состав", "Минерально-синтетическое"], ["Пропорция смешивания", "1:50 или по рекомендации производителя"]], "fits": ["Двухтактные двигатели мотоциклов, мопедов и скутеров", "Газонокосилки, бензогенераторы и бензопилы", "Смешанная и раздельная система смазки", "Пропорция смешивания 1:50 или по рекомендации производителя"], "desc": "Минерально-синтетическое 2-х тактное моторное масло со специальным пакетом присадок. Для смешанной и раздельной системы смазки. Для 2-х тактных двигателей мотоциклов, мопедов, скутеров, газонокосилок, бензогенераторов и бензопил. Самосмешиваемо с топливом, рекомендуется использовать в пропорции 1:50 или в соответствии с рекомендациями производителей техники.", "popular": false, "image": "images/products/moto-garden-2t.webp", "url": "/catalog/moto-masla/2t/motornoe-maslo-otomoshi-garden-2t/?oid=1977", "shopUrl": "https://shop.otomoshi.com/catalog/moto-masla/2t/motornoe-maslo-otomoshi-garden-2t/?oid=1977"},
    {"slug": "hydraulic-hlp-vg32", "category": "hydraulic", "line": "hlp", "eyebrow": "HLP · Гидравлические масла", "display": "Hydraulic HLP VG-32", "article": "MF217456", "viscosity": "HLP VG-32", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 32"], ["Тип", "HLP"], ["Стандарт", "DIN 51524-2 (HLP)"], ["Состав", "Минеральное"]], "fits": ["Гидравлические системы мобильной и стационарной техники", "Малонагруженные передачи и системы циркуляции", "Станки, прессы, экскаваторы и погрузчики", "Оборудование, рассчитанное на класс HLP"], "desc": "OTOMOSHI Hydraulic HLP VG-32 - высококачественное минеральное масло разработано для гидравлических систем, маломощных передач и систем циркуляции, которым рекомендован класс масла HLP. Всесезонная рабочая жидкость для гидравлики надежно защищает от износа, устойчива к окислению и обладает отличной термической и гидролитической стабильностью.", "popular": false, "image": "images/products/hydraulic-hlp-vg32.webp", "url": "/catalog/gidravlicheskie-masla/hlp/gidravlicheskoe-maslo-hydraulic-hlp-vg-32-otomoshi/?oid=1868", "shopUrl": "https://shop.otomoshi.com/catalog/gidravlicheskie-masla/hlp/gidravlicheskoe-maslo-hydraulic-hlp-vg-32-otomoshi/?oid=1868"},
    {"slug": "hydraulic-hlp-vg46", "category": "hydraulic", "line": "hlp", "eyebrow": "HLP · Гидравлические масла", "display": "Hydraulic HLP VG-46", "article": "MF217494", "viscosity": "HLP VG-46", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 46"], ["Тип", "HLP"], ["Стандарт", "DIN 51524-2 (HLP)"], ["Состав", "Минеральное"]], "fits": ["Гидравлические системы мобильной и стационарной техники", "Малонагруженные передачи и системы циркуляции", "Станки, прессы, экскаваторы и погрузчики", "Оборудование, рассчитанное на класс HLP"], "desc": "Всесезонное масло Otomoshi Hydraulic HLP VG-46 на минеральной основе разработано для гидравлических систем, маломощных передач и систем циркуляции в оборудовании отечественного и зарубежного производства. Отличается высокими рабочими показателями и широким спектром применения, благодаря уникальной технологии изготовления и современному пакету присадок. Гидравлическая жидкость Hydraulic HLP VG-46 содержит активные антикоррозийные, противоизносные и антипенные присадки.", "popular": false, "image": "images/products/hydraulic-hlp-vg46.webp", "url": "/catalog/gidravlicheskie-masla/hlp/gidravlicheskoe-maslo-hydraulic-hlp-vg-46-otomoshi/?oid=1871", "shopUrl": "https://shop.otomoshi.com/catalog/gidravlicheskie-masla/hlp/gidravlicheskoe-maslo-hydraulic-hlp-vg-46-otomoshi/?oid=1871"},
    {"slug": "hydraulic-hvlp-vg32", "category": "hydraulic", "line": "hvlp", "eyebrow": "HVLP · Гидравлические масла", "display": "Hydraulic HVLP VG-32", "article": "по запросу", "viscosity": "HVLP VG-32", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 32"], ["Тип", "HVLP"], ["Стандарт", "DIN 51524-3 (HVLP)"], ["Состав", "Полусинтетическое"]], "fits": ["Гидравлика, работающая при низких и высоких температурах", "Горнодобывающая, строительная, лесозаготовительная техника", "Муниципальная техника и гидроприводы стационарного оборудования", "Гидравлические насосы различного типа"], "desc": "Всесезонное гидравлическое полусинтетическое масло с высокими вязкостно-температурными характеристиками предназначено для применения в любых гидравлических системах, для которых типичны как низкие, так и высокие температуры эксплуатации. Разработано для гидравлических систем мобильной техники: горнодобывающая, строительная, лесозаготовительная и различная муниципальная техника, для гидроприводов стационарного оборудования, работающего на открытом воздухе, для применения в различных гидравлических насосах.", "popular": false, "image": "images/products/hydraulic-hvlp-vg32.webp", "url": "/catalog/gidravlicheskie-masla/hvlp/gidravlicheskoe-maslo-hydraulic-hvlp-vg-32-otomoshi/?oid=2131", "shopUrl": "https://shop.otomoshi.com/catalog/gidravlicheskie-masla/hvlp/gidravlicheskoe-maslo-hydraulic-hvlp-vg-32-otomoshi/?oid=2131"},
    {"slug": "hydraulic-hvlp-vg46", "category": "hydraulic", "line": "hvlp", "eyebrow": "HVLP · Гидравлические масла", "display": "Hydraulic HVLP VG-46", "article": "по запросу", "viscosity": "HVLP VG-46", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 46"], ["Тип", "HVLP"], ["Стандарт", "DIN 51524-3 (HVLP)"], ["Состав", "Полусинтетическое"]], "fits": ["Гидравлика, работающая при низких и высоких температурах", "Горнодобывающая, строительная, лесозаготовительная техника", "Муниципальная техника и гидроприводы стационарного оборудования", "Гидравлические насосы различного типа"], "desc": "Всесезонное гидравлическое полусинтетическое масло с высокими вязкостно-температурными характеристиками предназначено для применения в любых гидравлических системах, для которых типичны как низкие, так и высокие температуры эксплуатации. Разработано для гидравлических систем мобильной техники: горнодобывающая, строительная, лесозаготовительная и различная муниципальная техника, для гидроприводов стационарного оборудования, работающего на открытом воздухе, для применения в различных гидравлических насосах.", "popular": false, "image": "images/products/hydraulic-hvlp-vg46.webp", "url": "/catalog/gidravlicheskie-masla/hvlp/gidravlicheskoe-maslo-hydraulic-hvlp-vg-46-otomoshi/?oid=2135", "shopUrl": "https://shop.otomoshi.com/catalog/gidravlicheskie-masla/hvlp/gidravlicheskoe-maslo-hydraulic-hvlp-vg-46-otomoshi/?oid=2135"},
    {"slug": "hydraulic-hvlp-vg100", "category": "hydraulic", "line": "hvlp", "eyebrow": "HVLP · Гидравлические масла", "display": "Hydraulic HVLP VG-100", "article": "по запросу", "viscosity": "HVLP VG-100", "volumes": ["20 л", "60 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 100"], ["Тип", "HVLP"], ["Стандарт", "DIN 51524-3 (HVLP)"], ["Состав", "Полусинтетическое"]], "fits": ["Гидравлика, работающая при низких и высоких температурах", "Горнодобывающая, строительная, лесозаготовительная техника", "Муниципальная техника и гидроприводы стационарного оборудования", "Гидравлические насосы различного типа"], "desc": "Всесезонное гидравлическое полусинтетическое масло с высокими вязкостно-температурными характеристиками предназначено для применения в любых гидравлических системах, для которых типичны как низкие, так и высокие температуры эксплуатации. Разработано для гидравлических систем мобильной техники: горнодобывающая, строительная, лесозаготовительная и различная муниципальная техника, для гидроприводов стационарного оборудования, работающего на открытом воздухе, для применения в различных гидравлических насосах.", "popular": false, "image": "images/products/hydraulic-hvlp-vg100.webp", "url": "/catalog/gidravlicheskie-masla/hvlp/gidravlicheskoe-maslo-hydraulic-hvlp-vg-100-otomoshi/?oid=2143", "shopUrl": "https://shop.otomoshi.com/catalog/gidravlicheskie-masla/hvlp/gidravlicheskoe-maslo-hydraulic-hvlp-vg-100-otomoshi/?oid=2143"},
    {"slug": "industrial-iso-vg32", "category": "industrial", "line": "industrial", "eyebrow": "INDUSTRIAL · Индустриальные масла", "display": "Industrial 32", "article": "по запросу", "viscosity": "ISO 32", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 32"], ["Тип", "Industrial"], ["Стандарт", "DIN 51502 CG, DIN 51517-3 CLP, DIN 51524-2 HLP"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Минеральное"], ["Допуски", "CINCINNATI MACHINE P-47 (ISO VG 68), CINCINNATI MACHINE P-50 (ISO VG 220), CINCINNATI MACHINE P-53 (ISO VG 32)"]], "fits": ["Направляющие скольжения станков (линейные и ротационные)", "Гидравлические системы и редукторы", "Промышленное оборудование с ISO VG 32", "Станки Cincinnati Machine P-53"], "desc": "Высококачественное индустриальное масло для смазывания направляющих скольжения (линейных и ротационных типов) станочного оборудования, систем гидравлики и редукторов.", "popular": false, "image": "images/products/industrial-iso-vg32.webp", "url": "/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-32/?oid=2320", "shopUrl": "https://shop.otomoshi.com/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-32/?oid=2320"},
    {"slug": "industrial-iso-vg46", "category": "industrial", "line": "industrial", "eyebrow": "INDUSTRIAL · Индустриальные масла", "display": "Industrial 46", "article": "по запросу", "viscosity": "ISO 46", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 46"], ["Тип", "Industrial"], ["Стандарт", "DIN 51502 CG, DIN 51517-3 CLP, DIN 51524-2 HLP"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Минеральное"], ["Допуски", "CINCINNATI MACHINE P-47 (ISO VG 68), CINCINNATI MACHINE P-50 (ISO VG 220), CINCINNATI MACHINE P-53 (ISO VG 32)"]], "fits": ["Направляющие скольжения станков (линейные и ротационные)", "Гидравлические системы и редукторы", "Промышленное оборудование с ISO VG 46"], "desc": "Высококачественное индустриальное масло для смазывания направляющих скольжения (линейных и ротационных типов) станочного оборудования, систем гидравлики и редукторов.", "popular": false, "image": "images/products/industrial-iso-vg46.webp", "url": "/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-46/?oid=2323", "shopUrl": "https://shop.otomoshi.com/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-46/?oid=2323"},
    {"slug": "industrial-iso-vg68", "category": "industrial", "line": "industrial", "eyebrow": "INDUSTRIAL · Индустриальные масла", "display": "Industrial 68", "article": "по запросу", "viscosity": "ISO 68", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 68"], ["Тип", "Industrial"], ["Стандарт", "DIN 51502 CG, DIN 51517-3 CLP, DIN 51524-2 HLP"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Минеральное"], ["Допуски", "CINCINNATI MACHINE P-47 (ISO VG 68), CINCINNATI MACHINE P-50 (ISO VG 220), CINCINNATI MACHINE P-53 (ISO VG 32)"]], "fits": ["Направляющие скольжения станков (линейные и ротационные)", "Гидравлические системы и редукторы", "Промышленное оборудование с ISO VG 68", "Станки Cincinnati Machine P-47"], "desc": "Высококачественное индустриальное масло для смазывания направляющих скольжения (линейных и ротационных типов) станочного оборудования, систем гидравлики и редукторов.", "popular": false, "image": "images/products/industrial-iso-vg68.webp", "url": "/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-68/?oid=2326", "shopUrl": "https://shop.otomoshi.com/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-68/?oid=2326"},
    {"slug": "industrial-iso-vg100", "category": "industrial", "line": "industrial", "eyebrow": "INDUSTRIAL · Индустриальные масла", "display": "Industrial 100", "article": "по запросу", "viscosity": "ISO 100", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 100"], ["Тип", "Industrial"], ["Стандарт", "DIN 51502 CG"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Минеральное"]], "fits": ["Направляющие скольжения станков (линейные и ротационные)", "Гидравлические системы и редукторы", "Промышленное оборудование с ISO VG 100"], "desc": "Высококачественное индустриальное масло для смазывания направляющих скольжения (линейных и ротационных типов) станочного оборудования, систем гидравлики и редукторов.", "popular": false, "image": "images/products/industrial-iso-vg100.webp", "url": "/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-100/?oid=2329", "shopUrl": "https://shop.otomoshi.com/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-100/?oid=2329"},
    {"slug": "industrial-iso-vg150", "category": "industrial", "line": "industrial", "eyebrow": "INDUSTRIAL · Индустриальные масла", "display": "Industrial 150", "article": "по запросу", "viscosity": "ISO 150", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 150"], ["Тип", "Industrial"], ["Стандарт", "DIN 51502 CG, DIN 51517-3 CLP, DIN 51524-2 HLP"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Минеральное"], ["Допуски", "CINCINNATI MACHINE P-47 (ISO VG 68), CINCINNATI MACHINE P-50 (ISO VG 220), CINCINNATI MACHINE P-53 (ISO VG 32)"]], "fits": ["Направляющие скольжения станков (линейные и ротационные)", "Гидравлические системы и редукторы", "Промышленное оборудование с ISO VG 150"], "desc": "Высококачественное индустриальное масло для смазывания направляющих скольжения (линейных и ротационных типов) станочного оборудования, систем гидравлики и редукторов.", "popular": false, "image": "images/products/industrial-iso-vg150.webp", "url": "/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-150/?oid=2332", "shopUrl": "https://shop.otomoshi.com/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-150/?oid=2332"},
    {"slug": "industrial-iso-vg220", "category": "industrial", "line": "industrial", "eyebrow": "INDUSTRIAL · Индустриальные масла", "display": "Industrial 220", "article": "по запросу", "viscosity": "ISO 220", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 220"], ["Тип", "Industrial"], ["Стандарт", "DIN 51502 CG, DIN 51517-3 CLP, DIN 51524-2 HLP"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Минеральное"], ["Допуски", "CINCINNATI MACHINE P-47 (ISO VG 68), CINCINNATI MACHINE P-50 (ISO VG 220), CINCINNATI MACHINE P-53 (ISO VG 32)"]], "fits": ["Направляющие скольжения станков (линейные и ротационные)", "Гидравлические системы и редукторы", "Промышленное оборудование с ISO VG 220", "Станки Cincinnati Machine P-50"], "desc": "Высококачественное индустриальное масло для смазывания направляющих скольжения (линейных и ротационных типов) станочного оборудования, систем гидравлики и редукторов.", "popular": false, "image": "images/products/industrial-iso-vg220.webp", "url": "/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-220/?oid=2335", "shopUrl": "https://shop.otomoshi.com/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-industrial-220/?oid=2335"},
    {"slug": "industrial-izorol-68", "category": "industrial", "line": "izorol", "eyebrow": "IZOROL · Индустриальные масла", "display": "Izorol 68", "article": "по запросу", "viscosity": "ISO 68", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 68"], ["Тип", "Izorol"], ["Стандарт", "DIN 51502 CG"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Минеральное"]], "fits": ["Роликовые, конвейерные и соединительные цепи", "Открытые зубчатые передачи и зубчатые колёса", "Подшипники скольжения и качения", "Узлы с малыми нагрузками и невысокими скоростями"], "desc": "Универсальное минеральное масло, предназначенное для смазывания роликовых, конвейерных, соединительных цепей, открытых зубчатых передач, зубчатых колес, подшипников скольжения и качения, работающих в условиях малых нагрузок и невысоких скоростей.", "popular": false, "image": "images/products/industrial-izorol-68.webp", "url": "/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-izorol-68/?oid=2338", "shopUrl": "https://shop.otomoshi.com/catalog/industrialnye-masla/industrialnoe-maslo-otomoshi-izorol-68/?oid=2338"},
    {"slug": "compressor-comp-rs46", "category": "compressor", "line": "comp", "eyebrow": "COMP · Компрессорные масла", "display": "Comp RS-46", "article": "по запросу", "viscosity": "RS-46", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 46"], ["Тип", "Comp RS"], ["ISO", "6743-3A-L DAJ"], ["Стандарт", "DIN 51506 VDL, SAE MS 1003"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Синтетическое"], ["Допуски", "GM LJ-3"]], "fits": ["Современные винтовые (роторные) компрессоры", "Предприятия энергетики, металлургии и нефтехимии", "Машиностроение и строительная индустрия"], "desc": "Для применения в современных винтовых (роторных) компрессорах, эксплуатируемых на предприятиях энергетической, металлургической, нефтяной, химической, строительной, машиностроительной и других видов промышленности.", "popular": false, "image": "images/products/compressor-comp-rs46.webp", "url": "/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-rs-46/?oid=3442", "shopUrl": "https://shop.otomoshi.com/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-rs-46/?oid=3442"},
    {"slug": "compressor-comp-rs68", "category": "compressor", "line": "comp", "eyebrow": "COMP · Компрессорные масла", "display": "Comp RS-68", "article": "по запросу", "viscosity": "RS-68", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 68"], ["Тип", "Comp RS"], ["ISO", "6743-3A-L DAJ"], ["Стандарт", "DIN 51506 VDL, SAE MS 1003"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Синтетическое"], ["Допуски", "GM LJ-3"]], "fits": ["Современные винтовые (роторные) компрессоры", "Предприятия энергетики, металлургии и нефтехимии", "Машиностроение и строительная индустрия"], "desc": "Для применения в современных винтовых (роторных) компрессорах, эксплуатируемых на предприятиях энергетической, металлургической, нефтяной, химической, строительной, машиностроительной и других видов промышленности.", "popular": false, "image": "images/products/compressor-comp-rs68.webp", "url": "/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-rs-68/?oid=3445", "shopUrl": "https://shop.otomoshi.com/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-rs-68/?oid=3445"},
    {"slug": "compressor-comp-rc46", "category": "compressor", "line": "comp", "eyebrow": "COMP · Компрессорные масла", "display": "Comp RC-46", "article": "по запросу", "viscosity": "RC-46", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 46"], ["Тип", "Comp RC"], ["ISO", "6743-3A-L DAH"], ["Стандарт", "DIN 51506 VDL, SAE MS 1003"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Минеральное"], ["Допуски", "GM LJ-1"]], "fits": ["Современные винтовые (роторные) компрессоры", "Предприятия энергетики, металлургии и нефтехимии", "Машиностроение и строительная индустрия"], "desc": "Минеральное масло для винтовых (роторных) компрессоров, эксплуатируемых на предприятиях энергетической, металлургической, нефтяной, химической, строительной, машиностроительной и других видов промышленности.", "popular": false, "image": "images/products/compressor-comp-rc46.webp", "url": "/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-rc-46/?oid=3433", "shopUrl": "https://shop.otomoshi.com/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-rc-46/?oid=3433"},
    {"slug": "compressor-comp-ps68", "category": "compressor", "line": "comp", "eyebrow": "COMP · Компрессорные масла", "display": "Comp PS-68", "article": "по запросу", "viscosity": "PS-68", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 68"], ["Тип", "Comp PS"], ["ISO", "6743-3A-L DAB"], ["Стандарт", "DIN 51506 VDL"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Синтетическое"], ["Допуски", "GM LJ-3"]], "fits": ["Современные поршневые компрессоры", "Предприятия энергетики, металлургии и нефтехимии", "Машиностроение и строительная индустрия"], "desc": "Для применения в современных поршневых компрессорах, эксплуатируемых на предприятиях энергетической, металлургической, нефтяной, химической, строительной, машиностроительной и других видов промышленности.", "popular": false, "image": "images/products/compressor-comp-ps68.webp", "url": "/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-ps-68/?oid=3454", "shopUrl": "https://shop.otomoshi.com/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-ps-68/?oid=3454"},
    {"slug": "compressor-comp-pc150", "category": "compressor", "line": "comp", "eyebrow": "COMP · Компрессорные масла", "display": "Comp PC-150", "article": "по запросу", "viscosity": "PC-150", "volumes": ["20 л", "208 л"], "specs": [["Класс вязкости", "ISO VG 150"], ["Тип", "Comp PC"], ["ISO", "6743-3A-L DAA"], ["Стандарт", "DIN 51506 VDL, SAE MS 1003"], ["Тип транспорта", "Промышленное оборудование"], ["Состав", "Минеральное"], ["Допуски", "GM LJ-1"]], "fits": ["Современные поршневые компрессоры", "Предприятия энергетики, металлургии и нефтехимии", "Машиностроение и строительная индустрия"], "desc": "Для применения в современных поршневых компрессорах, эксплуатируемых на предприятиях энергетической, металлургической, нефтяной, химической, строительной, машиностроительной и других видов промышленности.", "popular": false, "image": "images/products/compressor-comp-pc150.webp", "url": "/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-pc-150/?oid=3451", "shopUrl": "https://shop.otomoshi.com/catalog/kompressornye-masla/kompressornoe-maslo-otomoshi-comp-pc-150/?oid=3451"},
    {"slug": "coolant-g12-plus-red", "category": "coolant", "line": "coolant", "eyebrow": "COOLER FLUID · Антифризы", "display": "Cooler Fluid G12+ Red", "article": "F221599R", "viscosity": "G12+", "volumes": ["1 кг", "5 кг", "10 кг", "20 кг", "60 кг", "220 кг"], "specs": [["Тип", "G12+ / G12 (карбоксилатный)"], ["Стандарт", "ASTM D3306"], ["Цвет", "Красный"], ["Состав", "Этиленгликоль"], ["Срок службы", "до 5 лет"]], "fits": ["Системы охлаждения бензиновых и дизельных двигателей", "Легковые и коммерческие автомобили", "Алюминиевые радиаторы, блоки и головки цилиндров", "Автомобили с допуском VW TL-774-D/F (G12+)"], "desc": "Высокоэффективная охлаждающая жидкость на основе этиленгликоля для автомобильных систем охлаждения. Соответствует ASTM D3306 и допускам ведущих автопроизводителей, включая VW/Audi/SEAT/Skoda TL-774-D/F (G12+), BMW GS 94000, Mercedes-Benz 325.3, Ford WSS-M97B44-D и GM GMW 3420. Защищает систему от коррозии, перегрева и замерзания.", "popular": false, "image": "images/products/coolant-g12-plus-red.webp", "url": "/catalog/antifriz/red/antifriz-otomoshi-cooler-fluid-g12-g12-red/?oid=2013", "shopUrl": "https://shop.otomoshi.com/catalog/antifriz/red/antifriz-otomoshi-cooler-fluid-g12-g12-red/?oid=2013"},
    {"slug": "coolant-g11-green", "category": "coolant", "line": "coolant", "eyebrow": "COOLER FLUID · Антифризы", "display": "Cooler Fluid G11 Green", "article": "F221543G", "viscosity": "G11", "volumes": ["1 кг", "5 кг", "20 кг", "60 кг", "220 кг"], "specs": [["Тип", "G11 (гибридный)"], ["Стандарт", "ASTM D3306, ASTM D4985"], ["Цвет", "Зелёный"], ["Состав", "Этиленгликоль"]], "fits": ["Системы охлаждения бензиновых и дизельных двигателей", "Легковые и коммерческие автомобили", "Алюминиевые и чугунные радиаторы", "Автомобили с допусками VW TL-774C, Mercedes-Benz 325.0"], "desc": "Высокоэффективная охлаждающая жидкость на основе этиленгликоля для систем охлаждения бензиновых и дизельных двигателей. Соответствует ASTM D3306, ASTM D4985 и допускам Mercedes-Benz 325.0/325.2, Volkswagen TL-774C, BMW N 600 69.0, Ford ESD-M97B49-A. Подходит для легкомоторного транспорта, в том числе с алюминиевыми сплавами.", "popular": false, "image": "images/products/coolant-g11-green.webp", "url": "/catalog/antifriz/green/antifriz-otomoshi-cooler-fluid-g11-green/?oid=2019", "shopUrl": "https://shop.otomoshi.com/catalog/antifriz/green/antifriz-otomoshi-cooler-fluid-g11-green/?oid=2019"},
    {"slug": "grease-litix-l-ms2", "category": "grease", "line": "litix", "eyebrow": "LITIX · Пластичные смазки", "display": "Grease Litix L MS 2", "article": "QF217081", "viscosity": "NLGI 2", "volumes": ["0,4 кг"], "specs": [["Стандарт", "DIN 51502"], ["Маркировка по DIN", "KPF 2 K-45"], ["Класс", "NLGI 2"], ["Присадки", "EP2"], ["Состав", "Минеральное"], ["Температурный диапазон", "от −30 °C до +120 °C (кратковременно до +150 °C)"]], "fits": ["ШРУСы, карданные шарниры и подшипники", "Узлы с ударными нагрузками и вибрацией", "Транспорт, сельхозтехника и внедорожная техника", "Влажные, пыльные и сухие условия эксплуатации"], "desc": "Универсальная литиево-кальциевая консистентная смазка для работы под экстремальным давлением с дисульфидом молибдена и противозадирными свойствами на основе минеральных базовых масел, загущенных литиевым мылом с добавлением пакета EP-присадок. Разработанная для смазки различных механизмов с ударными нагрузками или вибрацией на транспорте, в сельском хозяйстве и внедорожной технике, работающих во влажных, пыльных и/или сухих условиях. Диапазон рабочих температур от -30°C до +120°C (с кратковременным повышением до +150°C).", "popular": false, "image": "images/products/grease-litix-l-ms2.webp", "url": "/catalog/smazki/universalnye-smazki/litievaya-smazka-s-napolnitelem-otomoshi-grease-litix-l-ms-2/?oid=1995", "shopUrl": "https://shop.otomoshi.com/catalog/smazki/universalnye-smazki/litievaya-smazka-s-napolnitelem-otomoshi-grease-litix-l-ms-2/?oid=1995"},
    {"slug": "grease-litix-l-ep2", "category": "grease", "line": "litix", "eyebrow": "LITIX · Пластичные смазки", "display": "Grease Litix L EP 2", "article": "QF217074", "viscosity": "NLGI 2", "volumes": ["0,4 кг"], "specs": [["Стандарт", "DIN 51502"], ["Маркировка по DIN", "KP 2 K-30"], ["Класс", "NLGI 2"], ["Присадки", "EP2"], ["Состав", "Минеральное"], ["Температурный диапазон", "от −30 °C до +120 °C"]], "fits": ["Нагруженные скользящие опоры и роликовые подшипники", "Ступичные подшипники и универсальные шарниры", "Шасси и ходовая часть транспорта", "Сельскохозяйственная и внедорожная техника"], "desc": "Универсальная литиево-кальциевая смазка общего назначения с противозадирными свойствами на основе минеральных базовых масел, загущенных литиевым мылом с добавлением пакета EP-присадок. Данный продукт обладает высокими трибологическими свойствами, способен работать в широком диапазоне температур. Диапазон рабочих температур от -30°C до +120°C.", "popular": false, "image": "images/products/grease-litix-l-ep2.webp", "url": "/catalog/smazki/universalnye-smazki/litievaya-smazka-otomoshi-grease-litix-l-ep-2/?oid=1993", "shopUrl": "https://shop.otomoshi.com/catalog/smazki/universalnye-smazki/litievaya-smazka-otomoshi-grease-litix-l-ep-2/?oid=1993"},
    {"slug": "grease-litix-complex-hx2", "category": "grease", "line": "litix", "eyebrow": "LITIX · Пластичные смазки", "display": "Grease Litix Complex HX 2", "article": "по запросу", "viscosity": "NLGI 2", "volumes": ["0,4 кг"], "specs": [["Стандарт", "DIN 51502"], ["Маркировка по DIN", "KP 2 K-30"], ["Класс", "NLGI 2"], ["Присадки", "EP2"], ["Состав", "Минеральное"]], "fits": ["Высокотемпературные узлы трения под высокими нагрузками", "Подшипники скольжения, роликовые и шариковые подшипники", "Ступичные подшипники и карданные шарниры", "Транспорт, сельхозтехника и промышленное оборудование"], "desc": "Многоцелевая высокотемпературная смазка с высокой стойкостью к выдавливанию с загустителем на основе литиевого комплекса и высоковязком минеральном базовом масле с противозадирным пакетом присадок (EP-присадок). Предназначена для смазки узлов трения, работающих при высоких нагрузках и температурах, когда использование обычных литиевых мыльных смазок ограничено.", "popular": false, "image": "images/products/grease-litix-complex-hx2.webp", "url": "/catalog/smazki/universalnye-smazki/litievaya-mnogotselevaya-smazka-otomoshi-grease-litix-complex-hx-2/?oid=1997", "shopUrl": "https://shop.otomoshi.com/catalog/smazki/universalnye-smazki/litievaya-mnogotselevaya-smazka-otomoshi-grease-litix-complex-hx-2/?oid=1997"},
    {"slug": "grease-l-ep", "category": "grease", "line": "grease", "eyebrow": "GREASE · Пластичные смазки", "display": "Grease L EP", "article": "по запросу", "viscosity": "NLGI 0–3", "volumes": ["0,4 кг", "17,5 кг", "180 кг"], "specs": [["ISO", "12924"], ["Стандарт", "DIN 51502"], ["Маркировка по DIN", "KP 0 K-30, KP 00 K-30, KP 000 K-30, KP 1 K-30, KP 2 K-30, KP 3 K-30"], ["Класс", "NLGI 0, NLGI 00, NLGI 000, NLGI 1, NLGI 2, NLGI 3"], ["Присадки", "EP"], ["Цвет", "Коричневый"]], "fits": ["Промышленные механизмы и транспортные средства", "Узлы трения при повышенном давлении", "Оборудование в тяжёлых условиях эксплуатации"], "desc": "Смазка общего назначения, на основе смеси высококачественных минеральных базовых масел, загущенных литьевым мылом с добавлением пакета ЕР присадок, улучающих эксплуатационные свойства. Данный продукт обладает высокими трибологическими характеристиками, способен работать в широком диапазоне температур. Применение: Промышленные механизмы и транспортные средства, требующих надежной защиты оборудования, работающего при повышенном давлении в тяжелых эксплуатационных условиях.", "popular": false, "image": "images/products/grease-l-ep.webp", "url": "/catalog/smazki/universalnye-smazki/universalnaya-smazka-otomoshi-grease-l-ep/?oid=2054", "shopUrl": "https://shop.otomoshi.com/catalog/smazki/universalnye-smazki/universalnaya-smazka-otomoshi-grease-l-ep/?oid=2054"},
    {"slug": "grease-lx-ep", "category": "grease", "line": "grease", "eyebrow": "GREASE · Пластичные смазки", "display": "Grease LX EP", "article": "по запросу", "viscosity": "NLGI 1–2", "volumes": ["0,4 кг", "17,5 кг", "180 кг"], "specs": [["ISO", "12924"], ["Стандарт", "DIN 51502"], ["Маркировка по DIN", "KP 1 P-30, KP 2 P-30"], ["Класс", "NLGI 1, NLGI 2"], ["Присадки", "EP"], ["Цвет", "Синий"], ["Температурный диапазон", "от −30 °C до +160 °C"]], "fits": ["Подшипники металлургического оборудования", "Вентиляторы, электромоторы, вагонетки и ролики сушильных печей", "Сухие и влажные секции бумагоделательных машин", "Автоматические мойки и промышленное оборудование"], "desc": "Многоцелевая смазка на высоковязком минеральном базовом масле с противозадирным пакетом присадок (EP-присадок), на основе литиевого комплекса предназначена для смазки узлов трения, работающих в при высоких температурах и сверхвысоких нагрузках. Применение: подшипники металлургического оборудования, вентиляторов, электромоторов, вагонеток и роликов сушильных печей, в сухих и влажных секциях бумагоделательных машин, автоматических мойках и другом промышленном оборудовании в качестве универсальной смазки.", "popular": false, "image": "images/products/grease-lx-ep.webp", "url": "/catalog/smazki/universalnye-smazki/universalnaya-smazka-otomoshi-grease-lx-ep/?oid=2050", "shopUrl": "https://shop.otomoshi.com/catalog/smazki/universalnye-smazki/universalnaya-smazka-otomoshi-grease-lx-ep/?oid=2050"},
    {"slug": "grease-synth-lx-ep", "category": "grease", "line": "grease", "eyebrow": "GREASE · Пластичные смазки", "display": "Grease Synth LX EP", "article": "по запросу", "viscosity": "NLGI 1–3", "volumes": ["0,4 кг", "17,5 кг", "180 кг"], "specs": [["ISO", "12924"], ["Стандарт", "DIN 51502"], ["Маркировка по DIN", "KPHC 1 N-50, KPHC 2 N-50, KPHC 3 N-50"], ["Класс", "NLGI 1, NLGI 2, NLGI 3"], ["Присадки", "EP"], ["Цвет", "Синий"]], "fits": ["Высокотемпературные узлы трения", "Подшипники и направляющие промышленного оборудования", "Транспорт и техника в широком диапазоне температур", "Узлы с повышенными нагрузками"], "desc": "Многофункциональная высокотемпературная смазка общего назначения на основе смеси высококачественных синтетических масел, загущенных литьевым комплексным мылом с добавлением ЕР присадок, улучающих эксплуатационные свойства. Имеет высокие эксплуатационные характеристики. Преимущества: подшипники качения и скольжения (в том числе, без вкладышей), эксплуатирующиеся в широком диапазоне температур, в том числе в условиях Крайнего Севера.", "popular": false, "image": "images/products/grease-synth-lx-ep.webp", "url": "/catalog/smazki/universalnye-smazki/universalnaya-smazka-otomoshi-grease-synth-lx-ep/?oid=2047", "shopUrl": "https://shop.otomoshi.com/catalog/smazki/universalnye-smazki/universalnaya-smazka-otomoshi-grease-synth-lx-ep/?oid=2047"},
    {"slug": "grease-poly-m-ep2", "category": "grease", "line": "grease", "eyebrow": "GREASE · Пластичные смазки", "display": "Grease Poly-M EP 2", "article": "по запросу", "viscosity": "NLGI 2", "volumes": ["0,4 кг", "17,5 кг", "180 кг"], "specs": [["ISO", "12924"], ["Стандарт", "DIN 51502"], ["Маркировка по DIN", "KP 2 N-30"], ["Класс", "NLGI 2"], ["Присадки", "EP2"], ["Цвет", "Желтый"]], "fits": ["Высоконагруженные низко- и среднескоростные подшипники", "Промышленное оборудование и транспорт", "Узлы трения с повышенной стойкостью к окислению"], "desc": "Многоцелевая литиевая смазка на базе минерального масла и полимочевинного загустителя. Полимочевинный загуститель обладает высокой устойчивостью к окислению, а в совокупности с высококачественным базовым маслом и пакетом противоизносных присадок увеличивает срок службы узлов трения. Применение: высоконагруженные низко- или среднескоростных подшипников.", "popular": false, "image": "images/products/grease-poly-m-ep2.webp", "url": "/catalog/smazki/spetsialnye-smazki/smazka-otomoshi-poly-m-ep-2/?oid=2078", "shopUrl": "https://shop.otomoshi.com/catalog/smazki/spetsialnye-smazki/smazka-otomoshi-poly-m-ep-2/?oid=2078"},
    {"slug": "grease-aluminix-ep2", "category": "grease", "line": "grease", "eyebrow": "GREASE · Пластичные смазки", "display": "Grease Aluminix EP 2", "article": "по запросу", "viscosity": "NLGI 2", "volumes": ["0,4 кг", "17,5 кг", "180 кг"], "specs": [["ISO", "12924"], ["Стандарт", "DIN 51502"], ["Маркировка по DIN", "KP 2 N-25"], ["Класс", "NLGI 2"], ["Присадки", "EP2"], ["Цвет", "Белый"]], "fits": ["Узлы и механизмы в широком диапазоне температур и нагрузок", "Оборудование с повышенной влажностью", "Подшипники, шарниры и направляющие"], "desc": "Многофункциональная высокотемпературная смазка общего назначения, на основе смеси высоко качественных минеральных масел, загущенных алюминиевым комплексным мылом с добавлением ЕР присадок, улучающих эксплуатационные свойства. Имеет высокие эксплуатационные характеристики. Применение: для узлов и механизмов работающих в широком диапазоне температур и нагрузок, так же в условиях повышенной влажности.", "popular": false, "image": "images/products/grease-aluminix-ep2.webp", "url": "/catalog/smazki/spetsialnye-smazki/smazka-otomoshi-grease-aluminix-ep-2/?oid=2082", "shopUrl": "https://shop.otomoshi.com/catalog/smazki/spetsialnye-smazki/smazka-otomoshi-grease-aluminix-ep-2/?oid=2082"}
  ];

  const LINE_LABELS = {
    gold: 'GOLD',
    innovation: 'INNOVATION',
    platinum: 'PLATINUM',
    'gold-platinum': 'GOLD PLATINUM',
    active: 'ACTIVE DRIVE',
    service: 'Сервисные линейки',
    logistis: 'LOGISTIS',
    excava: 'EXCAVA',
    extend: 'EXTEND',
    professional: 'PROFESSIONAL',
    atf: 'ATF',
    cvt: 'CVT',
    gear: 'GEAR',
    motorbike: 'MOTORBIKE',
    outboard: 'OUTBOARD',
    garden: 'GARDEN',
    hlp: 'HLP',
    hvlp: 'HVLP',
    industrial: 'INDUSTRIAL',
    izorol: 'IZOROL',
    comp: 'COMP',
    coolant: 'COOLER FLUID',
    litix: 'LITIX',
    grease: 'GREASE'
  };
  const CATEGORY_LABELS = {
    all: 'Все',
    passenger: 'Легковые',
    truck: 'Грузовые',
    transmission: 'Трансмиссионные',
    moto: 'Мото',
    hydraulic: 'Гидравлика',
    industrial: 'Индустриальные',
    compressor: 'Компрессорные',
    coolant: 'Антифриз',
    grease: 'Смазки'
  };
  const CATEGORY_ORDER = ['all', 'passenger', 'truck', 'transmission', 'moto', 'hydraulic', 'industrial', 'compressor', 'coolant', 'grease'];
  const GRADE_ORDER = {
    passenger: ['0W-20', '0W-30', '5W-30', '5W-40', '5W-50', '10W-40', '10W-60'],
    truck: ['5W-30', '10W-30', '10W-40', '15W-40'],
    transmission: ['ATF WS', 'ATF T-IV', 'ATF DEX-VI', 'ATF SP-IV', 'CVT NS-III', '75W-80', '75W-90', '75W-140'],
    moto: ['4T 5W-40', '4T 10W-40', '4T 10W-50', '4T 10W-60', '2T Bio', '2T Garden'],
    hydraulic: ['HLP VG-32', 'HLP VG-46', 'HVLP VG-32', 'HVLP VG-46', 'HVLP VG-100'],
    industrial: ['ISO 32', 'ISO 46', 'ISO 68', 'ISO 100', 'ISO 150', 'ISO 220'],
    compressor: ['RC-46', 'RS-46', 'RS-68', 'PS-68', 'PC-150'],
    coolant: ['G11', 'G12+'],
    grease: ['NLGI 0–3', 'NLGI 1–2', 'NLGI 1–3', 'NLGI 2']
  };
  const LEGACY_SPECS = [
    ['viscosity', 'Вязкость'],
    ['api', 'API'],
    ['acea', 'ACEA'],
    ['ilsac', 'ILSAC'],
    ['composition', 'Состав'],
    ['analogs', 'Аналоги']
  ];
  const WIDE_SPEC_LABELS = new Set(['Допуски', 'Аналоги', 'Стандарт', 'Тип транспорта', 'Маркировка по DIN', 'API', 'ACEA', 'JASO', 'Область применения']);
  const categoryOf = (p) => p.category || 'passenger';
  const ROUTES = ['home', 'catalog', 'where', 'business', 'partner'];
  const ROUTE_TITLES = {
    home: 'OTOMOSHI — моторные масла и смазочные материалы',
    catalog: 'Каталог масел и смазок — OTOMOSHI',
    where: 'Где купить — OTOMOSHI',
    business: 'Для бизнеса — OTOMOSHI',
    partner: 'Стать партнёром — OTOMOSHI'
  };
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (value = '') => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bySlug = new Map(PRODUCTS.map((p) => [p.slug, p]));

  const state = {
    route: '',
    category: 'all',
    viscosity: 'all',
    line: 'all',
    drawer: false,
    modal: false,
    search: false,
    modalSlug: null,
    modalVolume: '',
    lastFocus: null,
    formTimer: 0,
    toastTimer: 0
  };

  /* ---------- DOM ---------- */
  const header = $('#app-header');
  const main = $('#main');
  const bottomNav = $('#bottom-nav');
  const navIndicator = $('#nav-indicator');
  const menuBtn = $('#menu-btn');
  const drawer = $('#site-drawer');
  const drawerPanel = $('.drawer__panel', drawer);
  const searchBtn = $('#search-btn');
  const searchPanel = $('#search-panel');
  const searchInput = $('#search-input');
  const searchClear = $('#search-clear');
  const searchResults = $('#search-results');
  const catalogGrid = $('#catalog-grid');
  const catalogCount = $('#catalog-count');
  const catalogEmpty = $('#catalog-empty');
  const catalogReset = $('#catalog-reset');
  const categoryChips = $('#category-chips');
  const viscosityChips = $('#viscosity-chips');
  const lineChips = $('#line-chips');
  const cityTabs = $('#city-tabs');
  const wherePanels = $('#where-panels');
  const productModal = $('#product-modal');
  const modalPanel = $('.product-modal__panel', productModal);
  const toast = $('#toast');
  const toastText = $('#toast-text');
  const toTop = $('#to-top');
  const partnerForm = $('#partner-form');
  const partnerSuccess = $('#partner-success');
  const partnerSuccessText = $('#partner-success-text');
  const pfSubmit = $('#pf-submit');

  /* ---------- REVEAL ON SCROLL ---------- */
  let revealObserver = null;

  function initReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
      return;
    }
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });
  }

  function scanReveals(root) {
    if (!root) return;
    const nodes = [];
    if (root.matches && root.matches('[data-reveal]')) nodes.push(root);
    if (root.querySelectorAll) nodes.push(...root.querySelectorAll('[data-reveal]'));
    nodes.forEach((el) => {
      if (el.classList.contains('is-revealed')) return;
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add('is-revealed');
    });
  }

  /* ---------- SCROLL LOCK ---------- */
  function syncScrollLock() {
    const shouldLock = state.drawer || state.modal;
    document.documentElement.classList.toggle('is-locked', shouldLock);
  }

  /* ---------- BOTTOM NAV INDICATOR ---------- */
  function moveIndicator(instant = false) {
    if (!navIndicator || !bottomNav) return;
    const active = $('.bottom-nav__item.is-active', bottomNav);
    const inner = $('.bottom-nav__inner', bottomNav);
    if (!active || !inner) return;
    const itemRect = active.getBoundingClientRect();
    const innerRect = inner.getBoundingClientRect();
    if (!itemRect.width) return;
    const width = Math.max(38, Math.min(60, itemRect.width - 14));
    const x = itemRect.left - innerRect.left + (itemRect.width - width) / 2 - inner.clientLeft;
    if (instant) navIndicator.classList.add('no-anim');
    navIndicator.style.width = `${width}px`;
    navIndicator.style.transform = `translate3d(${x}px, 0, 0)`;
    if (instant) {
      void navIndicator.offsetWidth;
      navIndicator.classList.remove('no-anim');
    }
  }

  function updateNav(route) {
    $$('.bottom-nav__item', bottomNav).forEach((btn) => {
      const active = btn.dataset.route === route;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    requestAnimationFrame(() => moveIndicator(false));
  }

  /* ---------- ROUTER ---------- */
  function routeFromHash() {
    let raw = location.hash.replace(/^#\/?/, '');
    try { raw = decodeURIComponent(raw); } catch (err) { /* keep raw */ }
    const clean = raw.trim().toLowerCase();
    return ROUTES.includes(clean) ? clean : 'home';
  }

  function closeOverlays() {
    if (state.modal) closeModal(false);
    if (state.drawer) closeDrawer(false);
    if (state.search) closeSearch(false);
  }

  function scrollTopSmooth() {
    window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
  }

  function navigate(route, options = {}) {
    if (!ROUTES.includes(route)) route = 'home';
    const push = options.history !== false;
    const same = state.route === route;
    closeOverlays();

    if (same) {
      if (push && location.hash !== `#${route}`) history.pushState({ route }, '', `#${route}`);
      if (options.scroll !== false) scrollTopSmooth();
      return;
    }

    const previous = $('.view.is-active', main);
    const next = document.getElementById(`view-${route}`);
    if (!next) return;

    if (previous) {
      previous.hidden = true;
      previous.classList.remove('is-active', 'is-entering');
    }
    next.hidden = false;
    next.classList.add('is-active');
    next.classList.remove('is-entering');
    void next.offsetWidth;
    next.classList.add('is-entering');

    state.route = route;
    updateNav(route);
    document.title = ROUTE_TITLES[route];
    if (push && location.hash !== `#${route}`) history.pushState({ route }, '', `#${route}`);
    if (options.scroll !== false) window.scrollTo(0, 0);

    scanReveals(next);
    if (engineApi) engineApi.setActive(route === 'home');
    updateToTop();
  }

  /* ---------- TOAST & TO TOP ---------- */
  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 4600);
  }

  function updateToTop() {
    if (!toTop) return;
    toTop.classList.toggle('is-visible', window.scrollY > 640);
  }

  let scrollTick = 0;
  function onScroll() {
    if (scrollTick) return;
    scrollTick = requestAnimationFrame(() => {
      scrollTick = 0;
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      updateToTop();
    });
  }

  /* ---------- CATALOG ---------- */
  const PASSENGER_LINES = ['gold', 'innovation', 'platinum', 'gold-platinum', 'active', 'service'];

  function specPairs(p) {
    if (Array.isArray(p.specs)) {
      return p.specs.filter((pair) => Array.isArray(pair) && pair[0] && pair[1] && String(pair[1]).trim());
    }
    const legacy = (p.specs && typeof p.specs === 'object') ? p.specs : {};
    return LEGACY_SPECS
      .map(([key, label]) => [label, legacy[key]])
      .filter(([, value]) => value && String(value).trim());
  }

  function volParts(vol) {
    const m = String(vol || '').trim().match(/^([\d.,]+)\s*(.*)$/);
    return m ? { value: m[1], unit: (m[2] || 'л').trim() } : { value: String(vol || '').trim(), unit: '' };
  }

  function compactVolumes(volumes) {
    const list = (volumes || []).map((v) => String(v).trim()).filter(Boolean);
    if (!list.length) return '';
    const groups = [];
    list.forEach((vol) => {
      const { value, unit } = volParts(vol);
      let group = groups.find((g) => g.unit === unit);
      if (!group) {
        group = { unit, values: [] };
        groups.push(group);
      }
      if (!group.values.includes(value)) group.values.push(value);
    });
    return groups.map((g) => {
      const suffix = g.unit ? ` ${g.unit}` : '';
      if (g.values.length === 1) return `${g.values[0]}${suffix}`;
      if (g.values.length <= 3) return `${g.values.join(' · ')}${suffix}`;
      return `${g.values[0]}–${g.values[g.values.length - 1]}${suffix}`;
    }).join(' · ');
  }

  function isMassVolume(vol) {
    return /кг\s*$/i.test(String(vol || ''));
  }

  function categoryPool() {
    if (state.category === 'all' || state.category === 'passenger') {
      return PRODUCTS.filter((p) => categoryOf(p) === 'passenger');
    }
    return PRODUCTS.filter((p) => categoryOf(p) === state.category);
  }

  function orderedUnique(values, order) {
    const set = new Set(values);
    const ordered = (order || []).filter((v) => set.has(v));
    const rest = Array.from(set).filter((v) => !ordered.includes(v)).sort((a, b) => a.localeCompare(b, 'ru'));
    return ordered.concat(rest);
  }

  function chipMarkup(label, key, value, active) {
    return `<button class="chip${active ? ' is-active' : ''}" type="button" data-${key}="${esc(value)}" aria-pressed="${active ? 'true' : 'false'}">${esc(label)}</button>`;
  }

  function renderCategoryChips() {
    if (!categoryChips) return;
    categoryChips.innerHTML = CATEGORY_ORDER
      .map((key) => chipMarkup(CATEGORY_LABELS[key], 'category', key, key === state.category))
      .join('');
  }

  function renderFilterChips() {
    if (!viscosityChips || !lineChips) return;
    const pool = categoryPool();
    const grades = orderedUnique(pool.map((p) => p.viscosity), GRADE_ORDER[state.category] || GRADE_ORDER.passenger);
    const lines = orderedUnique(pool.map((p) => p.line), PASSENGER_LINES);
    if (state.viscosity !== 'all' && !grades.includes(state.viscosity)) state.viscosity = 'all';
    if (state.line !== 'all' && !lines.includes(state.line)) state.line = 'all';

    const viscGroup = viscosityChips.closest('.filter-group');
    const lineGroup = lineChips.closest('.filter-group');
    if (viscGroup) viscGroup.hidden = grades.length <= 1;
    if (lineGroup) lineGroup.hidden = lines.length <= 1;

    viscosityChips.innerHTML = [chipMarkup('Все', 'viscosity', 'all', state.viscosity === 'all')]
      .concat(grades.map((v) => chipMarkup(v, 'viscosity', v, state.viscosity === v)))
      .join('');
    lineChips.innerHTML = [chipMarkup('Все', 'line', 'all', state.line === 'all')]
      .concat(lines.map((key) => chipMarkup(key === 'service' ? 'СЕРВИСНЫЕ' : (LINE_LABELS[key] || key), 'line', key, state.line === key)))
      .join('');
  }

  function centerChip(root, btn) {
    if (!root || !btn || !root.getBoundingClientRect) return;
    const r = btn.getBoundingClientRect();
    const rr = root.getBoundingClientRect();
    const delta = (r.left + r.width / 2) - (rr.left + rr.width / 2);
    const left = Math.max(0, Math.min(root.scrollWidth - root.clientWidth, root.scrollLeft + delta));
    if (typeof root.scrollTo === 'function') root.scrollTo({ left, behavior: prefersReduced() ? 'auto' : 'smooth' });
    else root.scrollLeft = left;
  }

  function cardMarkup(p) {
    const shortLine = (p.eyebrow.split(' · ')[0] || LINE_LABELS[p.line] || 'OTOMOSHI').toUpperCase();
    const vols = compactVolumes(p.volumes);
    const volTitle = (p.volumes || []).join(', ');
    const cat = categoryOf(p);
    const noArticle = p.article === 'по запросу';
    const articleText = noArticle ? 'арт. по запросу' : `арт. ${p.article}`;
    const articleAria = noArticle ? 'артикул по запросу' : `артикул ${p.article}`;
    return `
      <article class="product-card glass" data-slug="${esc(p.slug)}" data-category="${esc(cat)}" data-line="${esc(p.line)}" data-visc="${esc(p.viscosity)}">
        <button class="product-card__hit" type="button" data-product="${esc(p.slug)}" aria-label="Открыть карточку: OTOMOSHI ${esc(p.display)}, ${esc(p.viscosity)}, ${esc(articleAria)}">
          <span class="product-card__media">
            <span class="product-card__glow" aria-hidden="true"></span>
            <span class="product-card__badge">${esc(p.viscosity)}</span>
            ${p.popular ? '<span class="product-card__flag">Хит</span>' : ''}
            <img src="${esc(p.image)}" alt="" width="640" height="900" loading="lazy" decoding="async">
          </span>
          <span class="product-card__body">
            <span class="product-card__eyebrow">${esc(shortLine)}</span>
            <span class="product-card__title">${esc(p.display)}</span>
            <span class="product-card__sub">OTOMOSHI · ${esc(articleText)}</span>
            <span class="product-card__foot">
              <span class="product-card__vols" title="${esc(volTitle)}">${esc(vols)}</span>
              <span class="product-card__arrow" aria-hidden="true"><svg class="icon"><use href="#i-arrow-right"></use></svg></span>
            </span>
          </span>
        </button>
      </article>`;
  }

  function renderCatalog() {
    catalogGrid.innerHTML = PRODUCTS.map(cardMarkup).join('');
  }

  function syncFilterChips() {
    if (categoryChips) {
      $$('[data-category]', categoryChips).forEach((btn) => {
        const active = btn.dataset.category === state.category;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    [[viscosityChips, 'viscosity', state.viscosity], [lineChips, 'line', state.line]].forEach(([root, key, value]) => {
      if (!root) return;
      $$(`[data-${key}]`, root).forEach((btn) => {
        const active = btn.dataset[key] === value;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    });
  }

  function applyFilters(options = {}) {
    const restart = options.restart !== false;
    const cards = $$('.product-card', catalogGrid);
    let shown = 0;

    cards.forEach((card) => {
      const match =
        (state.category === 'all' || card.dataset.category === state.category) &&
        (state.viscosity === 'all' || card.dataset.visc === state.viscosity) &&
        (state.line === 'all' || card.dataset.line === state.line);
      card.hidden = !match;
      card.classList.remove('card-in');
      if (match) {
        card.style.setProperty('--card-delay', `${(Math.min(shown, 9) * 0.035).toFixed(3)}s`);
        shown += 1;
      }
    });

    if (restart) void catalogGrid.offsetWidth;
    cards.forEach((card) => {
      if (!card.hidden) card.classList.add('card-in');
    });

    catalogCount.innerHTML = `Показано: <strong>${shown}</strong> из ${PRODUCTS.length}`;
    catalogEmpty.hidden = shown !== 0;
    catalogGrid.hidden = shown === 0;
    const isDefault = state.category === 'all' && state.viscosity === 'all' && state.line === 'all';
    catalogReset.hidden = isDefault;
    syncFilterChips();
  }

  function setCatalogFilter(next = {}) {
    const catChanged = typeof next.category === 'string' && next.category !== state.category;
    if (typeof next.category === 'string') state.category = next.category;
    if (catChanged) {
      state.viscosity = 'all';
      state.line = 'all';
      renderFilterChips();
    }
    if (typeof next.viscosity === 'string') state.viscosity = next.viscosity;
    if (typeof next.line === 'string') state.line = next.line;
    applyFilters({ restart: true });
  }

  function resetFilters() {
    state.category = 'all';
    state.viscosity = 'all';
    state.line = 'all';
    renderFilterChips();
    applyFilters({ restart: true });
  }

  function openCatalogLine(line) {
    const value = line || 'all';
    state.category = value === 'all' ? 'all' : 'passenger';
    state.viscosity = 'all';
    state.line = value;
    renderFilterChips();
    applyFilters({ restart: true });
    navigate('catalog');
  }

  /* ---------- INSTANT SEARCH ---------- */
  const normalize = (value) => String(value).toLowerCase().replace(/ё/g, 'е').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();
  const searchIndex = PRODUCTS.map((p) => {
    const lineLabel = LINE_LABELS[p.line] || '';
    const catLabel = CATEGORY_LABELS[categoryOf(p)] || '';
    const specText = specPairs(p).map(([label, value]) => `${label} ${value}`).join(' ');
    const plain = normalize([
      p.display, p.title, p.eyebrow, p.article, p.viscosity,
      (p.volumes || []).join(' '), p.desc, lineLabel, p.line, catLabel,
      (p.fits || []).join(' '), specText
    ].join(' '));
    return {
      p,
      plain,
      compact: plain.replace(/[\s-]+/g, ''),
      display: normalize(p.display),
      article: normalize(p.article),
      visc: normalize(p.viscosity),
      line: normalize(lineLabel || p.line),
      category: normalize(catLabel)
    };
  });

  function searchProducts(query) {
    const q = normalize(query);
    if (!q) return [];
    const tokens = q.split(' ').filter(Boolean);
    const compactQ = q.replace(/[\s-]+/g, '');
    const results = [];

    searchIndex.forEach((item) => {
      const allMatch = tokens.every((token) => {
        const compactToken = token.replace(/-/g, '');
        return item.plain.includes(token) || (compactToken && item.compact.includes(compactToken));
      });
      if (!allMatch) return;
      let score = 0;
      if (item.display.startsWith(q) || item.display.startsWith(compactQ)) score += 6;
      if (item.article.startsWith(q)) score += 5;
      if (item.visc === q || item.visc.replace('-', '') === compactQ) score += 4;
      if (item.line.startsWith(q) || item.category.startsWith(q)) score += 2;
      if (item.p.popular) score += 1;
      results.push({ p: item.p, score });
    });

    results.sort((a, b) => b.score - a.score || a.p.display.localeCompare(b.p.display, 'ru'));
    return results.map((r) => r.p);
  }

  function searchResultMarkup(p) {
    return `
      <button class="search-result" type="button" data-product="${esc(p.slug)}" data-from-search="1">
        <span class="search-result__img" aria-hidden="true">
          <img src="${esc(p.image)}" alt="" width="50" height="70" loading="lazy" decoding="async">
        </span>
        <span class="search-result__body">
          <span class="search-result__eyebrow">${esc(p.eyebrow)}</span>
          <span class="search-result__title">OTOMOSHI ${esc(p.display)}</span>
          <span class="search-result__meta">Арт. ${esc(p.article)} · ${esc(compactVolumes(p.volumes))}</span>
        </span>
        <span class="search-result__visc">${esc(p.viscosity)}</span>
      </button>`;
  }

  function renderSearch() {
    const query = searchInput.value;
    searchClear.hidden = query.length === 0;
    if (!query.trim()) {
      searchResults.innerHTML = '';
      return;
    }

    const found = searchProducts(query);
    if (!found.length) {
      searchResults.innerHTML = `
        <div class="search-empty">
          <span class="icon-badge icon-badge--lg"><svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg></span>
          <h3>Ничего не найдено</h3>
          <p>Проверьте написание или попробуйте один из популярных запросов: линейка, вязкость или артикул.</p>
          <div class="search-empty__chips">
            <button class="mini-chip" type="button" data-search="GOLD">GOLD</button>
            <button class="mini-chip" type="button" data-search="INNOVATION">INNOVATION</button>
            <button class="mini-chip" type="button" data-search="0W-20">0W-20</button>
            <button class="mini-chip" type="button" data-search="5W-30">5W-30</button>
          </div>
        </div>`;
      return;
    }

    const shown = found.slice(0, 8);
    const meta = found.length > shown.length
      ? `Найдено: ${found.length} · показаны первые ${shown.length}`
      : `Найдено: ${found.length}`;
    searchResults.innerHTML = `<p class="search-results__meta">${meta}</p>${shown.map(searchResultMarkup).join('')}`;
  }

  function setSearchQuery(value) {
    searchInput.value = value;
    renderSearch();
    searchInput.focus({ preventScroll: true });
    const end = searchInput.value.length;
    if (searchInput.setSelectionRange) searchInput.setSelectionRange(end, end);
  }

  function openSearch() {
    if (state.search) return;
    if (state.drawer) closeDrawer(false);
    state.search = true;
    searchPanel.classList.add('is-open');
    searchPanel.setAttribute('aria-hidden', 'false');
    searchBtn.setAttribute('aria-expanded', 'true');
    searchBtn.classList.add('is-active');
    window.setTimeout(() => {
      if (!state.search) return;
      searchInput.focus({ preventScroll: true });
      if (searchInput.select) searchInput.select();
    }, 140);
  }

  function closeSearch(restoreFocus = true) {
    if (!state.search) return;
    state.search = false;
    searchPanel.classList.remove('is-open');
    searchPanel.setAttribute('aria-hidden', 'true');
    searchBtn.setAttribute('aria-expanded', 'false');
    searchBtn.classList.remove('is-active');
    if (restoreFocus) searchBtn.focus({ preventScroll: true });
  }

  /* ---------- DRAWER ---------- */
  function openDrawer() {
    if (state.drawer) return;
    state.drawer = true;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    syncScrollLock();
    requestAnimationFrame(() => {
      const closeBtn = $('#drawer-close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  }

  function closeDrawer(restoreFocus = true) {
    if (!state.drawer) return;
    state.drawer = false;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    syncScrollLock();
    if (restoreFocus) menuBtn.focus({ preventScroll: true });
  }

  /* ---------- PRODUCT MODAL ---------- */
  function productKind(p) {
    const cat = categoryOf(p);
    if (cat === 'passenger') return 'Моторное масло';
    if (cat === 'transmission') return p.line === 'gear' ? 'Трансмиссионное масло' : 'Трансмиссионная жидкость';
    const nouns = {
      truck: 'Грузовое моторное масло',
      moto: 'Масло для мототехники',
      hydraulic: 'Гидравлическое масло',
      industrial: 'Индустриальное масло',
      compressor: 'Компрессорное масло',
      coolant: 'Антифриз',
      grease: 'Пластичная смазка'
    };
    return nouns[cat] || 'Смазочный материал';
  }

  function populateModal(p) {
    $('#pm-badge').textContent = p.viscosity;
    $('#pm-eyebrow').textContent = p.eyebrow;
    $('#pm-title').textContent = `OTOMOSHI ${p.display}`;
    $('#pm-article').textContent = p.article;
    $('#pm-desc').textContent = p.desc;

    const pmImage = $('#pm-image');
    pmImage.src = p.image;
    pmImage.alt = `${productKind(p)} OTOMOSHI ${p.display}`;
    pmImage.style.animation = 'none';
    void pmImage.offsetWidth;
    pmImage.style.animation = '';

    const specRows = specPairs(p);
    $('#pm-specs').innerHTML = specRows.map(([label, value]) => {
      const wide = WIDE_SPEC_LABELS.has(label) || String(value).length > 44;
      return `
      <div${wide ? ' class="spec-grid__wide"' : ''}>
        <dt>${esc(label)}</dt>
        <dd>${esc(value)}</dd>
      </div>`;
    }).join('');

    const fits = (p.fits || []).filter(Boolean);
    const fitsList = $('#pm-fits');
    const fitsBlock = $('#pm-fits-block');
    if (fitsList) {
      fitsList.innerHTML = fits.map((item) => `
        <li><svg class="icon icon--sm" aria-hidden="true"><use href="#i-check"></use></svg><span>${esc(item)}</span></li>`).join('');
    }
    if (fitsBlock) fitsBlock.hidden = fits.length === 0;

    const volumes = (p.volumes && p.volumes.length) ? p.volumes : [];
    state.modalVolume = volumes[0] || '';
    const volumesWrap = $('#pm-volumes');
    if (volumes.length) {
      volumesWrap.innerHTML = volumes.map((vol, i) => `
        <button class="volume-chip${i === 0 ? ' is-active' : ''}" type="button" data-volume="${esc(vol)}" aria-pressed="${i === 0}">${esc(vol)}</button>`).join('');
    } else {
      volumesWrap.innerHTML = '<button class="volume-chip is-active" type="button" data-volume="" aria-pressed="true">Уточнить фасовку</button>';
    }
    updateModalLinks(p);
  }

  function updateModalLinks(p) {
    const vol = state.modalVolume;
    const mass = isMassVolume(vol);
    const amountLabel = mass ? 'Фасовка' : 'Объём';
    const note = $('#pm-note');
    if (note) {
      note.textContent = vol
        ? `${amountLabel} ${vol}: цена и наличие уточняются у менеджера OTOMOSHI.`
        : 'Доступные фасовки и наличие уточняются у менеджера OTOMOSHI.';
    }
    const subject = `Запрос цены: OTOMOSHI ${p.display}${vol ? ' ' + vol : ''}`;
    const amountInBody = vol ? (mass ? `, фасовка ${vol}` : `, объём ${vol}`) : '';
    const body = `Здравствуйте! Интересует OTOMOSHI ${p.display} (арт. ${p.article})${amountInBody}. Подскажите, пожалуйста, цену и наличие.`;
    const request = $('#pm-request');
    if (request) request.href = `mailto:manager@otomoshi.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const shop = $('#pm-shop');
    if (shop) shop.href = p.shopUrl || 'https://shop.otomoshi.com/';
  }

  function openProduct(slug, trigger) {
    const p = bySlug.get(slug);
    if (!p) return;
    const restoreTarget = trigger || (document.activeElement && document.activeElement !== document.body ? document.activeElement : null);
    if (state.drawer) closeDrawer(false);
    if (state.search) closeSearch(false);

    state.modalSlug = slug;
    state.lastFocus = restoreTarget;
    populateModal(p);

    state.modal = true;
    productModal.classList.add('is-open');
    productModal.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    requestAnimationFrame(() => {
      const closeBtn = $('#pm-close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  }

  function closeModal(restoreFocus = true) {
    if (!state.modal) return;
    state.modal = false;
    productModal.classList.remove('is-open');
    productModal.setAttribute('aria-hidden', 'true');
    syncScrollLock();
    const target = state.lastFocus;
    state.lastFocus = null;
    state.modalSlug = null;
    if (restoreFocus) {
      requestAnimationFrame(() => {
        if (target && target.isConnected && target.getClientRects().length) {
          target.focus({ preventScroll: true });
        } else {
          const activeNav = $('.bottom-nav__item.is-active', bottomNav);
          if (activeNav) activeNav.focus({ preventScroll: true });
        }
      });
    }
  }

  /* ---------- WHERE TO BUY: CITY TABS ---------- */
  function setCity(city, focusTab = false) {
    if (!cityTabs || !wherePanels) return;
    const buttons = $$('[data-city]', cityTabs);
    const btn = buttons.find((b) => b.dataset.city === city);
    if (!btn) return;
    const panels = $$('[data-panel]', wherePanels);
    const target = panels.find((p) => p.dataset.panel === city);
    if (!target) return;

    if (btn.classList.contains('is-active') && !target.hidden) {
      if (focusTab) btn.focus({ preventScroll: true });
      return;
    }

    const index = buttons.indexOf(btn);
    cityTabs.style.setProperty('--seg-index', String(index));
    buttons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
      b.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const active = panel === target;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
    scanReveals(target);
    if (focusTab) btn.focus({ preventScroll: true });
  }

  /* ---------- PARTNER FORM ---------- */
  const BUSINESS_TYPES = {
    sto: 'автосервиса / СТО',
    retail: 'розничного магазина или сети',
    wholesale: 'оптового покупателя или дистрибьютора',
    fleet: 'корпоративного автопарка',
    other: 'вашего бизнеса'
  };

  function formatPhone(value) {
    let digits = String(value || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') digits = `7${digits.slice(1)}`;
    else if (digits[0] !== '7') digits = `7${digits}`;
    digits = digits.slice(0, 11);
    if (digits.length === 1) return '+7';
    let out = `+7 (${digits.slice(1, 4)}`;
    if (digits.length >= 5) out += `) ${digits.slice(4, 7)}`;
    if (digits.length >= 8) out += `-${digits.slice(7, 9)}`;
    if (digits.length >= 10) out += `-${digits.slice(9, 11)}`;
    return out;
  }

  const formFields = {
    name: {
      el: $('#pf-name'),
      error: $('#err-name'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Укажите имя — минимум 2 символа.')
    },
    phone: {
      el: $('#pf-phone'),
      error: $('#err-phone'),
      validate: (v) => {
        const d = v.replace(/\D/g, '');
        return d.length === 11 && d[0] === '7' ? '' : 'Введите телефон в формате +7 (___) ___-__-__.';
      }
    },
    city: {
      el: $('#pf-city'),
      error: $('#err-city'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Укажите город.')
    },
    business: {
      el: $('#pf-type'),
      error: $('#err-type'),
      validate: (v) => (v && BUSINESS_TYPES[v] ? '' : 'Выберите тип бизнеса.')
    }
  };

  function setFieldError(key, message) {
    const cfg = formFields[key];
    if (!cfg || !cfg.el) return;
    const field = cfg.el.closest('.field');
    if (cfg.error) cfg.error.textContent = message;
    if (field) field.classList.toggle('has-error', Boolean(message));
    cfg.el.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validateField(key) {
    const cfg = formFields[key];
    if (!cfg || !cfg.el) return '';
    const message = cfg.validate(cfg.el.value);
    setFieldError(key, message);
    return message;
  }

  function clearFormErrors() {
    Object.keys(formFields).forEach((key) => setFieldError(key, ''));
  }

  function resetPartnerForm() {
    window.clearTimeout(state.formTimer);
    if (!partnerForm) return;
    partnerForm.reset();
    clearFormErrors();
    if (pfSubmit) {
      pfSubmit.disabled = false;
      pfSubmit.classList.remove('is-loading');
      const label = $('.btn__label', pfSubmit);
      if (label) label.textContent = 'Отправить заявку';
    }
    partnerSuccess.hidden = true;
    partnerForm.hidden = false;
    const nameEl = formFields.name.el;
    if (nameEl) nameEl.focus({ preventScroll: true });
  }

  function submitPartnerForm() {
    if (!partnerForm || !pfSubmit || pfSubmit.classList.contains('is-loading')) return;
    let firstInvalid = null;
    Object.keys(formFields).forEach((key) => {
      const message = validateField(key);
      if (message && !firstInvalid) firstInvalid = formFields[key].el;
    });
    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      return;
    }

    const data = {
      name: formFields.name.el.value.trim(),
      phone: formFields.phone.el.value,
      city: formFields.city.el.value.trim(),
      business: formFields.business.el.value
    };

    pfSubmit.classList.add('is-loading');
    pfSubmit.disabled = true;
    const label = $('.btn__label', pfSubmit);
    if (label) label.textContent = 'Отправляем…';

    window.clearTimeout(state.formTimer);
    state.formTimer = window.setTimeout(() => {
      pfSubmit.classList.remove('is-loading');
      pfSubmit.disabled = false;
      if (label) label.textContent = 'Отправить заявку';
      if (document.activeElement === pfSubmit) pfSubmit.blur();

      const typeText = BUSINESS_TYPES[data.business] || BUSINESS_TYPES.other;
      partnerSuccessText.textContent = `${data.name}, спасибо! Заявка для ${typeText} (${data.city}) принята. Менеджер OTOMOSHI свяжется с вами по номеру ${data.phone} в течение рабочего дня.`;
      partnerForm.hidden = true;
      partnerSuccess.hidden = false;
      showToast('Заявка отправлена');
      partnerSuccess.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' });
    }, 850);
  }

  function goPartner(type) {
    navigate('partner');
    if (type && formFields.business.el && BUSINESS_TYPES[type]) {
      formFields.business.el.value = type;
      setFieldError('business', '');
    }
    window.setTimeout(() => {
      if (state.route !== 'partner' || state.modal || state.drawer) return;
      const card = $('.partner-form-card');
      if (card) card.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
    }, 380);
  }

  /* ---------- 3D ENGINE STAGE (Three.js procedural V6 cutaway) ---------- */
  const engineApi = (() => {
    const stage = $('#engine-stage');
    const canvas = $('#engine-canvas');
    const loader = $('#engine-loader');
    const statusEl = $('#engine-status-text');
    const idle = { setActive() {} };
    if (!stage || !canvas) return idle;

    const THREE_URLS = [
      'https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.min.js',
      'https://unpkg.com/three@0.188.0/build/three.module.min.js'
    ];
    let active = true;
    let runtime = null;

    function mark(stateName, label, loaderLabel) {
      stage.dataset.engine = stateName;
      if (statusEl && label) statusEl.textContent = label;
      const text = loader && loader.querySelector('[data-loader-text]');
      if (text && loaderLabel) text.textContent = loaderLabel;
    }

    async function loadThree() {
      // Local UMD build (js/three.min.js) ships with the site: instant start, no CDN dependency.
      if (window.THREE && typeof window.THREE.WebGLRenderer === 'function') return window.THREE;
      let lastError = null;
      for (let i = 0; i < THREE_URLS.length; i += 1) {
        try {
          return await import(THREE_URLS[i]);
        } catch (err) {
          lastError = err;
        }
      }
      throw lastError || new Error('Three.js is unavailable');
    }

    function createRuntime(THREE) {
      const TAU = Math.PI * 2;
      const DEG = Math.PI / 180;
      const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setClearColor(0x09090b, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1.2, 0.1, 140);

      /* ----- studio environment: HDR softboxes baked into PMREM ----- */
      function softbox(w, h, rgb, gain) {
        const c = document.createElement('canvas');
        c.width = 128; c.height = 128;
        const x = c.getContext('2d');
        x.fillStyle = '#000'; x.fillRect(0, 0, 128, 128);
        const g = x.createRadialGradient(64, 64, 3, 64, 64, 64);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.42, 'rgba(255,255,255,.86)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.fillRect(0, 0, 128, 128);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        const color = new THREE.Color().setRGB(rgb[0] * gain, rgb[1] * gain, rgb[2] * gain);
        return new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ map: tex, color, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })
        );
      }
      function createEnvironment() {
        const env = new THREE.Scene();
        env.background = new THREE.Color(0x020203);
        const add = (m, x, y, z) => { m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
        add(softbox(10, 10, [0.82, 0.90, 1.00], 7.0), 2.5, 9.0, 3.0);     // cool white key overhead
        add(softbox(5, 8, [1.00, 0.72, 0.34], 5.2), 8.5, 2.2, 6.0);       // warm golden fill
        add(softbox(4, 9, [1.00, 0.10, 0.08], 8.5), -7.5, 2.4, -7.0);     // saturated red rim
        add(softbox(2.4, 8, [0.62, 0.76, 1.00], 4.2), 6.5, 4.5, -7.5);    // cool back strip
        add(softbox(8, 2.2, [1.00, 0.96, 0.92], 3.6), 3.0, -2.2, 8.5);    // low front fill
        add(softbox(7, 3, [1.00, 0.12, 0.08], 3.8), -4.5, -1.5, -8.0);    // low red rim
        const pmrem = new THREE.PMREMGenerator(renderer);
        const rt = pmrem.fromScene(env, 0.035, 0.1, 60);
        env.traverse((o) => {
          if (o.isMesh) { o.geometry.dispose(); o.material.map.dispose(); o.material.dispose(); }
        });
        pmrem.dispose();
        return rt.texture;
      }
      scene.environment = createEnvironment();

      /* ----- studio three-point lighting ----- */
      const keyLight = new THREE.DirectionalLight(0xeaf2ff, 3.4);
      keyLight.position.set(6, 9, 7);
      const fillLight = new THREE.DirectionalLight(0xffbe6a, 2.2);
      fillLight.position.set(-8, 3.2, 5.5);
      const rimLight = new THREE.DirectionalLight(0xe52521, 6.2);
      rimLight.position.set(-5.5, 3.2, -8.5);
      const rimCool = new THREE.DirectionalLight(0x7f9cff, 1.6);
      rimCool.position.set(6, 2.5, -8);
      scene.add(keyLight, fillLight, rimLight, rimCool);

      /* ----- PBR materials ----- */
      const mat = {
        steel: new THREE.MeshStandardMaterial({ color: 0xd9dde4, metalness: 0.94, roughness: 0.16, envMapIntensity: 1.35 }),
        steelSoft: new THREE.MeshStandardMaterial({ color: 0xa9afb9, metalness: 0.90, roughness: 0.26, envMapIntensity: 1.15 }),
        graphite: new THREE.MeshStandardMaterial({ color: 0x1b1e25, metalness: 0.88, roughness: 0.22, envMapIntensity: 1.3 }),
        blackSteel: new THREE.MeshStandardMaterial({ color: 0x101216, metalness: 0.90, roughness: 0.30, envMapIntensity: 1.05 }),
        gold: new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 1.0, roughness: 0.20, envMapIntensity: 1.55 }),
        goldValve: new THREE.MeshStandardMaterial({ color: 0xc9a54a, metalness: 0.95, roughness: 0.22, envMapIntensity: 1.35 }),
        red: new THREE.MeshPhysicalMaterial({ color: 0xe52521, metalness: 0.82, roughness: 0.24, clearcoat: 0.6, clearcoatRoughness: 0.2, emissive: 0x3d0504, emissiveIntensity: 0.5, envMapIntensity: 1.35 }),
        piston: new THREE.MeshStandardMaterial({ color: 0xcfd4dc, metalness: 0.92, roughness: 0.24, envMapIntensity: 1.3 }),
        ring: new THREE.MeshStandardMaterial({ color: 0x22252b, metalness: 0.95, roughness: 0.30 }),
        rubber: new THREE.MeshStandardMaterial({ color: 0x0a0b0e, metalness: 0.2, roughness: 0.58, envMapIntensity: 0.7 }),
        glassBlock: new THREE.MeshPhysicalMaterial({ color: 0x2b303a, metalness: 0.55, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.5, transparent: true, opacity: 0.20, side: THREE.DoubleSide, depthWrite: false }),
        glassHead: new THREE.MeshPhysicalMaterial({ color: 0x272b34, metalness: 0.5, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.4, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false }),
        glassCover: new THREE.MeshPhysicalMaterial({ color: 0x14161c, metalness: 0.15, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.6, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false }),
        oilTube: new THREE.MeshStandardMaterial({ color: 0x3a0a07, emissive: 0xff2c22, emissiveIntensity: 2.4, roughness: 0.4, metalness: 0.1 }),
        oilPool: new THREE.MeshBasicMaterial({ color: 0xff3b2a, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      };

      /* ----- geometry helpers ----- */
      function extrudeX(shape, depth, bevel, segments) {
        const b = bevel || 0;
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth,
          bevelEnabled: b > 0,
          bevelThickness: b,
          bevelSize: b,
          bevelSegments: segments || 2,
          curveSegments: 10
        });
        geo.translate(0, 0, -depth / 2);
        geo.rotateY(-Math.PI / 2); // shape x -> +Z, shape y -> +Y, depth -> X
        return geo;
      }
      function roundedRect(w, h, r) {
        const s = new THREE.Shape();
        const x = -w / 2, y = -h / 2;
        s.moveTo(x + r, y);
        s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
        return s;
      }
      function polyShape(pts) {
        const s = new THREE.Shape();
        s.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i += 1) s.lineTo(pts[i][0], pts[i][1]);
        s.closePath();
        return s;
      }
      function circlePoints(cx, cy, r, n) {
        const out = [];
        for (let i = 0; i < n; i += 1) {
          const a = (i / n) * TAU;
          out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
        }
        return out;
      }
      function convexHull(points) {
        const pts = points.slice().sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));
        const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
        const lower = [];
        for (let i = 0; i < pts.length; i += 1) {
          while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], pts[i]) <= 0) lower.pop();
          lower.push(pts[i]);
        }
        const upper = [];
        for (let i = pts.length - 1; i >= 0; i -= 1) {
          while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], pts[i]) <= 0) upper.pop();
          upper.push(pts[i]);
        }
        lower.pop(); upper.pop();
        return lower.concat(upper);
      }
      function add(parent, geo, material, x, y, z) {
        const m = new THREE.Mesh(geo, material);
        m.position.set(x || 0, y || 0, z || 0);
        parent.add(m);
        return m;
      }
      const xCyl = (r, len, seg) => new THREE.CylinderGeometry(r, r, len, seg || 24).rotateZ(Math.PI / 2);
      const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

      /* ----- engine layout constants ----- */
      const CR = 0.36;             // crank radius
      const ROD = 1.06;            // connecting rod length
      const BANK = 30 * DEG;       // half of the 60° V
      const CYL_DX = 0.175;        // split-pin lateral offset
      const JX = [-1.64, 0, 1.64]; // journal positions along X
      const Y_DECK = 1.68;
      const Y_SEAT = 1.72;
      const Y_CAM = 2.08;
      const Z_CAM = 0.27;
      const X_TIMING = 2.60;
      const FIRE = { R0: 0, R1: 600, R2: 120, L0: 240, L1: 480, L2: 360 };
      const journals = [
        { x: JX[0], bR: 30 * DEG, bL: 90 * DEG },
        { x: JX[1], bR: 150 * DEG, bL: 210 * DEG },
        { x: JX[2], bR: 270 * DEG, bL: 330 * DEG }
      ];
      const banks = [
        { key: 'R', b: BANK, dx: CYL_DX, prop: 'bR' },
        { key: 'L', b: -BANK, dx: -CYL_DX, prop: 'bL' }
      ];
      const rotYZ = (y, z, b) => [y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)];

      const engine = new THREE.Group();
      const cyls = [];
      for (let bi = 0; bi < banks.length; bi += 1) {
        const bank = banks[bi];
        for (let ji = 0; ji < 3; ji += 1) {
          const j = journals[ji];
          cyls.push({
            key: bank.key + ji,
            bank,
            ji,
            jx: j.x,
            x: j.x + bank.dx,
            beta: j[bank.prop],
            fire: FIRE[bank.key + ji] * DEG,
            valves: []
          });
        }
      }

      /* ================= CRANKCASE, OIL PAN, STATIC BLOCK ================= */
      add(engine, extrudeX(roundedRect(1.78, 1.16, 0.16), 4.92, 0.035, 3), mat.glassBlock, 0, -0.16, 0); // crankcase shell
      const panPts = [[-0.80, -0.72], [0.80, -0.72], [0.63, -1.40], [0.57, -1.47], [0.47, -1.50], [-0.47, -1.50], [-0.57, -1.47], [-0.63, -1.40]];
      add(engine, extrudeX(polyShape(panPts), 4.70, 0.03, 2), mat.glassBlock, 0, 0, 0); // oil pan shell
      add(engine, extrudeX(roundedRect(1.72, 0.09, 0.04), 4.95, 0.02, 2), mat.graphite, 0, -0.74, 0); // pan gasket flange
      add(engine, extrudeX(roundedRect(1.08, 0.07, 0.03), 4.55, 0.02, 2), mat.graphite, 0, -1.53, 0); // sump bottom
      for (let i = 0; i < 6; i += 1) {
        add(engine, box(4.15, 0.085, 0.038), mat.graphite, 0, -1.605, -0.36 + i * 0.144); // cooling fins
      }
      // crankcase frame + ribs
      add(engine, box(4.98, 0.085, 0.095), mat.graphite, 0, 0.415, 0.87);
      add(engine, box(4.98, 0.085, 0.095), mat.graphite, 0, 0.415, -0.87);
      add(engine, box(4.98, 0.075, 0.095), mat.graphite, 0, -0.735, 0.845);
      add(engine, box(4.98, 0.075, 0.095), mat.graphite, 0, -0.735, -0.845);
      for (let s = -1; s <= 1; s += 2) {
        for (let k = 0; k < 4; k += 1) {
          add(engine, box(0.125, 1.04, 0.055), mat.graphite, -2.42 + k * 1.613, -0.16, 0.905 * s);
        }
        add(engine, box(2.25, 0.058, 0.06), mat.graphite, 0, -0.17, 0.925 * s).rotation.z = 0.42;
        add(engine, box(2.25, 0.058, 0.06), mat.graphite, 0, -0.17, 0.925 * s).rotation.z = -0.42;
      }
      // main bearing caps + gold bolts
      const mains = [-2.28, -0.82, 0.82, 2.28];
      for (let i = 0; i < mains.length; i += 1) {
        const mx = mains[i];
        add(engine, extrudeX(roundedRect(0.78, 0.22, 0.05), 0.21, 0.02, 2), mat.blackSteel, mx, -0.285, 0);
        add(engine, xCyl(0.046, 0.34, 14), mat.gold, mx, -0.29, 0.30).rotation.z = Math.PI / 2;
        add(engine, xCyl(0.046, 0.34, 14), mat.gold, mx, -0.29, -0.30).rotation.z = Math.PI / 2;
      }
      // glowing oil galleries inside the crankcase
      add(engine, xCyl(0.030, 4.35, 12), mat.oilTube, 0, -0.52, 0.46);
      add(engine, xCyl(0.030, 4.35, 12), mat.oilTube, 0, -0.52, -0.46);
      add(engine, xCyl(0.022, 4.25, 10), mat.oilTube, 0, -0.28, 0.63);
      add(engine, xCyl(0.022, 4.25, 10), mat.oilTube, 0, -0.28, -0.63);
      const poolGeo = new THREE.BoxGeometry(3.9, 0.035, 0.86);
      add(engine, poolGeo, mat.oilPool, 0, -1.37, 0);
      add(engine, xCyl(0.026, 3.2, 10), mat.oilTube, 0, -1.18, 0.18);

      /* ================= TIMING GEAR GEOMETRY + VALVETRAIN HELPERS ================= */
      function gearGeometry(teeth, rRoot, rTip, thickness, holeR) {
        const pts = [];
        const step = TAU / teeth;
        for (let i = 0; i < teeth; i += 1) {
          const a = i * step;
          pts.push([Math.cos(a) * rRoot, Math.sin(a) * rRoot]);
          pts.push([Math.cos(a + step * 0.20) * rTip, Math.sin(a + step * 0.20) * rTip]);
          pts.push([Math.cos(a + step * 0.52) * rTip, Math.sin(a + step * 0.52) * rTip]);
          pts.push([Math.cos(a + step * 0.72) * rRoot, Math.sin(a + step * 0.72) * rRoot]);
        }
        const s = polyShape(pts);
        if (holeR) {
          const h = new THREE.Path();
          h.absarc(0, 0, holeR, 0, TAU, true);
          s.holes.push(h);
        }
        return extrudeX(s, thickness, 0.006, 1);
      }
      function camLobeShape() {
        const pts = [];
        const n = 44;
        for (let i = 0; i < n; i += 1) {
          const t = (i / n) * TAU;
          const s = Math.max(0, Math.sin(t));
          const r = 0.085 + 0.07 * Math.pow(s, 4);
          pts.push([Math.cos(t) * r, Math.sin(t) * r]);
        }
        return polyShape(pts);
      }
      function helixGeo() {
        const pts = [];
        const coils = 5, H = 0.21, samples = coils * 14;
        for (let i = 0; i <= samples; i += 1) {
          const t = i / samples;
          const a = t * coils * TAU;
          pts.push(new THREE.Vector3(Math.cos(a) * 0.062, t * H, Math.sin(a) * 0.062));
        }
        const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), samples, 0.009, 6, false);
        g.translate(0, -H / 2, 0);
        return g;
      }
      const VALVE_WINDOWS = {
        intake: { open: 345, dur: 240, mid: 465 },
        exhaust: { open: 150, dur: 225, mid: 262.5 }
      };
      const valveProfile = [
        [0.0, -0.055], [0.075, -0.048], [0.112, -0.02], [0.118, -0.006], [0.095, 0.004],
        [0.030, 0.014], [0.021, 0.030], [0.021, 0.205], [0.072, 0.210], [0.072, 0.262], [0.0, 0.265]
      ].map((p) => new THREE.Vector2(p[0], p[1]));
      const valveGeo = new THREE.LatheGeometry(valveProfile, 24);
      const valveSpringGeo = helixGeo();
      const camLobeGeo = extrudeX(camLobeShape(), 0.072, 0.011, 2);
      const camShaftGeo = xCyl(0.044, 5.06, 18);
      const camBearingGeo = xCyl(0.074, 0.06, 18);
      const coverBoltGeo = new THREE.CylinderGeometry(0.034, 0.04, 0.03, 6);
      const camShafts = [];

      /* ================= CYLINDER BANKS, HEADS, VALVETRAIN, CAM COVERS ================= */
      for (let bi = 0; bi < banks.length; bi += 1) {
        const bank = banks[bi];
        const bankGroup = new THREE.Group();
        bankGroup.rotation.x = bank.b;
        engine.add(bankGroup);
        bank.group = bankGroup;

        // translucent cylinder liners
        const linerGeo = new THREE.CylinderGeometry(0.425, 0.425, 1.12, 40, 1, true);
        const flangeTopGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.045, 40);
        const flangeBotGeo = new THREE.CylinderGeometry(0.445, 0.445, 0.045, 40);
        for (const c of cyls) {
          if (c.bank !== bank) continue;
          add(bankGroup, linerGeo, mat.glassBlock, c.x, 1.12, 0);
          add(bankGroup, flangeTopGeo, mat.steelSoft, c.x, 1.665, 0);
          add(bankGroup, flangeBotGeo, mat.graphite, c.x, 0.565, 0);
        }

        // stiffening ribs framing the cutaway block
        for (let s = -1; s <= 1; s += 2) {
          add(bankGroup, box(4.95, 0.075, 0.062), mat.graphite, 0, 1.69, 0.452 * s);
          add(bankGroup, box(4.95, 0.07, 0.062), mat.graphite, 0, 0.56, 0.452 * s);
          for (let k = 0; k < 4; k += 1) {
            add(bankGroup, box(0.075, 1.16, 0.062), mat.graphite, -2.43 + k * 1.62, 1.125, 0.452 * s);
          }
        }
        for (let k = 0; k < 2; k += 1) {
          const rx = -0.81 + k * 1.62;
          add(bankGroup, box(0.075, 0.06, 0.9), mat.graphite, rx, 1.69, 0);
          add(bankGroup, box(0.075, 0.06, 0.9), mat.graphite, rx, 0.56, 0);
        }

        // cylinder head: translucent slab + solid frame + golden head gasket line
        add(bankGroup, extrudeX(roundedRect(0.96, 0.22, 0.06), 4.92, 0.02, 2), mat.glassHead, 0, 1.80, 0);
        for (let s = -1; s <= 1; s += 2) {
          add(bankGroup, box(4.96, 0.10, 0.055), mat.graphite, 0, 1.80, 0.487 * s);
          add(bankGroup, box(4.90, 0.022, 0.04), mat.gold, 0, 1.677, 0.505 * s);
        }
        for (let e = -1; e <= 1; e += 2) {
          add(bankGroup, box(0.07, 0.24, 1.0), mat.graphite, 2.46 * e, 1.80, 0);
        }

        // valve cover: smoked glass roof framed with graphite and red anodized trim
        add(bankGroup, extrudeX(roundedRect(0.96, 0.075, 0.03), 4.86, 0.02, 2), mat.glassCover, 0, 2.30, 0);
        for (let s = -1; s <= 1; s += 2) {
          add(bankGroup, box(4.95, 0.33, 0.068), mat.graphite, 0, 2.135, 0.497 * s);
          add(bankGroup, box(4.92, 0.034, 0.086), mat.red, 0, 2.337, 0.497 * s);
        }
        for (let e = -1; e <= 1; e += 2) {
          add(bankGroup, box(0.075, 0.36, 1.035), mat.graphite, 2.45 * e, 2.155, 0);
          add(bankGroup, box(0.086, 0.034, 0.96), mat.red, 2.452 * e, 2.337, 0);
        }
        for (let s = -1; s <= 1; s += 2) {
          for (let k = 0; k < 5; k += 1) {
            add(bankGroup, coverBoltGeo, mat.gold, -2.14 + k * 1.07, 2.372, 0.497 * s);
          }
        }
        if (bank.key === 'R') {
          add(bankGroup, new THREE.CylinderGeometry(0.115, 0.125, 0.06, 24), mat.gold, -1.55, 2.375, 0.12);
          add(bankGroup, new THREE.CylinderGeometry(0.075, 0.075, 0.022, 24), mat.red, -1.55, 2.414, 0.12);
        }

        // camshafts, lobes and valves
        for (let s = -1; s <= 1; s += 2) {
          const zc = Z_CAM * s;
          const type = s < 0 ? 'intake' : 'exhaust';
          const win = VALVE_WINDOWS[type];
          const shaft = new THREE.Group();
          shaft.position.set(0, Y_CAM, zc);
          bankGroup.add(shaft);
          camShafts.push(shaft);
          add(shaft, camShaftGeo, mat.steel, 0.07, 0, 0);
          for (let k = 0; k < 4; k += 1) add(shaft, camBearingGeo, mat.graphite, mains[k], 0, 0);

          for (const c of cyls) {
            if (c.bank !== bank) continue;
            const lobe = add(shaft, camLobeGeo, mat.steel, c.x, 0, 0);
            const camMid = (c.fire + win.mid * DEG) / 2;
            lobe.rotation.x = Math.PI - camMid;
            const valve = add(bankGroup, valveGeo, type === 'intake' ? mat.steel : mat.goldValve, c.x, Y_SEAT, zc);
            const spring = add(bankGroup, valveSpringGeo, mat.steelSoft, c.x, Y_SEAT + 0.035 + 0.105, zc);
            c.valves.push({
              mesh: valve,
              spring,
              win,
              baseY: Y_SEAT,
              springBase: Y_SEAT + 0.035,
              springH: 0.21,
              maxLift: 0.07
            });
          }
        }
      }

      /* ================= FRONT TIMING DRIVE (gears, belt, damper) ================= */
      const camSprocketGeo = gearGeometry(30, 0.265, 0.305, 0.08, 0.062);
      const crankSprocketGeo = gearGeometry(18, 0.165, 0.21, 0.08, 0.06);
      const tensionerGearGeo = gearGeometry(14, 0.142, 0.178, 0.075, 0.05);
      const hubGeo = xCyl(0.072, 0.055, 18);
      const hubSmallGeo = xCyl(0.056, 0.055, 18);
      const dotGeo = xCyl(0.021, 0.016, 10);
      const capGeo = xCyl(0.036, 0.022, 16);
      const camSprocketGroups = [];

      for (let bi = 0; bi < banks.length; bi += 1) {
        const bank = banks[bi];
        for (let s = -1; s <= 1; s += 2) {
          const pos = rotYZ(Y_CAM, Z_CAM * s, bank.b);
          const g = new THREE.Group();
          g.position.set(X_TIMING, pos[0], pos[1]);
          engine.add(g);
          camSprocketGroups.push(g);
          add(g, camSprocketGeo, mat.steelSoft, 0, 0, 0);
          add(g, hubGeo, mat.gold, 0.058, 0, 0);
          add(g, capGeo, mat.red, 0.092, 0, 0);
          add(g, dotGeo, mat.red, 0.046, 0.19, 0);
          bank.sprocketPos = bank.sprocketPos || {};
          bank.sprocketPos[s] = pos;
        }
      }

      const tensionerPos = { y: 0.56, z: 1.44 };
      const tensionerGroup = new THREE.Group();
      tensionerGroup.position.set(X_TIMING, tensionerPos.y, tensionerPos.z);
      engine.add(tensionerGroup);
      add(tensionerGroup, tensionerGearGeo, mat.steelSoft, 0, 0, 0);
      add(tensionerGroup, hubSmallGeo, mat.gold, 0.055, 0, 0);
      add(tensionerGroup, xCyl(0.028, 0.02, 12), mat.red, 0.086, 0, 0);
      add(tensionerGroup, dotGeo, mat.red, 0.044, 0.105, 0);
      // tensioner arm + pivot
      add(engine, box(0.07, 0.44, 0.095), mat.graphite, X_TIMING - 0.078, 0.385, 1.345).rotation.x = 0.50;
      add(engine, xCyl(0.062, 0.1, 16), mat.graphite, X_TIMING - 0.078, 0.2, 1.24);
      add(engine, xCyl(0.03, 0.115, 12), mat.gold, X_TIMING - 0.078, 0.2, 1.24);

      // timing belt: convex hull around the rotating sprockets
      const beltCircles = [
        { y: 0, z: 0, r: 0.21 + 0.047 },
        { y: tensionerPos.y, z: tensionerPos.z, r: 0.178 + 0.047 }
      ];
      for (let bi = 0; bi < banks.length; bi += 1) {
        for (let s = -1; s <= 1; s += 2) {
          const pos = banks[bi].sprocketPos[s];
          beltCircles.push({ y: pos[0], z: pos[1], r: 0.305 + 0.047 });
        }
      }
      const beltCloud = [];
      for (let i = 0; i < beltCircles.length; i += 1) {
        const c = beltCircles[i];
        for (let k = 0; k < 56; k += 1) {
          const a = (k / 56) * TAU;
          beltCloud.push([c.z + Math.cos(a) * c.r, c.y + Math.sin(a) * c.r]);
        }
      }
      const beltHull = convexHull(beltCloud);
      const beltOuter = polyShape(beltHull);
      // Hollow loop: inset the hull so the belt wraps the sprockets without hiding their teeth
      const beltInner = [];
      const bn = beltHull.length;
      const beltWidth = 0.054;
      for (let i = 0; i < bn; i += 1) {
        const p0 = beltHull[(i - 1 + bn) % bn], p1 = beltHull[i], p2 = beltHull[(i + 1) % bn];
        let ax = p1[0] - p0[0], ay = p1[1] - p0[1];
        const la = Math.hypot(ax, ay) || 1; ax /= la; ay /= la;
        let bx = p2[0] - p1[0], by = p2[1] - p1[1];
        const lb = Math.hypot(bx, by) || 1; bx /= lb; by /= lb;
        const n1x = -ay, n1y = ax, n2x = -by, n2y = bx;
        let mx = n1x + n2x, my = n1y + n2y;
        const lm = Math.hypot(mx, my) || 1; mx /= lm; my /= lm;
        const cosHalf = Math.max(0.35, mx * n1x + my * n1y);
        beltInner.push([p1[0] + (beltWidth / cosHalf) * mx, p1[1] + (beltWidth / cosHalf) * my]);
      }
      const beltHole = new THREE.Path();
      beltHole.moveTo(beltInner[0][0], beltInner[0][1]);
      for (let i = beltInner.length - 1; i >= 1; i -= 1) beltHole.lineTo(beltInner[i][0], beltInner[i][1]);
      beltHole.closePath();
      beltOuter.holes.push(beltHole);
      const beltMesh = add(engine, extrudeX(beltOuter, 0.088, 0.012, 2), mat.rubber, X_TIMING, 0, 0);
      beltMesh.name = 'timing-belt';

      /* ================= CRANKSHAFT (split-pin V6, polished webs) ================= */
      function webShape() {
        const rb = 0.14, wa = 0.085, rc = 0.47, phi = 64 * DEG, K = CR;
        const yJoin = K - Math.sqrt(rb * rb - wa * wa);
        const pts = [];
        const aR = Math.atan2(yJoin - K, wa);
        for (let i = 0; i <= 16; i += 1) {
          const a = Math.PI / 2 + (aR - Math.PI / 2) * (i / 16);
          pts.push([Math.cos(a) * rb, K + Math.sin(a) * rb]);
        }
        const yArm = -wa / Math.tan(phi);
        pts.push([wa, yArm]);
        for (let i = 0; i <= 30; i += 1) {
          const d = phi - (2 * phi) * (i / 30);
          pts.push([rc * Math.sin(d), -rc * Math.cos(d)]);
        }
        pts.push([-wa, yArm]);
        pts.push([-wa, yJoin]);
        let aL = Math.atan2(yJoin - K, -wa);
        if (aL < 0) aL += TAU;
        for (let i = 1; i <= 16; i += 1) {
          const a = aL + (Math.PI / 2 - aL) * (i / 16);
          pts.push([Math.cos(a) * rb, K + Math.sin(a) * rb]);
        }
        const s = polyShape(pts);
        const hole = new THREE.Path();
        hole.absarc(0, -0.30, 0.07, 0, TAU, true);
        s.holes.push(hole);
        return s;
      }

      const crankGroup = new THREE.Group();
      engine.add(crankGroup);
      const webGeo = extrudeX(webShape(), 0.075, 0.014, 2);
      const crankPinGeo = xCyl(0.105, 0.31, 24);
      const mainJournalGeo = xCyl(0.15, 0.30, 28);
      for (let i = 0; i < cyls.length; i += 1) {
        const c = cyls[i];
        const pin = new THREE.Group();
        pin.position.set(c.x, 0, 0);
        pin.rotation.x = c.beta;
        crankGroup.add(pin);
        add(pin, crankPinGeo, mat.steel, 0, CR, 0);
        add(pin, webGeo, mat.steel, 0.105, 0, 0);
        add(pin, webGeo, mat.steel, -0.105, 0, 0);
      }
      for (let i = 0; i < mains.length; i += 1) {
        add(crankGroup, mainJournalGeo, mat.steel, mains[i], 0, 0);
      }
      add(crankGroup, xCyl(0.085, 0.44, 20), mat.steel, 2.45, 0, 0);       // front snout
      add(crankGroup, xCyl(0.335, 0.075, 36), mat.blackSteel, -2.42, 0, 0); // rear flange

      // crank timing sprocket (spins with the crankshaft)
      add(crankGroup, crankSprocketGeo, mat.graphite, X_TIMING, 0, 0);
      add(crankGroup, hubGeo, mat.gold, X_TIMING + 0.058, 0, 0);
      add(crankGroup, capGeo, mat.red, X_TIMING + 0.092, 0, 0);
      add(crankGroup, dotGeo, mat.red, X_TIMING + 0.045, 0.145, 0);

      // harmonic damper / accessory pulley on the nose
      const damperProfile = [
        [0.12, -0.075], [0.43, -0.075], [0.43, -0.035], [0.385, -0.024], [0.385, -0.004],
        [0.43, 0.008], [0.43, 0.035], [0.385, 0.046], [0.385, 0.062], [0.30, 0.075]
      ].map((p) => new THREE.Vector2(p[0], p[1]));
      const damperGeo = new THREE.LatheGeometry(damperProfile, 56);
      damperGeo.rotateZ(-Math.PI / 2);
      add(crankGroup, damperGeo, mat.blackSteel, 2.86, 0, 0);
      const redRingGeo = new THREE.TorusGeometry(0.432, 0.012, 8, 60).rotateY(Math.PI / 2);
      add(crankGroup, redRingGeo, mat.red, 2.822, 0, 0);
      add(crankGroup, xCyl(0.095, 0.10, 20), mat.gold, 2.94, 0, 0);
      add(crankGroup, xCyl(0.048, 0.022, 16), mat.red, 2.995, 0, 0);

      /* ================= PISTONS + CONNECTING RODS ================= */
      const pistonProfile = [
        [0.30, -0.21], [0.345, -0.19], [0.368, -0.10], [0.37, -0.02], [0.37, 0.12],
        [0.37, 0.155], [0.35, 0.18], [0.0, 0.186]
      ].map((p) => new THREE.Vector2(p[0], p[1]));
      const pistonGeo = new THREE.LatheGeometry(pistonProfile, 40);
      const ringGeo = new THREE.TorusGeometry(0.372, 0.011, 8, 44).rotateX(Math.PI / 2);
      const wristPinGeo = xCyl(0.06, 0.56, 18);
      const rodShankGeo = new THREE.CylinderGeometry(0.058, 0.088, ROD - 0.24, 8);
      rodShankGeo.rotateY(Math.PI / 8);
      const rodBigGeo = new THREE.TorusGeometry(0.115, 0.05, 12, 30).rotateY(Math.PI / 2);
      const rodSmallGeo = new THREE.TorusGeometry(0.068, 0.034, 10, 24).rotateY(Math.PI / 2);
      for (let i = 0; i < cyls.length; i += 1) {
        const c = cyls[i];
        const pg = new THREE.Group();
        pg.rotation.x = c.bank.b;
        engine.add(pg);
        c.piston = pg;
        add(pg, pistonGeo, mat.piston, 0, 0, 0);
        add(pg, ringGeo, mat.ring, 0, 0.035, 0);
        add(pg, ringGeo, mat.ring, 0, 0.076, 0);
        add(pg, ringGeo, mat.ring, 0, 0.117, 0);
        add(pg, wristPinGeo, mat.steel, 0, 0, 0);

        const rg = new THREE.Group();
        engine.add(rg);
        c.rod = rg;
        add(rg, rodBigGeo, mat.steel, 0, 0, 0);
        add(rg, rodShankGeo, mat.steelSoft, 0, ROD / 2, 0);
        add(rg, rodSmallGeo, mat.steel, 0, ROD, 0);
      }

      /* ================= BOUNDS (before glow particles / sprites) ================= */
      const boundsCenter = new THREE.Box3().setFromObject(engine).getCenter(new THREE.Vector3());

      /* ================= OIL GLOW: sprites, particles, inner lights ================= */
      function makeGlowTexture() {
        const c = document.createElement('canvas');
        c.width = 128; c.height = 128;
        const x = c.getContext('2d');
        const g = x.createRadialGradient(64, 64, 2, 64, 64, 63);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.22, 'rgba(255,235,205,.78)');
        g.addColorStop(0.55, 'rgba(255,110,70,.28)');
        g.addColorStop(1, 'rgba(255,60,40,0)');
        x.fillStyle = g; x.fillRect(0, 0, 128, 128);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      }
      const glowTex = makeGlowTexture();
      function glowSprite(rgb, opacity, x, y, z, sx, sy) {
        const m = new THREE.SpriteMaterial({
          map: glowTex,
          color: new THREE.Color().setRGB(rgb[0], rgb[1], rgb[2]),
          transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false
        });
        const s = new THREE.Sprite(m);
        s.position.set(x, y, z);
        s.scale.set(sx, sy, 1);
        engine.add(s);
        return s;
      }
      glowSprite([1.7, 0.26, 0.16], 0.50, 0, -1.08, 0, 3.6, 1.7);      // sump aura
      glowSprite([1.5, 0.24, 0.15], 0.42, 1.7, -0.52, 0, 2.0, 1.3);    // front galleries
      glowSprite([1.5, 0.24, 0.15], 0.42, -1.7, -0.52, 0, 2.0, 1.3);   // rear galleries
      glowSprite([1.3, 0.82, 0.36], 0.16, 0, 1.0, 0, 3.2, 2.2);        // warm cylinder fill
      glowSprite([1.5, 0.2, 0.13], 0.20, -1.0, 0.15, -1.35, 4.4, 3.2); // rear red halo

      const innerRed = new THREE.PointLight(0xff3524, 2.6, 5.0, 2);
      innerRed.position.set(0, -0.45, 0);
      const innerWarm = new THREE.PointLight(0xffb45e, 1.1, 4.5, 2);
      innerWarm.position.set(0, 1.1, 0);
      engine.add(innerRed, innerWarm);

      // golden-red oil film micro particles circulating around pistons
      let pSeed = 20260214;
      const prnd = () => { pSeed = (pSeed * 1664525 + 1013904223) >>> 0; return pSeed / 4294967296; };
      const P_COUNT = 170;
      const pParts = [];
      const pPositions = new Float32Array(P_COUNT * 3);
      const pColors = new Float32Array(P_COUNT * 3);
      const cGold = new THREE.Color(0xffc65c), cRed = new THREE.Color(0xff4632), cMix = new THREE.Color();
      for (let i = 0; i < P_COUNT; i += 1) {
        const c = cyls[i % cyls.length];
        const b = c.bank.b;
        pParts.push({
          x0: c.x + (prnd() - 0.5) * 0.5,
          y0: 0.86 + prnd() * 0.6,
          z0: (prnd() - 0.5) * 0.42,
          rx: 0.05 + prnd() * 0.15,
          ry: 0.05 + prnd() * 0.19,
          rz: 0.05 + prnd() * 0.13,
          sp: (0.35 + prnd() * 0.8) * (prnd() < 0.5 ? -1 : 1),
          ph: prnd() * TAU,
          wob: 0.25 + prnd() * 0.5,
          cb: Math.cos(b),
          sb: Math.sin(b)
        });
        cMix.copy(cRed).lerp(cGold, 0.2 + prnd() * 0.75);
        pColors[i * 3] = cMix.r; pColors[i * 3 + 1] = cMix.g; pColors[i * 3 + 2] = cMix.b;
      }
      const dotCanvas = document.createElement('canvas');
      dotCanvas.width = 64; dotCanvas.height = 64;
      const dctx = dotCanvas.getContext('2d');
      const dg = dctx.createRadialGradient(32, 32, 1, 32, 32, 31);
      dg.addColorStop(0, 'rgba(255,255,255,1)');
      dg.addColorStop(0.3, 'rgba(255,240,220,.85)');
      dg.addColorStop(1, 'rgba(255,255,255,0)');
      dctx.fillStyle = dg; dctx.fillRect(0, 0, 64, 64);
      const dotTex = new THREE.CanvasTexture(dotCanvas);
      dotTex.colorSpace = THREE.SRGBColorSpace;
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
      const pMat = new THREE.PointsMaterial({
        size: 0.058, map: dotTex, vertexColors: true, transparent: true, opacity: 0.95,
        depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false
      });
      const oilPoints = new THREE.Points(pGeo, pMat);
      oilPoints.frustumCulled = false;
      engine.add(oilPoints);

      function updateParticles(t) {
        for (let i = 0; i < P_COUNT; i += 1) {
          const p = pParts[i];
          const a = p.ph + p.sp * t;
          const lx = p.x0 + Math.sin(a * 0.6 + p.ph) * 0.07 + Math.sin(t * 0.35 + p.ph) * 0.05;
          const ly = p.y0 + Math.sin(a) * p.ry + Math.cos(t * p.wob + p.ph) * 0.04;
          const lz = p.z0 + Math.cos(a) * p.rz;
          const k = i * 3;
          pPositions[k] = lx;
          pPositions[k + 1] = ly * p.cb - lz * p.sb;
          pPositions[k + 2] = ly * p.sb + lz * p.cb;
        }
        pGeo.attributes.position.needsUpdate = true;
      }

      /* ================= FIT POINT CLOUD =================
         Tight per-part bounds (not one giant AABB) so the V6 fills the stage
         in every pose: 24 yaw steps x 3 pitch extremes, sampled after posing. */
      const UP = new THREE.Vector3(0, 1, 0);
      const tmpDir = new THREE.Vector3();
      updatePose(0.8, 0.8);
      engine.updateMatrixWorld(true);
      const fitPoints = [];
      const fitSeen = new Set();
      const fitVert = new THREE.Vector3();
      engine.traverse((o) => {
        if (!o.isMesh || !o.geometry) return;
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        const b = o.geometry.boundingBox;
        if (!b) return;
        for (let ix = 0; ix < 2; ix += 1) {
          for (let iy = 0; iy < 2; iy += 1) {
            for (let iz = 0; iz < 2; iz += 1) {
              fitVert.set(ix ? b.max.x : b.min.x, iy ? b.max.y : b.min.y, iz ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld);
              const key = Math.round(fitVert.x * 16) + ',' + Math.round(fitVert.y * 16) + ',' + Math.round(fitVert.z * 16);
              if (fitSeen.has(key)) continue;
              fitSeen.add(key);
              fitPoints.push(fitVert.x - boundsCenter.x, fitVert.y - boundsCenter.y, fitVert.z - boundsCenter.z);
            }
          }
        }
      });

      /* ================= SCENE RIG (pivot -> yaw -> engine) ================= */
      const pivot = new THREE.Group();
      pivot.position.copy(boundsCenter);
      const yawGroup = new THREE.Group();
      pivot.add(yawGroup);
      yawGroup.add(engine);
      engine.position.set(-boundsCenter.x, -boundsCenter.y, -boundsCenter.z);
      scene.add(pivot);

      /* ================= ANIMATION STATE ================= */
      const CRANK_SPEED = 1.5;    // rad/s — calm, premium idle
      const AUTO_SPEED = 0.17;    // rad/s turntable
      let phi = 0.62;
      let simTime = 0.8;
      let yaw = -0.18;
      let pitch = 0.05;
      let pitchTarget = 0.05;
      let yawVel = 0;
      let autoAmt = 1;
      let scrollTilt = 0;
      let scrollTiltTarget = 0;
      let w = 0, h = 0;
      let running = false;
      let raf = 0;
      let lastTs = 0;

      function updateDynamics(dt) {
        const kAuto = 1 - Math.exp(-dt * (dragging ? 14 : 0.9));
        autoAmt += ((dragging ? 0 : 1) - autoAmt) * kAuto;
        if (!dragging) {
          yaw += yawVel * dt;
          yawVel *= Math.exp(-dt * 2.8);
          yaw += AUTO_SPEED * autoAmt * dt;
        }
        scrollTilt += (scrollTiltTarget - scrollTilt) * (1 - Math.exp(-dt * 4));
        const pt = clamp(pitchTarget + scrollTilt, -0.42, 0.52);
        pitch += (pt - pitch) * (1 - Math.exp(-dt * (dragging ? 9 : 5)));
      }

      function updatePose(ph, t) {
        crankGroup.rotation.x = ph;
        const gamma = ph * 0.5;
        for (let i = 0; i < camShafts.length; i += 1) camShafts[i].rotation.x = gamma;
        for (let i = 0; i < camSprocketGroups.length; i += 1) camSprocketGroups[i].rotation.x = gamma;
        tensionerGroup.rotation.x = -ph * 0.85;
        const phiDeg = ((ph / DEG) % 720 + 720) % 720;
        for (let i = 0; i < cyls.length; i += 1) {
          const c = cyls[i];
          const b = c.bank.b;
          const alpha = c.beta + ph;
          const ca = Math.cos(alpha), sa = Math.sin(alpha);
          const rel = alpha - b;
          const sr = CR * Math.sin(rel);
          const s = CR * Math.cos(rel) + Math.sqrt(ROD * ROD - sr * sr);
          const cb = Math.cos(b), sb = Math.sin(b);
          const py = s * cb, pz = s * sb;
          c.piston.position.set(c.x, py, pz);
          const by = CR * ca, bz = CR * sa;
          c.rod.position.set(c.x, by, bz);
          tmpDir.set(0, py - by, pz - bz).normalize();
          c.rod.quaternion.setFromUnitVectors(UP, tmpDir);

          const cycle = ((phiDeg - c.fire / DEG) % 720 + 720) % 720;
          for (let v = 0; v < c.valves.length; v += 1) {
            const vl = c.valves[v];
            const u = (cycle - vl.win.open) / vl.win.dur;
            const lift = (u > 0 && u < 1) ? vl.maxLift * Math.pow(Math.sin(Math.PI * u), 2) : 0;
            vl.mesh.position.y = vl.baseY - lift;
            const sh = vl.springH - lift;
            vl.spring.scale.y = sh / vl.springH;
            vl.spring.position.y = vl.springBase + sh / 2;
          }
        }
        updateParticles(t);
      }

      function applyRig() {
        pivot.rotation.x = pitch;
        yawGroup.rotation.y = yaw;
        camTarget.copy(boundsCenter).addScaledVector(CAM_UP, camOff);
        camera.position.copy(camTarget).addScaledVector(DIR, camDist);
        camera.lookAt(camTarget);
        camera.updateMatrixWorld(true);
      }

      function renderOnce() {
        updatePose(phi, simTime);
        applyRig();
        renderer.render(scene, camera);
      }

      /* ================= CAMERA (auto-framing dolly keeps the V6 inside the safe band) =================
         All fit points are measured relative to the Y axis through boundsCenter. For a camera
         at boundsCenter + CAM_UP * off + DIR * d the projected NDC coordinates are
           nx = xc / ((d - zc) * tan * aspect),   ny = (yc - off) / ((d - zc) * tan).
         Horizontal limits give d >= zc + |xc| / (limX * tan * aspect); the vertical band
         [bottom, top] is feasible for all points once (top - bottom) * tan * d >= A - B,
         and any off in [A - top*tan*d, B - bottom*tan*d] centres the silhouette in the band.
         Both values are recomputed for the live yaw/pitch and eased each frame, so the V6
         stays generously framed through the whole turntable cycle and while dragging. */
      const DIR = new THREE.Vector3(0.56, 0.30, 0.77).normalize();
      const CAM_RIGHT = new THREE.Vector3().crossVectors(DIR.clone().negate(), new THREE.Vector3(0, 1, 0)).normalize();
      const CAM_UP = new THREE.Vector3().crossVectors(CAM_RIGHT, DIR.clone().negate()).normalize();
      const camTarget = new THREE.Vector3();
      const FIT_LIMX = 0.9;
      let fitTop = 0.8, fitBottom = -0.6, fitTan = Math.tan(16 * DEG), fitAspect = 1.2;
      let camDist = 12, camOff = 0;

      function requiredFitAt(yawRad, pitchRad) {
        const cy = Math.cos(yawRad), sy = Math.sin(yawRad);
        const cp = Math.cos(pitchRad), sp = Math.sin(pitchRad);
        const kx = FIT_LIMX * fitTan * fitAspect;
        const topK = fitTop * fitTan;
        const botK = fitBottom * fitTan;
        let dH = 4, A = -Infinity, B = Infinity;
        for (let i = 0; i < fitPoints.length; i += 3) {
          const px = fitPoints[i], py = fitPoints[i + 1], pz = fitPoints[i + 2];
          const x1 = px * cy + pz * sy;
          const z1 = -px * sy + pz * cy;
          const y2 = py * cp - z1 * sp;
          const z2 = py * sp + z1 * cp;
          const xc = x1 * CAM_RIGHT.x + y2 * CAM_RIGHT.y + z2 * CAM_RIGHT.z;
          const yc = x1 * CAM_UP.x + y2 * CAM_UP.y + z2 * CAM_UP.z;
          const zc = x1 * DIR.x + y2 * DIR.y + z2 * DIR.z;
          const dx = zc + Math.abs(xc) / kx;
          if (dx > dH) dH = dx;
          const a = yc + topK * zc;
          const b = yc + botK * zc;
          if (a > A) A = a;
          if (b < B) B = b;
        }
        const dV = (A - B) / (topK - botK);
        const d = Math.max(dH, dV, 4) * 1.012;
        const lo = A - topK * d;
        const hi = B - botK * d;
        return { d, off: (lo + hi) / 2 };
      }

      function fitCamera() {
        const mobile = w < 720;
        // Reserve the caption and HUD strips so the engine always sits in clean space
        const capEl = stage.querySelector('.engine-stage__caption');
        const capH = capEl ? capEl.getBoundingClientRect().height : 0;
        const safeBottom = capH + (mobile ? 14 : 24) + (mobile ? 4 : 10);
        const safeTop = mobile ? 34 : 46;
        let bandBottom = clamp(-1 + 2 * (safeBottom / h), -0.78, -0.22);
        let bandTop = clamp(1 - 2 * (safeTop / h), 0.52, 0.86);
        const shortfall = 0.9 - (bandTop - bandBottom);
        if (shortfall > 0) {
          bandBottom = Math.max(-0.78, bandBottom - shortfall * 0.6);
          bandTop = Math.min(0.86, bandTop + shortfall * 0.6);
        }
        const span = bandTop - bandBottom;
        fitTop = bandTop - span * 0.02;
        fitBottom = bandBottom + span * 0.02;
        fitAspect = w / h;
        fitTan = Math.tan((camera.fov * DEG) / 2);
        camera.aspect = fitAspect;
        camera.updateProjectionMatrix();
        const fit = requiredFitAt(yaw, pitch);
        camDist = fit.d;
        camOff = fit.off;
        camTarget.copy(boundsCenter).addScaledVector(CAM_UP, camOff);
        camera.position.copy(camTarget).addScaledVector(DIR, camDist);
        camera.up.set(0, 1, 0);
        camera.lookAt(camTarget);
        camera.updateMatrixWorld(true);
      }

      /* ================= RESIZE / PAUSE / POINTER CONTROL ================= */
      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      let reduced = motionQuery.matches;
      let ready = false;
      let inView = true;

      function resize() {
        const rect = stage.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2) return;
        w = rect.width; h = rect.height;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 720 ? 1.8 : 2));
        renderer.setSize(w, h, false);
        fitCamera();
        if (!running && ready) renderOnce();
      }

      function sync() {
        const shouldRun = ready && !reduced && active && inView && !document.hidden;
        if (shouldRun && !running) {
          running = true;
          lastTs = 0;
          raf = requestAnimationFrame(frame);
        } else if (!shouldRun && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
        if (!running && ready) renderOnce();
      }

      function frame(ts) {
        if (!running) return;
        const now = ts / 1000;
        let dt = lastTs ? now - lastTs : 0.016;
        lastTs = now;
        if (dt > 0.05) dt = 0.05;
        simTime += dt;
        phi += CRANK_SPEED * dt;
        updateDynamics(dt);
        const fit = requiredFitAt(yaw, pitch);
        const ease = 1 - Math.exp(-dt * (dragging ? 10 : 4.2));
        camDist += (fit.d - camDist) * ease;
        camOff += (fit.off - camOff) * ease;
        renderOnce();
        raf = requestAnimationFrame(frame);
      }

      let dragging = false;
      let dragId = null;
      let lastX = 0, lastY = 0, lastMoveT = 0;

      function interactive() {
        return ready && !reduced && active && inView && !document.hidden;
      }

      function onPointerDown(e) {
        if (!ready || reduced) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragging = true;
        dragId = e.pointerId;
        lastX = e.clientX; lastY = e.clientY;
        lastMoveT = performance.now();
        yawVel = 0;
        stage.classList.add('is-dragging');
        stage.classList.add('is-touched');
        try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        if (e.pointerType === 'mouse') e.preventDefault();
      }
      function onPointerMove(e) {
        if (!dragging || e.pointerId !== dragId) return;
        const now = performance.now();
        const dx = e.clientX - lastX, dy = e.clientY - lastY;
        lastX = e.clientX; lastY = e.clientY;
        const dtm = Math.max(8, now - lastMoveT) / 1000;
        lastMoveT = now;
        yaw += dx * 0.0068;
        pitchTarget = clamp(pitchTarget + dy * 0.0046, -0.30, 0.42);
        const inst = clamp((dx * 0.0068) / dtm, -7, 7);
        yawVel = yawVel * 0.55 + inst * 0.45;
        if (!interactive() && !reduced) renderOnce();
      }
      function endDrag(e) {
        if (!dragging || (e && e.pointerId !== dragId)) return;
        dragging = false;
        dragId = null;
        stage.classList.remove('is-dragging');
        try { if (e && stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        if (e && (e.type === 'pointercancel' || performance.now() - lastMoveT > 90)) yawVel = 0;
      }

      function updateScrollTilt() {
        if (!ready) return;
        const rect = stage.getBoundingClientRect();
        if (rect.height < 2) return;
        const vh = window.innerHeight || 1;
        const stageMid = rect.top + rect.height / 2;
        const p = clamp((vh / 2 - stageMid) / (vh * 0.55), -1, 1);
        scrollTiltTarget = p * 0.11;
      }

      stage.addEventListener('pointerdown', onPointerDown);
      stage.addEventListener('pointermove', onPointerMove);
      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', endDrag);
      stage.addEventListener('lostpointercapture', endDrag);
      canvas.addEventListener('dragstart', (e) => e.preventDefault());
      canvas.addEventListener('webglcontextlost', (e) => e.preventDefault(), false);
      window.addEventListener('scroll', updateScrollTilt, { passive: true });

      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => resize());
        ro.observe(stage);
      } else {
        window.addEventListener('resize', resize, { passive: true });
      }
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          for (let i = 0; i < entries.length; i += 1) inView = entries[i].isIntersecting;
          sync();
        }, { threshold: 0.01 });
        io.observe(stage);
      }
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) lastTs = 0;
        sync();
      });
      const onMotionChange = (event) => {
        reduced = event.matches;
        if (reduced) {
          dragging = false; dragId = null; yawVel = 0;
          stage.classList.remove('is-dragging');
        }
        sync();
      };
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
      else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);

      /* ================= START ================= */
      function start() {
        ready = true;
        updateScrollTilt();
        resize();
        updatePose(phi, simTime);
        applyRig();
        renderer.render(scene, camera);
        mark('ready', '3D-сцена активна', '3D-сцена готова');
        sync();
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => { if (ready) resize(); });
        }
      }

      return {
        start,
        setActive(value) {
          active = Boolean(value);
          sync();
        }
      };
    }

    async function boot() {
      let THREE;
      try {
        THREE = await loadThree();
      } catch (err) {
        stage.dataset.engineError = String((err && err.message) || err);
        mark('failed', '3D-сцена недоступна', 'Не удалось загрузить 3D-модель. Проверьте подключение к сети и обновите страницу.');
        return;
      }
      try {
        runtime = createRuntime(THREE);
        runtime.setActive(active);
        runtime.start();
      } catch (err) {
        runtime = null;
        stage.dataset.engineError = String((err && err.message) || err);
        mark('failed', '3D-сцена недоступна', 'Не удалось запустить 3D-сцену на этом устройстве. Обновите браузер или включите аппаратное ускорение.');
      }
    }

    boot();

    return {
      setActive(value) {
        active = Boolean(value);
        if (runtime) runtime.setActive(active);
      }
    };
  })();

  /* ---------- FOCUS TRAP ---------- */
  function trapFocus(event, container) {
    const nodes = $$(FOCUSABLE, container).filter((el) => !el.hidden && el.getClientRects().length > 0 && !el.hasAttribute('disabled'));
    if (!nodes.length) {
      event.preventDefault();
      container.focus({ preventScroll: true });
      return;
    }
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const activeEl = document.activeElement;
    if (event.shiftKey) {
      if (activeEl === first || !container.contains(activeEl)) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      }
    } else if (activeEl === last || !container.contains(activeEl)) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  }

  /* ---------- INIT & EVENTS ---------- */
  function init() {
    initReveals();
    renderCatalog();
    renderCategoryChips();
    renderFilterChips();
    applyFilters({ restart: false });
    scanReveals($('#view-home'));

    const initialRoute = routeFromHash();
    history.replaceState({ route: initialRoute }, '', `#${initialRoute}`);
    navigate(initialRoute, { history: false, scroll: true });

    // Header
    menuBtn.addEventListener('click', openDrawer);
    searchBtn.addEventListener('click', () => (state.search ? closeSearch() : openSearch()));
    $('#search-close').addEventListener('click', () => closeSearch());
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      renderSearch();
      searchInput.focus({ preventScroll: true });
    });
    searchInput.addEventListener('input', renderSearch);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const firstResult = $('.search-result', searchResults);
        if (firstResult) {
          e.preventDefault();
          firstResult.click();
        }
      }
    });

    // Catalog filters
    categoryChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-category]');
      if (!chip) return;
      const value = chip.dataset.category;
      if (state.category === value) return;
      setCatalogFilter({ category: value });
      centerChip(categoryChips, chip);
    });
    viscosityChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-viscosity]');
      if (!chip) return;
      const value = chip.dataset.viscosity;
      if (state.viscosity === value) return;
      setCatalogFilter({ viscosity: value });
      centerChip(viscosityChips, chip);
    });
    lineChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-line]');
      if (!chip) return;
      const value = chip.dataset.line;
      if (state.line === value) return;
      setCatalogFilter({ line: value });
      centerChip(lineChips, chip);
    });
    catalogReset.addEventListener('click', resetFilters);

    // Product modal volumes
    $('#pm-volumes').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-volume]');
      if (!chip) return;
      const p = bySlug.get(state.modalSlug);
      if (!p) return;
      state.modalVolume = chip.dataset.volume;
      $$('.volume-chip', $('#pm-volumes')).forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      updateModalLinks(p);
    });
    $('#pm-close').addEventListener('click', () => closeModal());

    // City tabs
    cityTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-city]');
      if (btn) setCity(btn.dataset.city, false);
    });
    cityTabs.addEventListener('keydown', (e) => {
      const btn = e.target.closest('[data-city]');
      if (!btn) return;
      const buttons = $$('[data-city]', cityTabs);
      const current = buttons.indexOf(btn);
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (current + 1) % buttons.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (current - 1 + buttons.length) % buttons.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = buttons.length - 1;
      if (next < 0) return;
      e.preventDefault();
      setCity(buttons[next].dataset.city, true);
    });

    // Partner form
    partnerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitPartnerForm();
    });
    Object.keys(formFields).forEach((key) => {
      const cfg = formFields[key];
      if (!cfg.el) return;
      if (key === 'phone') {
        cfg.el.addEventListener('input', () => {
          const formatted = formatPhone(cfg.el.value);
          if (formatted !== cfg.el.value) cfg.el.value = formatted;
          if (cfg.el.closest('.field').classList.contains('has-error')) validateField('phone');
        });
      } else if (key === 'business') {
        cfg.el.addEventListener('change', () => validateField('business'));
      } else {
        cfg.el.addEventListener('input', () => {
          if (cfg.el.closest('.field').classList.contains('has-error')) validateField(key);
        });
      }
      cfg.el.addEventListener('blur', () => {
        if (cfg.el.value && cfg.el.closest('.field').classList.contains('has-error')) validateField(key);
      });
    });
    $('#pf-again').addEventListener('click', resetPartnerForm);

    // Global click delegation
    document.addEventListener('click', (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const hint = target.closest('[data-search]');
      if (hint) {
        setSearchQuery(hint.dataset.search || '');
        return;
      }

      const volumeChip = target.closest('#pm-volumes [data-volume]');
      if (volumeChip) return;

      const product = target.closest('[data-product]');
      if (product) {
        openProduct(product.dataset.product, product);
        return;
      }

      if (target.closest('[data-drawer-close]')) {
        closeDrawer();
        return;
      }
      if (target.closest('[data-modal-close]')) {
        closeModal();
        return;
      }
      if (target.closest('[data-reset-filters]')) {
        resetFilters();
        return;
      }
      if (target.closest('#to-top')) {
        scrollTopSmooth();
        return;
      }

      const lineBtn = target.closest('[data-goto-catalog]');
      if (lineBtn) {
        openCatalogLine(lineBtn.dataset.line || 'all');
        return;
      }

      const drawerLine = target.closest('[data-drawer-line]');
      if (drawerLine) {
        openCatalogLine(drawerLine.dataset.drawerLine || 'all');
        return;
      }

      const partnerType = target.closest('[data-partner-type]');
      if (partnerType) {
        goPartner(partnerType.dataset.partnerType || '');
        return;
      }

      const routeEl = target.closest('[data-route]');
      if (routeEl) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(routeEl.dataset.route);
      }
    });

    // Close search when clicking outside of it
    document.addEventListener('pointerdown', (e) => {
      if (!state.search) return;
      const target = e.target instanceof Node ? e.target : null;
      if (!target) return;
      if (searchPanel.contains(target) || searchBtn.contains(target)) return;
      closeSearch(false);
    });

    // Escape + focus trap
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.modal) {
          e.preventDefault();
          closeModal();
        } else if (state.drawer) {
          e.preventDefault();
          closeDrawer();
        } else if (state.search) {
          e.preventDefault();
          closeSearch();
        }
        return;
      }
      if (e.key === 'Tab') {
        if (state.modal) trapFocus(e, modalPanel);
        else if (state.drawer) trapFocus(e, drawerPanel);
      }
    });

    // Scroll, resize, history
    window.addEventListener('scroll', onScroll, { passive: true });
    let resizeTick = 0;
    window.addEventListener('resize', () => {
      if (resizeTick) cancelAnimationFrame(resizeTick);
      resizeTick = requestAnimationFrame(() => {
        resizeTick = 0;
        moveIndicator(true);
      });
    }, { passive: true });
    window.addEventListener('load', () => moveIndicator(true), { once: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveIndicator(true)).catch(() => {});

    const handleLocationChange = () => {
      const route = routeFromHash();
      if (route !== state.route) navigate(route, { history: false, scroll: true });
      else if (location.hash !== `#${route}`) history.replaceState({ route }, '', `#${route}`);
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    // First paint helpers
    onScroll();
    requestAnimationFrame(() => moveIndicator(true));
    window.setTimeout(() => moveIndicator(true), 350);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
