/* Lavita Beach Resort · data of the agent portal.
   Sources: "Lavita Presentation" (RU and EN, 22 slides) and lavitabeachresort.com, read on 28.12.2026.
   api: address of the Apps Script web app (backend/SETUP.md). While it is empty and demo is on, accounts, offers and the admin live in this browser (demo.js). */
window.LV = {
  api:'https://script.google.com/macros/s/AKfycbytGk8Z2RRkc4FRwgaDFI3wrhYwcnRS9s3MH1_Fwi08DlIKSdPhNBe6i8-4cDPBwyEWOQ/exec', demo:true, updated:'2026-12-28',
  company:{
    name:'Lavita Beach Resort', by:'Dashad Group', tag:'Lavita Beach Resort Hotel & Casino · Каплыджа, Северный Кипр',
    phones:[['+90 533 828 38 28', 'отдел продаж']], emails:['info@lavitabeachresort.com'], site:'https://lavitabeachresort.com', address:'Каплыджа, Северный Кипр', geo:[35.4370, 33.9485]
  },
  years:25, nights:7, pick:3, opening:'Декабрь 2029',
  /* price: average cash price of a 7-day period, first 3,000 contracts (presentation). from: launch price on the official site. rent5: net rent over 5 years, developer's forecast */
  cats:[
    {id:'jun', name:'Junior', rooms:'1+0', m2:40, guests:3, price:12022.22, from:10500, rent5:5774.28, grow5:5410.00, cover:'bed', pics:['bed', 'bed2', 'balcony', 'terrace', 'lagoon'], int:['bed', 'bed2', 'kitchen'],
      desc:'Компактный люкс для пары или семьи с ребёнком. Самый доступный вход в клуб.', feat:['Спальная зона и зона отдыха в одном пространстве', 'Подходит паре или семье с одним ребёнком', 'Самая низкая цена входа']},
    {id:'kex', name:'King Exclusive', rooms:'1+1', m2:57, guests:4, price:13613.86, from:12500, rent5:6824.15, grow5:6126.24, cover:'kitchen', pics:['kitchen', 'bed3', 'balcony', 'lagoon', 'walk'], int:['kitchen', 'bed3', 'living'],
      desc:'Отдельная спальня и гостиная с кухней. Больше всего места на одного гостя.', feat:['Отдельная спальня и гостиная с кухонной зоной', 'Комфортно семье с двумя детьми или двум парам', 'Больше всего площади на одного гостя среди трёх категорий']},
    {id:'kco', name:'King Connection', rooms:'2+1', m2:77, guests:6, price:19368.06, from:17000, rent5:8923.89, grow5:8715.63, cover:'living', pics:['living', 'kitchen', 'bed', 'terrace', 'sunset'], int:['living', 'kitchen', 'bed'],
      desc:'Две спальни и гостиная для большой семьи или компании друзей. Самая низкая цена на одного гостя.', feat:['Две спальни и общая гостиная', 'До 6 взрослых: семья с бабушкой и дедушкой или компания друзей', 'Самая низкая цена ночи на одного гостя']}
  ],
  mems:[
    {id:'s', name:'Silver', img:'silver', t:'фиксированная неделя', lead:'Одна и та же неделя каждый год', who:'Тем, кто планирует отпуск заранее: школьные каникулы, день рождения, годовщина.',
      list:['Право пользования (RTU) на 25 лет', 'Одна и та же неделя каждый год', 'Не нужно бронировать: неделя уже ваша', 'Обмен через Travel Exchange', 'Неиспользованную неделю можно сдать']},
    {id:'g', name:'Gold', img:'gold', t:'гибкая неделя', lead:'Новая неделя каждый год, на выбор', who:'Тем, у кого отпуск каждый год в разное время: предприниматели, пары, семьи с плавающим графиком.',
      list:['Право пользования (RTU) на 25 лет', 'Неделю выбираете каждый год заново', 'Запрос на бронь минимум за 3 месяца, при наличии свободных дат', 'Обмен через Travel Exchange', 'Неиспользованную неделю можно сдать']}
  ],
  ways:[
    {id:'stay', n:'Отдыхать', t:'Каждый год 7 ночей в Lavita со всей инфраструктурой курорта и привилегиями участника.', img:'lagoon'},
    {id:'trade', n:'Обменивать', t:'Обменять свою неделю через Travel Exchange на отдых в другом курорте. Примеры на сайте: Рим, Париж, Дубай, Барселона, Санторини, Пхукет. Зависит от наличия мест.', img:'world'},
    {id:'rent', n:'Сдавать', t:'Передать неделю управляющей компании. После вычета расходов чистый доход выплачивается участнику по условиям программы.', img:'keys'}
  ],
  amen:[
    ['Море и бассейны', 'lagoon', ['Собственный пляж', 'Открытые бассейны', 'Крытые бассейны', 'Аквапарк', 'Зоны для загара']],
    ['Спа и здоровье', 'terrace', ['Спа и массаж', 'Сауна', 'Турецкий хаммам', 'Зоны релаксации', 'Фитнес-центр']],
    ['Семья и дети', 'family', ['Детские развлечения', 'Игровые площадки', 'Детские водные игры', 'Семейные зоны отдыха', 'Прогулочные зоны']],
    ['Спорт', 'walk', ['Мини-гольф', 'Баскетбол', 'Плавание', 'Пляжные развлечения', 'Прогулочные маршруты']],
    ['Рестораны и кафе', 'sunset', ['Рестораны', 'Кафе', 'Бары', 'Обслуживание у бассейна и на пляже', 'Столики с видом на море']],
    ['Развлечения', 'casino2', ['Казино для взрослых гостей', 'Живая музыка', 'Специальные мероприятия', 'Вечерние заведения', 'Развлекательные программы']],
    ['Комфорт', 'reception', ['Стойка регистрации', 'Бронирование', 'Супермаркет', 'Уборка номеров', 'Помощь гостям']],
    ['Управление', 'bell', ['Техническое обслуживание', 'Уход за территорией', 'Охрана', 'Управление общими зонами', 'Работа круглый год']]
  ],
  facts:[['25 лет', 'право пользования по договору'], ['7 ночей', 'каждый год'], ['0 м', 'до собственного пляжа'], ['55 минут', 'от аэропорта Эрджан']],
  /* km, minutes, group; x and y in per cent of map.jpg. Approximate, as in the presentation */
  map:{lav:[55.3, 65.7], places:[
    ['Toykis Bay Hotel', 4, 7, 'hotel', 67.7, 83.3], ['Kaplıca Beach Resort', 4, 8, 'hotel', 72.7, 87.2], ['Zambak Holiday Village', 10, 12, 'hotel', 77.9, 89.2], ['Замок Кантара', 11, 16, 'see', 74.0, 25.0],
    ['Kaya Artemis', 14, 15, 'hotel', 19.2, 28.1], ['Limak Cyprus', 14, 16, 'hotel', 26.6, 29.2], ['Noah’s Ark', 15, 16, 'hotel', 11.8, 28.4], ['Concorde Luxury Resort', 15, 16, 'hotel', 34.0, 30.1], ['Caesar Blue', 15, 16, 'hotel', 48.8, 29.0],
    ['Thalassa Beach', 16, 19, 'hotel', 41.4, 29.2], ['Crystal Bay Marina', 18, 19, 'see', 83.1, 91.7], ['Merit Royal', 19, 21, 'hotel', 56.1, 29.2], ['Karpaz Gate Marina', 20, 20, 'see', 8.6, 45.6], ['Гольф-клуб Korineum', 22, 20, 'see', 91.7, 80.1]
  ]},
  far:[['Пляж курорта', '0 м'], ['Кирения', '≈ 40 минут'], ['Аэропорт Эрджан', '≈ 55 минут']],
  /* 7 days in a luxury hotel in July, £, for 2, 4 and 6 guests (presentation) */
  hotels:[
    {id:'avg', n:'Среднее по рынку', p:[3710, 7490, 11200]},
    {id:'con', n:'Concorde Luxury Resort', p:[3654, 7308, 10962]},
    {id:'ele', n:'Elexus Hotel & Resort', p:[4046, 8092, 12138]},
    {id:'cra', n:'Cratos Premium Hotel', p:[3510, 7020, 10530]}
  ],
  growth5:45,
  gallery:['lagoon', 'sunset', 'terrace', 'entrance', 'porte', 'balcony', 'walk', 'coast'],
  /* what the developer has not told yet: shown to agents only */
  open:['Есть ли ежегодный взнос за обслуживание и сколько он стоит', 'Есть ли рассрочка: первый взнос, срок, график', 'Точная цена каждой недели Silver: в презентации только средняя', 'Какие недели уже проданы или в резерве']
};
