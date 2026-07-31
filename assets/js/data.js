/* ЕДА ПО-НЕМЕЦКИ — словарь
   art: der | die | das | null (для глаголов и фраз)
   pl:  множественное число
   ex:  [пример, перевод]
*/

const VOCAB = [
  /* ================= ОСНОВА ================= */
  { cat: "base", art: "das", w: "Brot",        pl: "die Brote",      ru: "хлеб",              ex: ["Ich esse Brot zum Frühstück.", "Я ем хлеб на завтрак."] },
  { cat: "base", art: "das", w: "Brötchen",    pl: "die Brötchen",   ru: "булочка",           ex: ["Zwei Brötchen, bitte.", "Две булочки, пожалуйста."] },
  { cat: "base", art: "die", w: "Butter",      pl: "—",              ru: "сливочное масло",   ex: ["Die Butter ist noch hart.", "Масло ещё твёрдое."] },
  { cat: "base", art: "der", w: "Käse",        pl: "die Käse",       ru: "сыр",               ex: ["Der Käse riecht stark.", "Сыр сильно пахнет."] },
  { cat: "base", art: "das", w: "Ei",          pl: "die Eier",       ru: "яйцо",              ex: ["Ich nehme zwei Eier.", "Я возьму два яйца."] },
  { cat: "base", art: "die", w: "Milch",       pl: "—",              ru: "молоко",            ex: ["Mit Milch, bitte.", "С молоком, пожалуйста."] },
  { cat: "base", art: "der", w: "Zucker",      pl: "—",              ru: "сахар",             ex: ["Ohne Zucker, danke.", "Без сахара, спасибо."] },
  { cat: "base", art: "das", w: "Salz",        pl: "—",              ru: "соль",              ex: ["Gib mir bitte das Salz.", "Передай мне соль."] },
  { cat: "base", art: "der", w: "Pfeffer",     pl: "—",              ru: "перец (молотый)",   ex: ["Etwas Pfeffer dazu?", "Немного перца?"] },
  { cat: "base", art: "das", w: "Öl",          pl: "die Öle",        ru: "растительное масло",ex: ["Das Öl ist heiß.", "Масло горячее."] },
  { cat: "base", art: "das", w: "Mehl",        pl: "—",              ru: "мука",              ex: ["Wir brauchen Mehl.", "Нам нужна мука."] },
  { cat: "base", art: "der", w: "Reis",        pl: "—",              ru: "рис",               ex: ["Reis oder Kartoffeln?", "Рис или картошка?"] },
  { cat: "base", art: "die", w: "Nudeln",      pl: "Pl.",            ru: "макароны",          ex: ["Die Nudeln sind fertig.", "Макароны готовы."] },
  { cat: "base", art: "die", w: "Suppe",       pl: "die Suppen",     ru: "суп",               ex: ["Die Suppe ist zu salzig.", "Суп пересолен."] },
  { cat: "base", art: "der", w: "Salat",       pl: "die Salate",     ru: "салат",             ex: ["Ein kleiner Salat, bitte.", "Маленький салат, пожалуйста."] },
  { cat: "base", art: "das", w: "Müsli",       pl: "die Müslis",     ru: "мюсли",             ex: ["Müsli mit Joghurt.", "Мюсли с йогуртом."] },
  { cat: "base", art: "der", w: "Joghurt",     pl: "die Joghurts",   ru: "йогурт",            ex: ["Ein Joghurt am Morgen.", "Йогурт с утра."] },
  { cat: "base", art: "die", w: "Sahne",       pl: "—",              ru: "сливки",            ex: ["Kuchen mit Sahne.", "Пирог со сливками."] },
  { cat: "base", art: "der", w: "Honig",       pl: "—",              ru: "мёд",               ex: ["Tee mit Honig hilft.", "Чай с мёдом помогает."] },
  { cat: "base", art: "die", w: "Marmelade",   pl: "die Marmeladen", ru: "джем",              ex: ["Brot mit Marmelade.", "Хлеб с джемом."] },
  { cat: "base", art: "der", w: "Quark",       pl: "—",              ru: "творог",            ex: ["Quark ist gesund.", "Творог полезен."] },
  { cat: "base", art: "die", w: "Soße",        pl: "die Soßen",      ru: "соус",              ex: ["Die Soße ist scharf.", "Соус острый."] },

  /* ================= ОВОЩИ И ФРУКТЫ ================= */
  { cat: "green", art: "das", w: "Obst",       pl: "—",              ru: "фрукты (в целом)",  ex: ["Ich esse viel Obst.", "Я ем много фруктов."] },
  { cat: "green", art: "das", w: "Gemüse",     pl: "—",              ru: "овощи (в целом)",   ex: ["Gemüse ist gesund.", "Овощи полезны."] },
  { cat: "green", art: "der", w: "Apfel",      pl: "die Äpfel",      ru: "яблоко",            ex: ["Der Apfel ist süß.", "Яблоко сладкое."] },
  { cat: "green", art: "die", w: "Banane",     pl: "die Bananen",    ru: "банан",             ex: ["Eine Banane pro Tag.", "Один банан в день."] },
  { cat: "green", art: "die", w: "Orange",     pl: "die Orangen",    ru: "апельсин",          ex: ["Saft aus Orangen.", "Сок из апельсинов."] },
  { cat: "green", art: "die", w: "Birne",      pl: "die Birnen",     ru: "груша",             ex: ["Die Birne ist weich.", "Груша мягкая."] },
  { cat: "green", art: "die", w: "Erdbeere",   pl: "die Erdbeeren",  ru: "клубника",          ex: ["Erdbeeren im Juni.", "Клубника в июне."] },
  { cat: "green", art: "die", w: "Traube",     pl: "die Trauben",    ru: "виноград",          ex: ["Trauben ohne Kerne.", "Виноград без косточек."] },
  { cat: "green", art: "die", w: "Zitrone",    pl: "die Zitronen",   ru: "лимон",             ex: ["Tee mit Zitrone.", "Чай с лимоном."] },
  { cat: "green", art: "die", w: "Wassermelone", pl: "die Wassermelonen", ru: "арбуз",        ex: ["Wassermelone im Sommer.", "Арбуз летом."] },
  { cat: "green", art: "die", w: "Tomate",     pl: "die Tomaten",    ru: "помидор",           ex: ["Tomaten für den Salat.", "Помидоры для салата."] },
  { cat: "green", art: "die", w: "Gurke",      pl: "die Gurken",     ru: "огурец",            ex: ["Die Gurke ist frisch.", "Огурец свежий."] },
  { cat: "green", art: "die", w: "Zwiebel",    pl: "die Zwiebeln",   ru: "лук",               ex: ["Ohne Zwiebeln, bitte.", "Без лука, пожалуйста."] },
  { cat: "green", art: "der", w: "Knoblauch",  pl: "—",              ru: "чеснок",            ex: ["Zu viel Knoblauch!", "Слишком много чеснока!"] },
  { cat: "green", art: "die", w: "Karotte",    pl: "die Karotten",   ru: "морковь",           ex: ["Karotten sind süß.", "Морковь сладкая."] },
  { cat: "green", art: "die", w: "Kartoffel",  pl: "die Kartoffeln", ru: "картошка",          ex: ["Kartoffeln mit Butter.", "Картошка с маслом."] },
  { cat: "green", art: "der", w: "Pilz",       pl: "die Pilze",      ru: "гриб",              ex: ["Pilze aus dem Wald.", "Грибы из леса."] },
  { cat: "green", art: "der", w: "Kohl",       pl: "—",              ru: "капуста",           ex: ["Kohl mit Wurst.", "Капуста с колбасой."] },
  { cat: "green", art: "die", w: "Paprika",    pl: "die Paprika",    ru: "болгарский перец",  ex: ["Rote Paprika, bitte.", "Красный перец, пожалуйста."] },
  { cat: "green", art: "der", w: "Spinat",     pl: "—",              ru: "шпинат",            ex: ["Spinat mag ich nicht.", "Шпинат я не люблю."] },
  { cat: "green", art: "die", w: "Bohne",      pl: "die Bohnen",     ru: "фасоль",            ex: ["Bohnen in der Suppe.", "Фасоль в супе."] },
  { cat: "green", art: "die", w: "Erbse",      pl: "die Erbsen",     ru: "горох",             ex: ["Grüne Erbsen.", "Зелёный горошек."] },

  /* ================= МЯСО И РЫБА ================= */
  { cat: "meat", art: "das", w: "Fleisch",     pl: "—",              ru: "мясо",              ex: ["Ich esse kein Fleisch.", "Я не ем мясо."] },
  { cat: "meat", art: "das", w: "Hähnchen",    pl: "die Hähnchen",   ru: "курица (блюдо)",    ex: ["Hähnchen mit Reis.", "Курица с рисом."] },
  { cat: "meat", art: "das", w: "Rindfleisch", pl: "—",              ru: "говядина",          ex: ["Rindfleisch ist teuer.", "Говядина дорогая."] },
  { cat: "meat", art: "das", w: "Schweinefleisch", pl: "—",          ru: "свинина",           ex: ["Ohne Schweinefleisch, bitte.", "Без свинины, пожалуйста."] },
  { cat: "meat", art: "die", w: "Wurst",       pl: "die Würste",     ru: "колбаса",           ex: ["Die Wurst ist deutsch.", "Колбаса немецкая."] },
  { cat: "meat", art: "das", w: "Würstchen",   pl: "die Würstchen",  ru: "сосиска",           ex: ["Zwei Würstchen mit Senf.", "Две сосиски с горчицей."] },
  { cat: "meat", art: "der", w: "Schinken",    pl: "—",              ru: "ветчина",           ex: ["Brot mit Schinken.", "Хлеб с ветчиной."] },
  { cat: "meat", art: "der", w: "Speck",       pl: "—",              ru: "бекон",             ex: ["Eier mit Speck.", "Яйца с беконом."] },
  { cat: "meat", art: "das", w: "Schnitzel",   pl: "die Schnitzel",  ru: "шницель",           ex: ["Ein Schnitzel, bitte.", "Один шницель, пожалуйста."] },
  { cat: "meat", art: "die", w: "Frikadelle",  pl: "die Frikadellen",ru: "котлета",           ex: ["Frikadellen mit Kartoffeln.", "Котлеты с картошкой."] },
  { cat: "meat", art: "der", w: "Fisch",       pl: "die Fische",     ru: "рыба",              ex: ["Freitags gibt es Fisch.", "По пятницам бывает рыба."] },
  { cat: "meat", art: "der", w: "Lachs",       pl: "—",              ru: "лосось",            ex: ["Lachs mit Zitrone.", "Лосось с лимоном."] },
  { cat: "meat", art: "der", w: "Thunfisch",   pl: "—",              ru: "тунец",             ex: ["Salat mit Thunfisch.", "Салат с тунцом."] },
  { cat: "meat", art: "die", w: "Garnele",     pl: "die Garnelen",   ru: "креветка",          ex: ["Garnelen sind teuer.", "Креветки дорогие."] },
  { cat: "meat", art: "der", w: "Senf",        pl: "—",              ru: "горчица",           ex: ["Wurst ohne Senf? Nein.", "Колбаса без горчицы? Нет."] },

  /* ================= НАПИТКИ ================= */
  { cat: "drink", art: "das", w: "Getränk",    pl: "die Getränke",   ru: "напиток",           ex: ["Was für ein Getränk?", "Какой напиток?"] },
  { cat: "drink", art: "das", w: "Wasser",     pl: "—",              ru: "вода",              ex: ["Ein Glas Wasser, bitte.", "Стакан воды, пожалуйста."] },
  { cat: "drink", art: "das", w: "Mineralwasser", pl: "—",           ru: "минералка",         ex: ["Mit oder ohne Kohlensäure?", "С газом или без?"] },
  { cat: "drink", art: "der", w: "Saft",       pl: "die Säfte",      ru: "сок",               ex: ["Apfelsaft, bitte.", "Яблочный сок, пожалуйста."] },
  { cat: "drink", art: "der", w: "Kaffee",     pl: "—",              ru: "кофе",              ex: ["Einen Kaffee zum Mitnehmen.", "Кофе с собой."] },
  { cat: "drink", art: "der", w: "Tee",        pl: "die Tees",       ru: "чай",               ex: ["Schwarzer Tee, bitte.", "Чёрный чай, пожалуйста."] },
  { cat: "drink", art: "das", w: "Bier",       pl: "die Biere",      ru: "пиво",              ex: ["Noch ein Bier, bitte!", "Ещё одно пиво, пожалуйста!"] },
  { cat: "drink", art: "der", w: "Wein",       pl: "die Weine",      ru: "вино",              ex: ["Rotwein oder Weißwein?", "Красное или белое?"] },
  { cat: "drink", art: "die", w: "Limonade",   pl: "die Limonaden",  ru: "лимонад",           ex: ["Limonade für die Kinder.", "Лимонад для детей."] },
  { cat: "drink", art: "die", w: "Schorle",    pl: "die Schorlen",   ru: "сок с минералкой",  ex: ["Eine Apfelschorle, bitte.", "Яблочную шорле, пожалуйста."] },
  { cat: "drink", art: "der", w: "Sekt",       pl: "—",              ru: "игристое",          ex: ["Sekt zum Feiern.", "Игристое для праздника."] },
  { cat: "drink", art: "der", w: "Schnaps",    pl: "die Schnäpse",   ru: "шнапс",             ex: ["Ein Schnaps danach.", "Шнапс на посошок."] },
  { cat: "drink", art: "der", w: "Kakao",      pl: "—",              ru: "какао",             ex: ["Heißer Kakao im Winter.", "Горячее какао зимой."] },

  /* ================= СЛАДКОЕ И ВЫПЕЧКА ================= */
  { cat: "sweet", art: "der", w: "Kuchen",     pl: "die Kuchen",     ru: "пирог, кекс",       ex: ["Kaffee und Kuchen.", "Кофе и пирог."] },
  { cat: "sweet", art: "die", w: "Torte",      pl: "die Torten",     ru: "торт",              ex: ["Die Torte ist riesig.", "Торт огромный."] },
  { cat: "sweet", art: "das", w: "Eis",        pl: "—",              ru: "мороженое",         ex: ["Zwei Kugeln Eis.", "Два шарика мороженого."] },
  { cat: "sweet", art: "die", w: "Schokolade", pl: "die Schokoladen",ru: "шоколад",           ex: ["Dunkle Schokolade.", "Тёмный шоколад."] },
  { cat: "sweet", art: "der", w: "Keks",       pl: "die Kekse",      ru: "печенье",           ex: ["Kekse zum Tee.", "Печенье к чаю."] },
  { cat: "sweet", art: "das", w: "Bonbon",     pl: "die Bonbons",    ru: "конфета",           ex: ["Ein Bonbon für dich.", "Конфета тебе."] },
  { cat: "sweet", art: "die", w: "Brezel",     pl: "die Brezeln",    ru: "брецель",           ex: ["Brezel mit Butter.", "Брецель с маслом."] },
  { cat: "sweet", art: "der", w: "Pfannkuchen",pl: "die Pfannkuchen",ru: "блин",              ex: ["Pfannkuchen mit Apfelmus.", "Блины с яблочным пюре."] },
  { cat: "sweet", art: "der", w: "Apfelstrudel", pl: "—",            ru: "штрудель",          ex: ["Apfelstrudel mit Sahne.", "Штрудель со сливками."] },
  { cat: "sweet", art: "das", w: "Gebäck",     pl: "—",              ru: "выпечка",           ex: ["Frisches Gebäck am Morgen.", "Свежая выпечка утром."] },

  /* ================= НА СТОЛЕ ================= */
  { cat: "table", art: "der", w: "Teller",     pl: "die Teller",     ru: "тарелка",           ex: ["Der Teller ist leer.", "Тарелка пустая."] },
  { cat: "table", art: "die", w: "Tasse",      pl: "die Tassen",     ru: "чашка",             ex: ["Eine Tasse Kaffee.", "Чашка кофе."] },
  { cat: "table", art: "das", w: "Glas",       pl: "die Gläser",     ru: "стакан",            ex: ["Ein Glas Wein.", "Бокал вина."] },
  { cat: "table", art: "die", w: "Gabel",      pl: "die Gabeln",     ru: "вилка",             ex: ["Die Gabel fehlt.", "Не хватает вилки."] },
  { cat: "table", art: "das", w: "Messer",     pl: "die Messer",     ru: "нож",               ex: ["Das Messer ist stumpf.", "Нож тупой."] },
  { cat: "table", art: "der", w: "Löffel",     pl: "die Löffel",     ru: "ложка",             ex: ["Ein Löffel Zucker.", "Ложка сахара."] },
  { cat: "table", art: "die", w: "Serviette",  pl: "die Servietten", ru: "салфетка",          ex: ["Noch eine Serviette, bitte.", "Ещё салфетку, пожалуйста."] },
  { cat: "table", art: "die", w: "Speisekarte",pl: "die Speisekarten",ru: "меню",             ex: ["Die Speisekarte, bitte.", "Меню, пожалуйста."] },
  { cat: "table", art: "die", w: "Rechnung",   pl: "die Rechnungen", ru: "счёт",              ex: ["Die Rechnung, bitte.", "Счёт, пожалуйста."] },
  { cat: "table", art: "das", w: "Trinkgeld",  pl: "—",              ru: "чаевые",            ex: ["Das Trinkgeld ist freiwillig.", "Чаевые — дело добровольное."] },
  { cat: "table", art: "der", w: "Kellner",    pl: "die Kellner",    ru: "официант",          ex: ["Der Kellner kommt gleich.", "Официант сейчас подойдёт."] },
  { cat: "table", art: "das", w: "Frühstück",  pl: "—",              ru: "завтрак",           ex: ["Frühstück ab sieben Uhr.", "Завтрак с семи утра."] },
  { cat: "table", art: "das", w: "Mittagessen",pl: "—",              ru: "обед",              ex: ["Mittagessen um eins.", "Обед в час."] },
  { cat: "table", art: "das", w: "Abendessen", pl: "—",              ru: "ужин",              ex: ["Abendessen ist fertig.", "Ужин готов."] },

  /* ================= ГЛАГОЛЫ ================= */
  { cat: "verb", art: null, w: "essen",        pl: "er isst",        ru: "есть, кушать",      ex: ["Was isst du gerade?", "Что ты сейчас ешь?"] },
  { cat: "verb", art: null, w: "fressen",      pl: "er frisst",      ru: "жрать (о животных)",ex: ["Der Hund frisst schnell.", "Собака ест быстро."] },
  { cat: "verb", art: null, w: "trinken",      pl: "er trinkt",      ru: "пить",              ex: ["Ich trinke nur Wasser.", "Я пью только воду."] },
  { cat: "verb", art: null, w: "kochen",       pl: "er kocht",       ru: "готовить, варить",  ex: ["Er kocht jeden Abend.", "Он готовит каждый вечер."] },
  { cat: "verb", art: null, w: "backen",       pl: "er backt",       ru: "печь",              ex: ["Wir backen einen Kuchen.", "Мы печём пирог."] },
  { cat: "verb", art: null, w: "braten",       pl: "er brät",        ru: "жарить",            ex: ["Ich brate die Eier.", "Я жарю яйца."] },
  { cat: "verb", art: null, w: "bestellen",    pl: "er bestellt",    ru: "заказывать",        ex: ["Wir bestellen jetzt.", "Мы сейчас закажем."] },
  { cat: "verb", art: null, w: "probieren",    pl: "er probiert",    ru: "пробовать",         ex: ["Darf ich mal probieren?", "Можно попробовать?"] },
  { cat: "verb", art: null, w: "schmecken",    pl: "es schmeckt",    ru: "быть на вкус",      ex: ["Das schmeckt fantastisch.", "Это фантастически вкусно."] },
  { cat: "verb", art: null, w: "bezahlen",     pl: "er bezahlt",     ru: "платить",           ex: ["Ich möchte bezahlen.", "Я хочу расплатиться."] },
  { cat: "verb", art: null, w: "schneiden",    pl: "er schneidet",   ru: "резать",            ex: ["Schneide die Zwiebel.", "Порежь лук."] },
  { cat: "verb", art: null, w: "frühstücken",  pl: "er frühstückt",  ru: "завтракать",        ex: ["Ich frühstücke um acht.", "Я завтракаю в восемь."] },

  /* ================= ФРАЗЫ ================= */
  { cat: "phrase", art: null, w: "Ich habe Hunger.",          pl: "", ru: "Я голоден.",                 ex: ["Ich habe Hunger — gehen wir essen?", "Я голоден — пойдём поедим?"] },
  { cat: "phrase", art: null, w: "Ich habe Durst.",           pl: "", ru: "Я хочу пить.",               ex: ["Ich habe Durst, ein Wasser bitte.", "Хочу пить, воды пожалуйста."] },
  { cat: "phrase", art: null, w: "Ich hätte gern …",          pl: "", ru: "Я бы хотел…",                ex: ["Ich hätte gern das Schnitzel.", "Я бы хотел шницель."] },
  { cat: "phrase", art: null, w: "Ich nehme …",               pl: "", ru: "Я возьму…",                  ex: ["Ich nehme die Suppe.", "Я возьму суп."] },
  { cat: "phrase", art: null, w: "Die Speisekarte, bitte.",   pl: "", ru: "Меню, пожалуйста.",          ex: ["Entschuldigung, die Speisekarte, bitte.", "Извините, меню, пожалуйста."] },
  { cat: "phrase", art: null, w: "Was empfehlen Sie?",        pl: "", ru: "Что посоветуете?",           ex: ["Was empfehlen Sie heute?", "Что посоветуете сегодня?"] },
  { cat: "phrase", art: null, w: "Zahlen, bitte.",            pl: "", ru: "Счёт, пожалуйста.",          ex: ["Zahlen, bitte!", "Счёт, пожалуйста!"] },
  { cat: "phrase", art: null, w: "Getrennt oder zusammen?",   pl: "", ru: "Раздельно или вместе?",      ex: ["Getrennt, bitte.", "Раздельно, пожалуйста."] },
  { cat: "phrase", art: null, w: "Es hat sehr gut geschmeckt.",pl: "",ru: "Было очень вкусно.",         ex: ["Danke, es hat sehr gut geschmeckt.", "Спасибо, было очень вкусно."] },
  { cat: "phrase", art: null, w: "Ich bin satt.",             pl: "", ru: "Я наелся.",                  ex: ["Nein danke, ich bin satt.", "Нет, спасибо, я наелся."] },
  { cat: "phrase", art: null, w: "Guten Appetit!",            pl: "", ru: "Приятного аппетита!",        ex: ["Guten Appetit euch allen!", "Приятного аппетита всем!"] },
  { cat: "phrase", art: null, w: "Prost!",                    pl: "", ru: "За здоровье!",               ex: ["Prost! Auf uns!", "За здоровье! За нас!"] },
  { cat: "phrase", art: null, w: "Ohne Zwiebeln, bitte.",     pl: "", ru: "Без лука, пожалуйста.",      ex: ["Einen Burger, ohne Zwiebeln, bitte.", "Бургер, без лука, пожалуйста."] },
  { cat: "phrase", art: null, w: "Ich bin Vegetarier.",       pl: "", ru: "Я вегетарианец.",            ex: ["Ich bin Vegetarier, gibt es etwas ohne Fleisch?", "Я вегетарианец, есть что-то без мяса?"] },
  { cat: "phrase", art: null, w: "Noch ein Bier, bitte.",     pl: "", ru: "Ещё одно пиво, пожалуйста.", ex: ["Noch ein Bier, bitte — das letzte.", "Ещё одно пиво — последнее."] },
  { cat: "phrase", art: null, w: "Zum Mitnehmen, bitte.",     pl: "", ru: "С собой, пожалуйста.",       ex: ["Einen Kaffee zum Mitnehmen, bitte.", "Кофе с собой, пожалуйста."] }
];

const CATEGORIES = [
  { id: "all",    label: "Всё",         emoji: "🍽️" },
  { id: "base",   label: "Основа",      emoji: "🥖" },
  { id: "green",  label: "Овощи·Фрукты",emoji: "🍎" },
  { id: "meat",   label: "Мясо·Рыба",   emoji: "🥩" },
  { id: "drink",  label: "Напитки",     emoji: "🍺" },
  { id: "sweet",  label: "Сладкое",     emoji: "🥨" },
  { id: "table",  label: "На столе",    emoji: "🍴" },
  { id: "verb",   label: "Глаголы",     emoji: "🔥" },
  { id: "phrase", label: "Фразы",       emoji: "💬" }
];

/* ==================== ЛОВУШКИ ==================== */
const TRAPS = [
  {
    de: "das Gift",
    wrong: "подарок",
    right: "яд",
    text: "По-английски gift — подарок. По-немецки Gift — яд. Говорю немцу, ich habe ein Gift für dich. Он говорит, was?! Говорю, подарок. Он говорит, а звучит как «у меня для тебя яд». Подарок — das Geschenk."
  },
  {
    de: "Ich bin fertig.",
    wrong: "я готов (к еде)",
    right: "я закончил",
    text: "В ресторане это значит «я доел, уносите». Не «я готов заказывать». Один раз я сказал fertig официанту до того, как поел. Тарелку унесли. Полную."
  },
  {
    de: "bekommen",
    wrong: "становиться",
    right: "получать",
    text: "Ich bekomme ein Schnitzel — «мне, пожалуйста, шницель», а не «я становлюсь шницелем». Это самая частая ошибка англоговорящих. И самая смешная."
  },
  {
    de: "essen / fressen",
    wrong: "одно и то же",
    right: "человек / животное",
    text: "Essen — есть. Fressen — жрать. Собака frisst. Человек isst. Если про человека сказать frisst — это про то, что он жрёт как свинья. Иногда справедливо."
  },
  {
    de: "das Rezept",
    wrong: "только рецепт блюда",
    right: "и блюдо, и аптека",
    text: "Rezept — это и кулинарный рецепт, и рецепт от врача. Контекст решает. Если вам его дают в аптеке — это не про суп."
  },
  {
    de: "die Konditorei",
    wrong: "кондиционер",
    right: "кондитерская",
    text: "Konditorei — кондитерская. Пекарня — die Bäckerei. Мясная лавка — die Metzgerei. Всё, что заканчивается на -ei, это место, где что-то делают и продают."
  }
];

/* ==================== КВИЗ ==================== */
const QUIZ = [
  { q: "___ Brot",   opts: ["der", "die", "das"], a: 2, hint: "Хлеб — средний род. Основа всего." },
  { q: "___ Wurst",  opts: ["der", "die", "das"], a: 1, hint: "Колбаса — женский. А вот Würstchen — das." },
  { q: "___ Käse",   opts: ["der", "die", "das"], a: 0, hint: "Сыр — мужской." },
  { q: "___ Apfel",  opts: ["der", "die", "das"], a: 0, hint: "Почти все фрукты — die. Яблоко — der. Исключение." },
  { q: "___ Bier",   opts: ["der", "die", "das"], a: 2, hint: "Весь алкоголь — der. Пиво — das. Немцы сами не знают почему." },
  { q: "___ Brötchen", opts: ["der", "die", "das"], a: 2, hint: "Всё на -chen — das. Правило без исключений." },
  { q: "Как сказать «счёт, пожалуйста»?", opts: ["Zahlen, bitte.", "Essen, bitte.", "Fertig, bitte."], a: 0, hint: "Или Die Rechnung, bitte." },
  { q: "Собака ___ schnell.", opts: ["isst", "frisst", "trinkt"], a: 1, hint: "Животное — fressen. Всегда." },
  { q: "«Я бы хотел…» — это", opts: ["Ich bin gern", "Ich hätte gern", "Ich habe gern"], a: 1, hint: "Hätte — вежливая форма. Учите её первой." },
  { q: "das Gift — это", opts: ["подарок", "яд", "приправа"], a: 1, hint: "Подарок — das Geschenk. Не перепутайте." }
];
