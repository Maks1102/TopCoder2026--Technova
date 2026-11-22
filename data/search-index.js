/**
 * TECHNOVA / data/search-index.js
 * Индекс поиска: страницы, учебные материалы, тренажёры и термины.
 * Формат: { title, description, keywords, url, category }
 */
window.TechnovaSearchIndex = [
  {
    title: "Программирование",
    description: "Алгоритмы, Python, переменные, условия, циклы и функции.",
    keywords: "код python алгоритм программа",
    url: "programming.html",
    category: "Направление"
  },
  {
    title: "Робототехника",
    description: "Устройство роботов, микроконтроллеры, датчики и Arduino.",
    keywords: "робот датчик мотор arduino",
    url: "robotics.html",
    category: "Направление"
  },
  {
    title: "Искусственный интеллект",
    description: "Машинное обучение, нейронные сети и ответственное использование ИИ.",
    keywords: "ии нейросеть машинное обучение",
    url: "ai.html",
    category: "Направление"
  },
  {
    title: "Математика",
    description: "Логика, системы счисления, геометрия, вероятность и статистика.",
    keywords: "двоичная система логика числа",
    url: "mathematics.html",
    category: "Направление"
  },
  {
    title: "Практикум",
    description: "Интерактивные тренажёры, тесты и задачи.",
    keywords: "тест викторина задача практика",
    url: "practice.html",
    category: "Раздел"
  },
  {
    title: "О проекте",
    description: "Цели TECHNOVA, целевая аудитория и технологическая основа.",
    keywords: "автор аудитория цели технологии",
    url: "about.html",
    category: "Раздел"
  },
  {
    title: "Введение в Python",
    description: "Первая программа, переменные, типы данных и ввод с клавиатуры.",
    keywords: "python print переменные типы",
    url: "pages/python-basics.html",
    category: "Урок"
  },
  {
    title: "Алгоритмы",
    description: "Свойства алгоритма, формы записи и три структуры: линейная, ветвление, цикл.",
    keywords: "алгоритм псевдокод блок-схема",
    url: "pages/algorithms.html",
    category: "Урок"
  },
  {
    title: "Основы Arduino",
    description: "Скетч, пины, подключение светодиода и чтение показаний датчика.",
    keywords: "arduino скетч pinMode analogRead",
    url: "pages/arduino.html",
    category: "Урок"
  },
  {
    title: "Нейронные сети",
    description: "Искусственный нейрон, слои, обучение на примерах и распознавание изображений.",
    keywords: "нейрон веса слои обучение",
    url: "pages/neural-networks.html",
    category: "Урок"
  },
  {
    title: "Системы счисления",
    description: "Двоичный код, перевод чисел, биты и байты.",
    keywords: "двоичная система перевод биты байты",
    url: "pages/binary.html",
    category: "Урок"
  },
  {
    title: "Перевод чисел",
    description: "Тренажёр: число в двоичную систему с пошаговым объяснением.",
    keywords: "перевод тренажёр двоичный",
    url: "practice.html#binary",
    category: "Тренажёр"
  },
  {
    title: "Тест по Python",
    description: "12 вопросов с объяснениями и подсчётом баллов.",
    keywords: "тест python вопросы",
    url: "practice.html#python-quiz",
    category: "Тренажёр"
  },
  {
    title: "Викторина по робототехнике",
    description: "12 вопросов о датчиках, контроллерах и приводах.",
    keywords: "викторина роботы датчики",
    url: "practice.html#robotics-quiz",
    category: "Тренажёр"
  },
  {
    title: "Логические задачи",
    description: "Пять задач с подсказками и разбором решений.",
    keywords: "логика задачи подсказка",
    url: "practice.html#logic",
    category: "Тренажёр"
  },
  {
    title: "Найди ошибку в алгоритме",
    description: "Фрагменты кода с ошибками, подсказки и объяснения.",
    keywords: "ошибка код отладка алгоритм",
    url: "practice.html#debug",
    category: "Тренажёр"
  },
  {
    title: "Алгоритм",
    description: "Конечная последовательность точных шагов для решения задачи.",
    keywords: "термин алгоритм последовательность",
    url: "pages/algorithms.html",
    category: "Термин"
  },
  {
    title: "Переменная",
    description: "Именованная ячейка памяти для хранения значения.",
    keywords: "термин переменная значение python",
    url: "pages/python-basics.html",
    category: "Термин"
  },
  {
    title: "Условие",
    description: "Конструкция if/else, выбирающая один из путей программы.",
    keywords: "термин условие if else",
    url: "programming.html#conditions",
    category: "Термин"
  },
  {
    title: "Цикл",
    description: "Повторение блока кода: for или while.",
    keywords: "термин цикл for while",
    url: "programming.html#loops",
    category: "Термин"
  },
  {
    title: "Функция",
    description: "Именованный блок кода с параметрами и результатом.",
    keywords: "термин функция def return",
    url: "programming.html#functions",
    category: "Термин"
  },
  {
    title: "Датчик",
    description: "Устройство, превращающее физическое явление в сигнал.",
    keywords: "термин датчик сенсор ультразвук",
    url: "robotics.html#sensors",
    category: "Термин"
  },
  {
    title: "Микроконтроллер",
    description: "Маленький компьютер на микросхеме с входами и выходами.",
    keywords: "термин контроллер плата пины",
    url: "robotics.html#controllers",
    category: "Термин"
  },
  {
    title: "Исполнительное устройство",
    description: "Мотор, серво или светодиод — то, что выполняет команду.",
    keywords: "термин актуатор привод мотор",
    url: "robotics.html#components",
    category: "Термин"
  },
  {
    title: "Искусственный нейрон",
    description: "Взвешенная сумма входов и функция активации.",
    keywords: "термин нейрон веса активация",
    url: "pages/neural-networks.html",
    category: "Термин"
  },
  {
    title: "Вероятность",
    description: "Мера возможности события: число подходящих исходов к общему числу.",
    keywords: "термин вероятность кубик события",
    url: "mathematics.html#probability",
    category: "Термин"
  },
  {
    title: "Статистика",
    description: "Среднее, медиана, мода и размах.",
    keywords: "термин статистика среднее медиана",
    url: "mathematics.html#statistics",
    category: "Термин"
  }
];
