/* Аренда авто в Актау — данные, 3 языка, фильтр, карточки, заявка. Без зависимостей. */

/* ---------- НАСТРОЙКИ (заменить на реальные) ---------- */
const CFG = {
  phone: '+77775211212',
  phoneText: '+7 777 521-12-12',
  whatsapp: '77775211212',           // тот же номер
  instagram: 'https://www.instagram.com/twe12lvecarrental',
  instagramText: '@twe12lvecarrental',
  currency: '₸'
};

/* ---------- АВТОПАРК (цены — заглушки, заменить) ----------
   Фото кладите в папку cars/: cars/<id>-1.jpg ... -4.jpg
   Нет файла — карточка покажет единый серый премиальный фон. */
const CARS = [
  { id:'camry70',    name:'Toyota Camry 70',   year:2021, cls:'business', color:'white',  seats:5, tr:'auto', fuel:'petrol', eng:'2.5', body:'sedan',
    price:[25000,23000,21000], deposit:150000, limit:300, over:100, avail:true, photos:1, feat:['leather','cruise','camera','heat','keyless'] },
  { id:'avalon',     name:'Toyota Avalon',     year:2019, cls:'premium',  color:'black',  seats:5, tr:'auto', fuel:'petrol', eng:'3.5', body:'sedan',
    price:[30000,28000,25000], deposit:200000, limit:300, over:120, avail:true, photos:1, feat:['leather','cruise','camera','heat','vent'] },
  { id:'uniV',       name:'Changan UNI-V',     year:2023, cls:'comfort',  color:'grey',   seats:5, tr:'auto', fuel:'petrol', eng:'1.5T', body:'sedan',
    price:[17000,16000,15000], deposit:80000,  limit:300, over:80,  avail:true, photos:1, feat:['camera','heat','keyless','media'] },
  { id:'elantraNew', name:'Hyundai Elantra',   year:2024, cls:'comfort',  color:'white',  seats:5, tr:'auto', fuel:'petrol', eng:'1.6', body:'sedan',
    price:[18000,17000,16000], deposit:80000,  limit:300, over:80,  avail:true, photos:1, feat:['camera','heat','keyless','media'] },
  { id:'elantra',    name:'Hyundai Elantra',   year:2021, cls:'comfort',  color:'grey',   seats:5, tr:'auto', fuel:'petrol', eng:'2.0', body:'sedan',
    price:[15000,14000,13000], deposit:70000,  limit:300, over:70,  avail:true, photos:1, feat:['camera','heat','media'] },
  { id:'i20',        name:'Hyundai i20',       year:2023, cls:'econom',   color:'white',  seats:5, tr:'auto', fuel:'petrol', eng:'1.4', body:'hatch',
    price:[12000,11000,10000], deposit:50000,  limit:300, over:60,  avail:true, photos:1, feat:['camera','media'] }
];

const PLACES = [ {id:'office',fee:0}, {id:'airport',fee:5000}, {id:'city',fee:3000}, {id:'station',fee:3000} ];

/* ---------- ЯЗЫКИ ---------- */
const T = {
ru:{
 'nav.fleet':'Автопарк','nav.terms':'Условия','nav.deposit':'Депозит','nav.delivery':'Доставка','nav.reviews':'Отзывы','nav.contacts':'Контакты',
 'hero.side':'Без скрытых платежей · договор · страховка','hero.kicker':'Актау · Мангистауская область',
 'hero.h1a':'Аренда авто','hero.h1b':'в Актау',
 'hero.lead':'Выберите машину и даты, проверьте полную стоимость и отправьте запрос на бронирование. Подтверждение доступности — после ответа менеджера.',
 'hero.note':'Цены указаны за сутки. Депозит, лимит пробега и условия — в карточке каждого автомобиля.',
 'f.city':'Город','f.from':'Получение','f.to':'Возврат','f.class':'Класс','f.pick':'Подобрать авто',
 'f.name':'Имя','f.phone':'Телефон','f.car':'Автомобиль или класс','f.place':'Место получения',
 'f.age':'Возраст','f.exp':'Стаж, лет','f.comment':'Комментарий о маршруте','f.check':'Проверить доступность',
 'f.fine':'Отправляя форму, вы соглашаетесь на обработку указанных данных. Паспортные и банковские данные через форму не передаются.',
 'f.any':'Любой класс','u.kmday':'км/сут.','city':'Актау',
 'fleet.eyebrow':'Автопарк','fleet.h':'Автомобили в наличии',
 'fleet.note':'Статус «Свободен» означает, что на сегодня автомобиль не занят. Доступность на ваши даты подтверждает менеджер. Если выбранную модель предоставить нельзя, мы предложим аналог того же класса — с вашего согласия и без изменения цены.',
 'cls.all':'Все','cls.econom':'Эконом','cls.comfort':'Комфорт','cls.business':'Бизнес','cls.premium':'Представительский',
 'body.sedan':'Седан','body.hatch':'Хэтчбек','tr.auto':'Автомат','tr.manual':'Механика','fuel.petrol':'Бензин',
 'color.white':'Белый','color.black':'Чёрный','color.grey':'Мокрый асфальт',
 'feat.leather':'Кожаный салон','feat.cruise':'Круиз-контроль','feat.camera':'Камера заднего вида','feat.heat':'Подогрев сидений',
 'feat.vent':'Вентиляция сидений','feat.keyless':'Бесключевой доступ','feat.media':'Apple CarPlay / Android Auto','feat.ac':'Кондиционер',
 'car.more':'Подробнее','car.book':'Забронировать','car.free':'Свободен','car.busy':'Занят','car.seats':'мест','car.ac':'Кондиционер',
 'm.photos':'Фотографии автомобиля','m.photoNote':'Фотографии — реальные снимки нашего автомобиля. Комплектация на фото соответствует описанию.',
 'm.prices':'Цена по срокам аренды','m.p1':'1–2 суток','m.p3':'3–6 суток','m.p7':'от 7 суток',
 'm.specs':'Характеристики','m.year':'Год выпуска','m.body':'Кузов','m.seats':'Мест','m.tr':'Коробка','m.fuel':'Топливо','m.eng':'Двигатель','m.color':'Цвет','m.cls':'Класс',
 'm.deposit':'Депозит','m.limit':'Лимит пробега','m.over':'Превышение','m.perday':'в сутки','m.perkm':'за км','m.feat':'Комплектация',
 'place.office':'Офис в Актау','place.airport':'Аэропорт (+5 000 ₸)','place.city':'По городу (+3 000 ₸)','place.station':'Ж/д вокзал (+3 000 ₸)',
 'terms.eyebrow':'Условия','terms.h':'Условия аренды и требования к водителю',
 'terms.sub':'Ключевые ограничения вы видите до передачи документов. Полная версия — в договоре.','terms.doc':'Скачать договор',
 't1b':'Возраст и стаж','t1s':'От 23 лет, водительский стаж от 3 лет. Для бизнес- и представительского класса — от 25 лет и стаж от 5 лет.',
 't2b':'Документы','t2s':'Удостоверение личности или паспорт, водительское удостоверение категории B. Документы проверяются при подписании договора, через сайт их передавать не нужно.',
 't3b':'Территория использования','t3s':'Актау и Мангистауская область. Выезд за пределы области — по согласованию и с отметкой в договоре.',
 't4b':'Топливная политика','t4s':'Автомобиль выдаётся с полным баком и возвращается с полным. Недостающее топливо оплачивается по чеку плюс стоимость заправки.',
 't5b':'Опоздание при возврате','t5s':'До 1 часа — бесплатно, далее почасовая оплата, свыше 3 часов — полные сутки аренды.',
 't6b':'Запрещено','t6s':'Передача руля третьим лицам, не указанным в договоре, выезд за пределы РК, буксировка, участие в соревнованиях, курение в салоне.',
 'dep.eyebrow':'Деньги','dep.h':'Депозит, страховка и ответственность',
 'd1h':'Депозит','d1t':'Вносится при получении и возвращается в течение 3 рабочих дней после возврата автомобиля и проверки на штрафы. Размер зависит от класса — указан в карточке.',
 'd2h':'Страхование','d2t':'Все автомобили застрахованы по ОГПО. КАСКО с франшизой оформляется по запросу. Повреждения в пределах франшизы покрывает арендатор.',
 'd3h':'Ответственность','d3t':'Состояние, топливо и комплектность фиксируются в акте приёма-передачи обеими сторонами, с фото. Штрафы ПДД за период аренды оплачивает арендатор.',
 'dep.note':'Мы не обещаем полного освобождения от ответственности: объём покрытия определяется условиями страхового полиса, его можно посмотреть до подписания договора.',
 'del.eyebrow':'Логистика','del.h':'Получение, возврат и доставка',
 's1b':'Заявка','s1s':'Отправьте даты и класс. Менеджер проверит свободные автомобили и рассчитает итоговую сумму.',
 's2b':'Подтверждение','s2s':'После подтверждения модели и условий бронируем автомобиль на ваши даты.',
 's3b':'Передача','s3s':'Офис в Актау — бесплатно. Аэропорт — 5 000 ₸, по городу — 3 000 ₸. Осмотр и акт — 15 минут.',
 's4b':'Возврат','s4s':'В то же место или по согласованию. Проверяем состояние и топливо, подписываем акт, возвращаем депозит.',
 'rev.eyebrow':'О нас','rev.h':'Отзывы и сведения о компании',
 'r1t':'Текст реального отзыва клиента — заменить. Укажите модель и срок аренды.','r1n':'Имя клиента','r1m':'Toyota Camry 70 · 4 суток',
 'r2t':'Текст реального отзыва клиента — заменить. Укажите модель и срок аренды.','r2n':'Имя клиента','r2m':'Hyundai Elantra · 7 суток',
 'r3t':'Текст реального отзыва клиента — заменить. Укажите модель и срок аренды.','r3n':'Имя клиента','r3m':'Hyundai i20 · 3 суток',
 'a1':'Компания','a2':'Телефон и WhatsApp','a3':'Адрес офиса','a4':'Время работы','a1v':'Twelve12 Rental Car','a2v':'+7 777 521-12-12','a3v':'г. Актау, 11 микрорайон, дом 51','a4v':'Ежедневно с 09:00 до 21:00',
 'book.eyebrow':'Бронирование','book.h':'Проверить доступность',
 'book.sub':'Для первичного запроса достаточно дат и категории автомобиля. Менеджер проверит автомобиль, рассчитает итоговую сумму и только затем подтвердит бронирование. Отправленная форма не является подтверждённой бронью.',
 'c.phone':'Телефон и WhatsApp','c.ig':'Instagram','c.addr':'Адрес','c.addrv':'г. Актау, 11 микрорайон, дом 51','c.hours':'Время работы','c.hoursv':'Ежедневно с 09:00 до 21:00',
 'ftr.about':'Аренда автомобилей в Актау. Собственный автопарк, прозрачный договор, фиксация состояния актом при передаче и возврате.',
 'ftr.menu':'Разделы','ftr.docs':'Документы','ftr.contract':'Договор аренды','ftr.act':'Акт приёма-передачи','ftr.privacy':'Политика конфиденциальности',
 'ftr.rights':'© 2026. Все права защищены. Цены на сайте не являются публичной офертой.',
 'calc.days':'Срок аренды','calc.rate':'Цена за сутки','calc.deliv':'Доставка','calc.dep':'Депозит (возвратный)','calc.total':'Ориентировочно','calc.d':'сут.',
 'e.req':'Заполните имя, телефон и даты аренды.','e.phone':'Проверьте номер телефона.','e.past':'Дата получения не может быть в прошлом.','e.order':'Дата возврата должна быть позже даты получения.',
 'e.sent':'Открываем WhatsApp с вашей заявкой. Если окно не открылось — позвоните нам.'
},
kk:{
 'nav.fleet':'Автопарк','nav.terms':'Шарттар','nav.deposit':'Кепілақы','nav.delivery':'Жеткізу','nav.reviews':'Пікірлер','nav.contacts':'Байланыс',
 'hero.side':'Жасырын төлемдерсіз · шарт · сақтандыру','hero.kicker':'Ақтау · Маңғыстау облысы',
 'hero.h1a':'Көлік жалдау','hero.h1b':'Ақтауда',
 'hero.lead':'Көлік пен күндерді таңдаңыз, толық құнын тексеріп, брондауға сұраным жіберіңіз. Қолжетімділік менеджердің жауабынан кейін расталады.',
 'hero.note':'Бағалар бір тәулікке көрсетілген. Кепілақы, жүріс шегі және шарттар әр көліктің картасында.',
 'f.city':'Қала','f.from':'Алу','f.to':'Қайтару','f.class':'Сыныбы','f.pick':'Көлік таңдау',
 'f.name':'Аты-жөні','f.phone':'Телефон','f.car':'Көлік немесе сыныбы','f.place':'Алу орны',
 'f.age':'Жасы','f.exp':'Өтілі, жыл','f.comment':'Бағыт туралы түсініктеме','f.check':'Қолжетімділікті тексеру',
 'f.fine':'Форманы жіберу арқылы көрсетілген деректерді өңдеуге келісесіз. Төлқұжат және банк деректері форма арқылы жіберілмейді.',
 'f.any':'Кез келген сынып','u.kmday':'км/тәул.','city':'Ақтау',
 'fleet.eyebrow':'Автопарк','fleet.h':'Қолжетімді көліктер',
 'fleet.note':'«Бос» белгісі бүгінгі күнге көліктің бос екенін білдіреді. Сіздің күндеріңізге қолжетімділікті менеджер растайды. Таңдалған үлгіні бере алмасақ, сол сыныптағы баламаны ұсынамыз — сіздің келісіміңізбен және бағаны өзгертпей.',
 'cls.all':'Барлығы','cls.econom':'Эконом','cls.comfort':'Комфорт','cls.business':'Бизнес','cls.premium':'Өкілдік',
 'body.sedan':'Седан','body.hatch':'Хэтчбек','tr.auto':'Автомат','tr.manual':'Механика','fuel.petrol':'Бензин',
 'color.white':'Ақ','color.black':'Қара','color.grey':'Дымқыл асфальт',
 'feat.leather':'Былғары салон','feat.cruise':'Круиз-бақылау','feat.camera':'Артқы камера','feat.heat':'Орындық жылытқышы',
 'feat.vent':'Орындық желдеткіші','feat.keyless':'Кілтсіз кіру','feat.media':'Apple CarPlay / Android Auto','feat.ac':'Кондиционер',
 'car.more':'Толығырақ','car.book':'Брондау','car.free':'Бос','car.busy':'Бос емес','car.seats':'орын','car.ac':'Кондиционер',
 'm.photos':'Көлік фотосуреттері','m.photoNote':'Фотосуреттер — біздің көліктің нақты суреттері. Фотодағы жинақталым сипаттамаға сәйкес келеді.',
 'm.prices':'Жалдау мерзімі бойынша баға','m.p1':'1–2 тәулік','m.p3':'3–6 тәулік','m.p7':'7 тәуліктен',
 'm.specs':'Сипаттамалары','m.year':'Шыққан жылы','m.body':'Шанағы','m.seats':'Орын саны','m.tr':'Беріліс қорабы','m.fuel':'Отын','m.eng':'Қозғалтқыш','m.color':'Түсі','m.cls':'Сыныбы',
 'm.deposit':'Кепілақы','m.limit':'Жүріс шегі','m.over':'Асып кету','m.perday':'тәулігіне','m.perkm':'км үшін','m.feat':'Жинақталым',
 'place.office':'Ақтаудағы кеңсе','place.airport':'Әуежай (+5 000 ₸)','place.city':'Қала бойынша (+3 000 ₸)','place.station':'Теміржол вокзалы (+3 000 ₸)',
 'terms.eyebrow':'Шарттар','terms.h':'Жалдау шарттары және жүргізушіге қойылатын талаптар',
 'terms.sub':'Негізгі шектеулерді құжаттарды тапсырғанға дейін көресіз. Толық нұсқасы — шартта.','terms.doc':'Шартты жүктеу',
 't1b':'Жасы және өтілі','t1s':'23 жастан бастап, жүргізу өтілі 3 жылдан. Бизнес және өкілдік сынып үшін — 25 жастан және өтілі 5 жылдан.',
 't2b':'Құжаттар','t2s':'Жеке куәлік немесе төлқұжат, B санатындағы жүргізуші куәлігі. Құжаттар шартқа қол қою кезінде тексеріледі, сайт арқылы жіберудің қажеті жоқ.',
 't3b':'Пайдалану аумағы','t3s':'Ақтау және Маңғыстау облысы. Облыстан тыс шығу — келісім бойынша және шартта белгіленеді.',
 't4b':'Отын саясаты','t4s':'Көлік толық бакпен беріледі және толық бакпен қайтарылады. Жетіспейтін отын чек бойынша және құю құнымен төленеді.',
 't5b':'Қайтаруға кешігу','t5s':'1 сағатқа дейін — тегін, одан әрі сағаттық төлем, 3 сағаттан асса — толық тәулік ақысы.',
 't6b':'Тыйым салынады','t6s':'Шартта көрсетілмеген үшінші тұлғаларға рөл беру, ҚР-дан тыс шығу, сүйрету, жарыстарға қатысу, салонда темекі шегу.',
 'dep.eyebrow':'Қаржы','dep.h':'Кепілақы, сақтандыру және жауапкершілік',
 'd1h':'Кепілақы','d1t':'Көлікті алу кезінде енгізіледі және оны қайтарып, айыппұлдар тексерілгеннен кейін 3 жұмыс күні ішінде қайтарылады. Мөлшері сыныпқа байланысты — картада көрсетілген.',
 'd2h':'Сақтандыру','d2t':'Барлық көліктер ОГПО бойынша сақтандырылған. Франшизасы бар КАСКО сұраныс бойынша рәсімделеді. Франшиза шегіндегі зақымды жалдаушы өтейді.',
 'd3h':'Жауапкершілік','d3t':'Көліктің жағдайы, отыны және жинақтылығы қабылдау-тапсыру актісінде екі тарап және фото арқылы тіркеледі. Жалдау кезеңіндегі айыппұлдарды жалдаушы төлейді.',
 'dep.note':'Біз жауапкершіліктен толық босатуға уәде бермейміз: өтеу көлемі сақтандыру полисінің шарттарымен анықталады, оны шартқа қол қоймас бұрын қарауға болады.',
 'del.eyebrow':'Логистика','del.h':'Алу, қайтару және жеткізу',
 's1b':'Сұраным','s1s':'Күндер мен сыныпты жіберіңіз. Менеджер бос көліктерді тексеріп, түпкілікті соманы есептейді.',
 's2b':'Растау','s2s':'Үлгі мен шарттар расталғаннан кейін көлікті сіздің күндеріңізге брондаймыз.',
 's3b':'Тапсыру','s3s':'Ақтаудағы кеңсе — тегін. Әуежай — 5 000 ₸, қала бойынша — 3 000 ₸. Қарау және акт — 15 минут.',
 's4b':'Қайтару','s4s':'Сол орынға немесе келісім бойынша. Жағдайы мен отынын тексереміз, актіге қол қоямыз, кепілақыны қайтарамыз.',
 'rev.eyebrow':'Біз туралы','rev.h':'Пікірлер және компания туралы мәліметтер',
 'r1t':'Клиенттің нақты пікірінің мәтіні — ауыстырыңыз. Үлгі мен жалдау мерзімін көрсетіңіз.','r1n':'Клиент аты','r1m':'Toyota Camry 70 · 4 тәулік',
 'r2t':'Клиенттің нақты пікірінің мәтіні — ауыстырыңыз. Үлгі мен жалдау мерзімін көрсетіңіз.','r2n':'Клиент аты','r2m':'Hyundai Elantra · 7 тәулік',
 'r3t':'Клиенттің нақты пікірінің мәтіні — ауыстырыңыз. Үлгі мен жалдау мерзімін көрсетіңіз.','r3n':'Клиент аты','r3m':'Hyundai i20 · 3 тәулік',
 'a1':'Компания','a2':'Телефон және WhatsApp','a3':'Кеңсе мекенжайы','a4':'Жұмыс уақыты','a1v':'Twelve12 Rental Car','a2v':'+7 777 521-12-12','a3v':'Ақтау қ., 11 шағын аудан, 51 үй','a4v':'Күн сайын 09:00-ден 21:00-ге дейін',
 'book.eyebrow':'Брондау','book.h':'Қолжетімділікті тексеру',
 'book.sub':'Алғашқы сұраным үшін күндер мен көлік санаты жеткілікті. Менеджер көлікті тексеріп, түпкілікті соманы есептейді және содан кейін ғана брондауды растайды. Жіберілген форма расталған бронь емес.',
 'c.phone':'Телефон және WhatsApp','c.ig':'Instagram','c.addr':'Мекенжай','c.addrv':'Ақтау қ., 11 шағын аудан, 51 үй','c.hours':'Жұмыс уақыты','c.hoursv':'Күн сайын 09:00-ден 21:00-ге дейін',
 'ftr.about':'Ақтауда көлік жалдау. Меншікті автопарк, ашық шарт, тапсыру мен қайтару кезінде актімен тіркеу.',
 'ftr.menu':'Бөлімдер','ftr.docs':'Құжаттар','ftr.contract':'Жалдау шарты','ftr.act':'Қабылдау-тапсыру актісі','ftr.privacy':'Құпиялылық саясаты',
 'ftr.rights':'© 2026. Барлық құқықтар қорғалған. Сайттағы бағалар жария оферта болып табылмайды.',
 'calc.days':'Жалдау мерзімі','calc.rate':'Тәулік бағасы','calc.deliv':'Жеткізу','calc.dep':'Кепілақы (қайтарымды)','calc.total':'Шамамен','calc.d':'тәул.',
 'e.req':'Аты-жөнін, телефонды және жалдау күндерін толтырыңыз.','e.phone':'Телефон нөмірін тексеріңіз.','e.past':'Алу күні өткен шақта болмауы керек.','e.order':'Қайтару күні алу күнінен кеш болуы тиіс.',
 'e.sent':'Сұранымыңызбен WhatsApp ашылуда. Терезе ашылмаса — бізге қоңырау шалыңыз.'
},
en:{
 'nav.fleet':'Fleet','nav.terms':'Terms','nav.deposit':'Deposit','nav.delivery':'Delivery','nav.reviews':'Reviews','nav.contacts':'Contacts',
 'hero.side':'No hidden fees · contract · insurance','hero.kicker':'Aktau · Mangystau region',
 'hero.h1a':'Car rental','hero.h1b':'in Aktau',
 'hero.lead':'Pick a car and your dates, check the full price and send a booking request. Availability is confirmed after a manager replies.',
 'hero.note':'Prices are per day. Deposit, mileage limit and conditions are shown on every car card.',
 'f.city':'City','f.from':'Pick-up','f.to':'Return','f.class':'Class','f.pick':'Find a car',
 'f.name':'Name','f.phone':'Phone','f.car':'Car or class','f.place':'Pick-up point',
 'f.age':'Age','f.exp':'Experience, years','f.comment':'Notes about your route','f.check':'Check availability',
 'f.fine':'By submitting you agree to the processing of the data above. Passport and bank details are never collected through this form.',
 'f.any':'Any class','u.kmday':'km/day','city':'Aktau',
 'fleet.eyebrow':'Fleet','fleet.h':'Cars available',
 'fleet.note':'“Available” means the car is not booked today. Availability for your dates is confirmed by a manager. If the exact model cannot be provided, we offer an equivalent of the same class — with your consent and at the same price.',
 'cls.all':'All','cls.econom':'Economy','cls.comfort':'Comfort','cls.business':'Business','cls.premium':'Executive',
 'body.sedan':'Sedan','body.hatch':'Hatchback','tr.auto':'Automatic','tr.manual':'Manual','fuel.petrol':'Petrol',
 'color.white':'White','color.black':'Black','color.grey':'Wet asphalt',
 'feat.leather':'Leather interior','feat.cruise':'Cruise control','feat.camera':'Rear camera','feat.heat':'Heated seats',
 'feat.vent':'Ventilated seats','feat.keyless':'Keyless entry','feat.media':'Apple CarPlay / Android Auto','feat.ac':'Air conditioning',
 'car.more':'Details','car.book':'Book','car.free':'Available','car.busy':'Booked','car.seats':'seats','car.ac':'Air conditioning',
 'm.photos':'Car photos','m.photoNote':'Photos are real shots of this car. The trim shown matches the description.',
 'm.prices':'Price by rental period','m.p1':'1–2 days','m.p3':'3–6 days','m.p7':'7+ days',
 'm.specs':'Specification','m.year':'Year','m.body':'Body','m.seats':'Seats','m.tr':'Transmission','m.fuel':'Fuel','m.eng':'Engine','m.color':'Colour','m.cls':'Class',
 'm.deposit':'Deposit','m.limit':'Mileage limit','m.over':'Excess mileage','m.perday':'per day','m.perkm':'per km','m.feat':'Equipment',
 'place.office':'Office in Aktau','place.airport':'Airport (+5,000 ₸)','place.city':'Anywhere in town (+3,000 ₸)','place.station':'Railway station (+3,000 ₸)',
 'terms.eyebrow':'Terms','terms.h':'Rental terms and driver requirements',
 'terms.sub':'You see the key limitations before handing over any documents. The full version is in the contract.','terms.doc':'Download contract',
 't1b':'Age and experience','t1s':'From 23 years old with at least 3 years of driving experience. Business and executive class: from 25 years and 5 years of experience.',
 't2b':'Documents','t2s':'ID or passport and a category B driving licence. Documents are checked when signing the contract — never send them through the website.',
 't3b':'Area of use','t3s':'Aktau and the Mangystau region. Travel outside the region is possible by agreement and is noted in the contract.',
 't4b':'Fuel policy','t4s':'The car is handed over with a full tank and returned full. Missing fuel is charged at the receipt price plus a refuelling fee.',
 't5b':'Late return','t5s':'Up to 1 hour free, then an hourly charge; over 3 hours is charged as a full rental day.',
 't6b':'Not allowed','t6s':'Handing the wheel to anyone not named in the contract, leaving Kazakhstan, towing, racing, smoking inside the car.',
 'dep.eyebrow':'Money','dep.h':'Deposit, insurance and liability',
 'd1h':'Deposit','d1t':'Paid at pick-up and refunded within 3 business days after the car is returned and checked for traffic fines. The amount depends on the class and is shown on each card.',
 'd2h':'Insurance','d2t':'All cars carry mandatory third-party insurance (OGPO). Comprehensive cover with an excess is available on request. Damage within the excess is paid by the renter.',
 'd3h':'Liability','d3t':'Condition, fuel and completeness are recorded in a handover report signed by both sides, with photos. Traffic fines during the rental are paid by the renter.',
 'dep.note':'We do not promise full release from liability: the scope of cover is set by the insurance policy, which you can read before signing the contract.',
 'del.eyebrow':'Logistics','del.h':'Pick-up, return and delivery',
 's1b':'Request','s1s':'Send your dates and class. A manager checks free cars and calculates the final amount.',
 's2b':'Confirmation','s2s':'Once the model and terms are confirmed, we hold the car for your dates.',
 's3b':'Handover','s3s':'Office in Aktau — free. Airport — 5,000 ₸, anywhere in town — 3,000 ₸. Inspection and report take 15 minutes.',
 's4b':'Return','s4s':'Same place or as agreed. We check condition and fuel, sign the report and refund the deposit.',
 'rev.eyebrow':'About us','rev.h':'Reviews and company details',
 'r1t':'Text of a real customer review — replace this. Mention the model and the rental period.','r1n':'Customer name','r1m':'Toyota Camry 70 · 4 days',
 'r2t':'Text of a real customer review — replace this. Mention the model and the rental period.','r2n':'Customer name','r2m':'Hyundai Elantra · 7 days',
 'r3t':'Text of a real customer review — replace this. Mention the model and the rental period.','r3n':'Customer name','r3m':'Hyundai i20 · 3 days',
 'a1':'Company','a2':'Phone and WhatsApp','a3':'Office address','a4':'Opening hours','a1v':'Twelve12 Rental Car','a2v':'+7 777 521-12-12','a3v':'Aktau, 11th microdistrict, bld. 51','a4v':'Daily 09:00 — 21:00',
 'book.eyebrow':'Booking','book.h':'Check availability',
 'book.sub':'For a first request your dates and a car category are enough. A manager checks the car, calculates the final amount and only then confirms the booking. A submitted form is not a confirmed reservation.',
 'c.phone':'Phone and WhatsApp','c.ig':'Instagram','c.addr':'Address','c.addrv':'Aktau, 11th microdistrict, bld. 51','c.hours':'Opening hours','c.hoursv':'Daily 09:00 — 21:00',
 'ftr.about':'Car rental in Aktau. Our own fleet, a transparent contract, condition recorded in a report at handover and return.',
 'ftr.menu':'Sections','ftr.docs':'Documents','ftr.contract':'Rental contract','ftr.act':'Handover report','ftr.privacy':'Privacy policy',
 'ftr.rights':'© 2026. All rights reserved. Prices on this site are not a public offer.',
 'calc.days':'Rental period','calc.rate':'Price per day','calc.deliv':'Delivery','calc.dep':'Deposit (refundable)','calc.total':'Estimated','calc.d':'days',
 'e.req':'Please fill in your name, phone and rental dates.','e.phone':'Please check the phone number.','e.past':'The pick-up date cannot be in the past.','e.order':'The return date must be after the pick-up date.',
 'e.sent':'Opening WhatsApp with your request. If nothing opened, please call us.'
}};

/* ---------- ЦЕНЫ ---------- */
const days = (a,b) => Math.max(1, Math.ceil((b-a)/86400000));
const tierOf = d => d<=2 ? 0 : d<=6 ? 1 : 2;
const rate = (car,d) => car.price[tierOf(d)];
const money = n => n.toLocaleString('ru-RU').replace(/ /g,' ').replace(/,/g,' ') + ' ' + CFG.currency;

/* ---------- i18n ---------- */
let lang = localStorage.getItem('lang') || (/^(kk|en)/.test(navigator.language) ? navigator.language.slice(0,2) : 'ru');
const t = k => (T[lang] && T[lang][k]) ?? T.ru[k] ?? k;

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function apply(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  document.querySelectorAll('#lang button').forEach(b => b.classList.toggle('on', b.dataset.lang===lang));
  buildAll();
}

/* ---------- РЕНДЕР ---------- */
/* фото; если файла нет — остаётся единый серый премиальный фон с названием */
const photo = (car,n) =>
  (car.photos >= n
    ? `<img src="cars/${car.id}-${n}.jpg" alt="${esc(car.name)}" loading="lazy" onerror="this.remove()">`
    : '') + `<span class="ph">${esc(car.name)}</span>`;

function carCard(car){
  const specs = [car.year, t('body.'+car.body), car.seats+' '+t('car.seats'), t('tr.'+car.tr),
                 t('fuel.'+car.fuel)+' '+car.eng, t('car.ac'), t('color.'+car.color)];
  const c = document.createElement('article');
  c.className = 'car';
  c.innerHTML = `
    <div class="car-img">${photo(car,1)}
      <span class="badge ${car.avail?'ok':'no'}">${car.avail?t('car.free'):t('car.busy')}</span></div>
    <div class="car-b">
      <h3>${esc(car.name)} ${car.year}</h3>
      <div class="specs">${specs.map(s=>`<span>${s}</span>`).join('')}</div>
      <div class="price"><b>${money(car.price[0])}</b><small>/ ${t('m.perday')}</small></div>
      <div class="dep">${t('m.deposit')}: ${money(car.deposit)} · ${t('m.limit')}: ${car.limit} ${t('u.kmday')}</div>
      <div class="car-act">
        <button class="btn ghost" data-more="${car.id}">${t('car.more')}</button>
        <button class="btn" data-book="${car.id}">${t('car.book')}</button>
      </div>
    </div>`;
  return c;
}

let filter = 'all';
const CLASSES = ['all','econom','comfort','business','premium'];

function buildCars(){
  const box = $('#cars'); box.innerHTML = '';
  CARS.filter(c => filter==='all' || c.cls===filter).forEach(c => box.appendChild(carCard(c)));
}
function buildChips(){
  const box = $('#chips'); box.innerHTML = '';
  CLASSES.forEach(k => {
    const b = document.createElement('button');
    b.className = 'chip' + (k===filter ? ' on' : '');
    b.textContent = t('cls.'+k);
    b.onclick = () => { filter = k; buildChips(); buildCars(); };
    box.appendChild(b);
  });
}
function buildStatic(){
  $('#terms-list').innerHTML = [1,2,3,4,5,6].map(i =>
    `<li><i>0${i}</i><div><b>${t('t'+i+'b')}</b><span>${t('t'+i+'s')}</span></div></li>`).join('');
  $('#dep-grid').innerHTML = [1,2,3].map(i =>
    `<div class="box"><h3>${t('d'+i+'h')}</h3><p>${t('d'+i+'t')}</p></div>`).join('');
  $('#steps').innerHTML = [1,2,3,4].map(i =>
    `<li><b>${t('s'+i+'b')}</b><span>${t('s'+i+'s')}</span></li>`).join('');
  $('#rev-grid').innerHTML = [1,2,3].map(i =>
    `<div class="rev"><div class="stars">★★★★★</div><p>“${t('r'+i+'t')}”</p>
     <div class="who"><b>${t('r'+i+'n')}</b>${t('r'+i+'m')}</div></div>`).join('');
  $('#about').innerHTML = [1,2,3,4].map(i =>
    `<div><b>${t('a'+i)}</b><span>${t('a'+i+'v')}</span></div>`).join('');
}
function buildSelects(){
  const keepCar = $('#b-car').value, keepPlace = $('#b-place').value;
  $('#s-city').value = t('city');
  $('#s-class').innerHTML = CLASSES.map(k =>
    `<option value="${k}">${k==='all' ? t('f.any') : t('cls.'+k)}</option>`).join('');
  $('#s-class').value = filter;
  $('#b-car').innerHTML = `<option value="">${t('f.any')}</option>` +
    CARS.map(c => `<option value="${c.id}">${esc(c.name)} ${c.year}</option>`).join('');
  $('#b-place').innerHTML = PLACES.map(p => `<option value="${p.id}">${t('place.'+p.id)}</option>`).join('');
  $('#b-car').value = keepCar; $('#b-place').value = keepPlace || 'office';
}
function buildAll(){ buildChips(); buildCars(); buildStatic(); buildSelects(); recalc(); }

/* ---------- МОДАЛКА «Подробнее» ---------- */
function openCar(id){
  const car = CARS.find(c => c.id === id); if(!car) return;
  const rows = [
    [t('m.year'), car.year], [t('m.cls'), t('cls.'+car.cls)], [t('m.body'), t('body.'+car.body)],
    [t('m.seats'), car.seats], [t('m.tr'), t('tr.'+car.tr)], [t('m.fuel'), t('fuel.'+car.fuel)+', '+car.eng],
    [t('m.color'), t('color.'+car.color)], [t('m.deposit'), money(car.deposit)],
    [t('m.limit'), car.limit+' '+t('u.kmday')], [t('m.over'), money(car.over)+' / '+t('m.perkm')]
  ];
  $('#modal-in').innerHTML = `
    <div class="m-hero">${photo(car,1)}</div>
    <div class="m-body">
      <h2>${esc(car.name)} ${car.year}</h2>
      <p class="muted">${t('cls.'+car.cls)} · ${t('color.'+car.color)} ·
        <span style="color:${car.avail?'#56d07f':'#ff7a7a'}">${car.avail?t('car.free'):t('car.busy')}</span></p>

      <h3 style="margin-top:26px">${t('m.prices')}</h3>
      <div class="grid3" style="margin-top:12px">
        <div class="box"><div class="big">${money(car.price[0])}</div><p>${t('m.p1')}</p></div>
        <div class="box"><div class="big">${money(car.price[1])}</div><p>${t('m.p3')}</p></div>
        <div class="box"><div class="big">${money(car.price[2])}</div><p>${t('m.p7')}</p></div>
      </div>

      <h3 style="margin-top:26px">${t('m.specs')}</h3>
      <table class="m-tbl">${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>

      <h3>${t('m.feat')}</h3>
      <div class="specs" style="margin-top:10px">${[...car.feat,'ac'].map(f => `<span>${t('feat.'+f)}</span>`).join('')}</div>

      ${car.photos > 1 ? `<h3 style="margin-top:26px">${t('m.photos')}</h3>
      <div class="m-gal">${Array.from({length:car.photos},(_,i) => `<div>${photo(car,i+1)}</div>`).join('')}</div>
      <p class="note" style="margin-top:0">${t('m.photoNote')}</p>` : ''}

      <button class="btn wide" data-book="${car.id}" style="margin-top:18px">${t('car.book')}</button>
    </div>`;
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal(){ $('#modal').hidden = true; document.body.style.overflow = ''; }

/* ---------- РАСЧЁТ ---------- */
function recalc(){
  const box = $('#calc');
  const car = CARS.find(c => c.id === $('#b-car').value);
  const a = new Date($('#b-from').value), b = new Date($('#b-to').value);
  if(!car || isNaN(a) || isNaN(b) || b <= a){ box.hidden = true; return; }
  const d = days(a,b), r = rate(car,d);
  const fee = (PLACES.find(p => p.id === $('#b-place').value) || PLACES[0]).fee;
  box.hidden = false;
  box.innerHTML = `
    <div><span>${t('calc.days')}</span><b>${d} ${t('calc.d')}</b></div>
    <div><span>${t('calc.rate')}</span><b>${money(r)}</b></div>
    ${fee ? `<div><span>${t('calc.deliv')}</span><b>${money(fee)}</b></div>` : ''}
    <div><span>${t('calc.dep')}</span><b>${money(car.deposit)}</b></div>
    <div class="tot"><span>${t('calc.total')}</span><b>${money(d*r + fee)}</b></div>`;
}

/* ---------- ЗАЯВКА (уходит в WhatsApp менеджера) ---------- */
function submitBooking(e){
  e.preventDefault();
  const err = $('#b-err');
  const show = (m, ok) => { err.textContent = m; err.hidden = false; err.style.color = ok ? '#56d07f' : ''; };
  err.hidden = true;
  const v = id => $('#'+id).value.trim();
  const name = v('b-name'), phone = v('b-phone'), from = v('b-from'), to = v('b-to');
  if(!name || !phone || !from || !to) return show(t('e.req'));
  if(phone.replace(/\D/g,'').length < 10) return show(t('e.phone'));
  const a = new Date(from), b = new Date(to);
  if(a < new Date(Date.now() - 3600000)) return show(t('e.past'));
  if(b <= a) return show(t('e.order'));

  const car = CARS.find(c => c.id === $('#b-car').value);
  const d = days(a,b);
  const fee = (PLACES.find(p => p.id === $('#b-place').value) || PLACES[0]).fee;
  const fmt = x => x.toLocaleString(lang==='en' ? 'en-GB' : 'ru-RU',
    {day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const msg = [
    `${t('book.h')} — ${t('hero.h1a')} ${t('hero.h1b')}`,
    `${t('f.name')}: ${name}`,
    `${t('f.phone')}: ${phone}`,
    `${t('f.from')}: ${fmt(a)}`,
    `${t('f.to')}: ${fmt(b)}`,
    `${t('calc.days')}: ${d} ${t('calc.d')}`,
    `${t('f.car')}: ${car ? car.name+' '+car.year : t('f.any')}`,
    `${t('f.place')}: ${t('place.'+($('#b-place').value || 'office'))}`,
    v('b-age') ? `${t('f.age')}: ${v('b-age')}` : '',
    v('b-exp') ? `${t('f.exp')}: ${v('b-exp')}` : '',
    v('b-comment') ? `${t('f.comment')}: ${v('b-comment')}` : '',
    car ? `${t('calc.total')}: ${money(d*rate(car,d) + fee)}` : ''
  ].filter(Boolean).join('\n');

  window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  show(t('e.sent'), true);
}

/* ---------- СОБЫТИЯ ---------- */
document.addEventListener('click', e => {
  const more = e.target.closest('[data-more]');
  if(more) return openCar(more.dataset.more);
  const book = e.target.closest('[data-book]');
  if(book){
    closeModal();
    $('#b-car').value = book.dataset.book;
    recalc();
    $('#book').scrollIntoView({behavior:'smooth'});
    return;
  }
  if(e.target.closest('[data-close]')) return closeModal();
  const lb = e.target.closest('#lang button');
  if(lb){ lang = lb.dataset.lang; localStorage.setItem('lang', lang); apply(); }
});
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

$('#burger').onclick = () => $('.nav').classList.toggle('open');
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => $('.nav').classList.remove('open')));
$('#toTop').onclick = () => scrollTo({top:0, behavior:'smooth'});
addEventListener('scroll', () => $('#toTop').classList.toggle('show', scrollY > 500));
['b-car','b-from','b-to','b-place'].forEach(id => $('#'+id).addEventListener('change', recalc));
$('#bform').addEventListener('submit', submitBooking);
$('#search').addEventListener('submit', e => {
  e.preventDefault();
  filter = $('#s-class').value;
  $('#b-from').value = $('#s-from').value;
  $('#b-to').value = $('#s-to').value;
  buildChips(); buildCars(); recalc();
  $('#fleet').scrollIntoView({behavior:'smooth'});
});

/* контакты из CFG */
document.querySelectorAll('a[href^="tel:"]').forEach(a => {
  a.href = 'tel:' + CFG.phone;
  a.textContent = CFG.phoneText;
});
['#wa-top','#wa-fab'].forEach(s => $(s).href = 'https://wa.me/' + CFG.whatsapp);
$('#ig-top').href = CFG.instagram;                 // иконка в шапке, текст не трогаем
document.querySelectorAll('[data-ig]').forEach(a => {
  a.href = CFG.instagram;
  a.textContent = CFG.instagramText;
});

/* даты по умолчанию: завтра 10:00 → +3 суток */
(function initDates(){
  const pad = n => String(n).padStart(2,'0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const a = new Date(); a.setDate(a.getDate()+1); a.setHours(10,0,0,0);
  const b = new Date(a); b.setDate(b.getDate()+3);
  const now = iso(new Date());
  ['#s-from','#b-from'].forEach(s => { $(s).value = iso(a); $(s).min = now; });
  ['#s-to','#b-to'].forEach(s => { $(s).value = iso(b); $(s).min = now; });
})();

apply();

/* ---------- самопроверка: index.html?selftest ---------- */
if(location.search.includes('selftest')){
  const D = 86400000, c = CARS[0];
  console.assert(days(new Date(0), new Date(D)) === 1, 'ровно сутки = 1');
  console.assert(days(new Date(0), new Date(D*3.2)) === 4, 'неполные сутки вверх');
  console.assert(days(new Date(0), new Date(1000)) === 1, 'минимум 1 сутки');
  console.assert(rate(c,2) === c.price[0] && rate(c,3) === c.price[1] && rate(c,7) === c.price[2], 'границы тарифов 2/3/7');
  console.assert(money(150000).startsWith('150'), 'формат денег');
  console.assert(Object.keys(T.ru).every(k => k in T.kk && k in T.en), 'все ключи есть в kk и en');
  console.log('selftest: ok');
}
