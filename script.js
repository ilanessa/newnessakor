// ДАННЫЕ ПРИЛОЖЕНИЯ
const appData = {
    currentLanguage: 'ru',
    theme: 'light',
    user: {
        name: 'Алия',
        level: 'Начинающий',
        lessonsDone: 12,
        streakDays: 7,
        totalPoints: 850,
        studyTime: '15ч 30м',
        joinedDate: 'Март 2024'
    },
    lessons: [
        {
            id: 'hangul',
            title: {
                ru: 'Хангыль (Алфавит)',
                kz: 'Хангыль (Әліпби)',
                en: 'Hangul (Alphabet)'
            },
            description: {
                ru: 'Изучите корейский алфавит: гласные, согласные, написание.',
                kz: 'Корей әліпбиін үйреніңіз: дауыстылар, дауыссыздар, жазу.',
                en: 'Learn the Korean alphabet: vowels, consonants, writing.'
            },
            progress: 70,
            icon: 'fas fa-font',
            color: '#7c3aed'
        },
        {
            id: 'reading',
            title: {
                ru: 'Чтение',
                kz: 'Оқу',
                en: 'Reading'
            },
            description: {
                ru: 'Учитесь читать слова и простые предложения.',
                kz: 'Сөздер мен қарапайым сөйлемдерді оқуды үйреніңіз.',
                en: 'Learn to read words and simple sentences.'
            },
            progress: 40,
            icon: 'fas fa-book-reader',
            color: '#f59e0b'
        },
        {
            id: 'grammar',
            title: {
                ru: 'Грамматика',
                kz: 'Грамматика',
                en: 'Grammar'
            },
            description: {
                ru: 'Основные правила грамматики и построение предложений.',
                kz: 'Негізгі грамматикалық ережелер мен сөйлем құру.',
                en: 'Basic grammar rules and sentence construction.'
            },
            progress: 20,
            icon: 'fas fa-language',
            color: '#10b981'
        },
        {
            id: 'vocabulary',
            title: {
                ru: 'Словарь',
                kz: 'Сөздік',
                en: 'Vocabulary'
            },
            description: {
                ru: 'Популярные слова и выражения для повседневного общения.',
                kz: 'Күнделікті қарым-қатынас үшін танымал сөздер мен сөйлемдер.',
                en: 'Popular words and expressions for everyday communication.'
            },
            progress: 50,
            icon: 'fas fa-book',
            color: '#8b5cf6'
        },
        {
            id: 'culture',
            title: {
                ru: 'Культура',
                kz: 'Мәдениет',
                en: 'Culture'
            },
            description: {
                ru: 'Традиции, этикет и интересные факты о Корее.',
                kz: 'Кореяның салт-дәстүрлері, этикеті және қызықты фактілері.',
                en: 'Traditions, etiquette and interesting facts about Korea.'
            },
            progress: 30,
            icon: 'fas fa-landmark',
            color: '#ec4899'
        },
        {
            id: 'dialogues',
            title: {
                ru: 'Диалоги',
                kz: 'Диалогтар',
                en: 'Dialogues'
            },
            description: {
                ru: 'Типичные диалоги для разных жизненных ситуаций.',
                kz: 'Әртүрлі өмірлік жағдайларға арналған типтік диалогтар.',
                en: 'Typical dialogues for different life situations.'
            },
            progress: 10,
            icon: 'fas fa-comments',
            color: '#06b6d4'
        }
    ],
    activities: [
        {
            id: 1,
            type: 'lesson',
            title: {
                ru: 'Урок Хангыль завершён',
                kz: 'Хангыль сабағы аяқталды',
                en: 'Hangul lesson completed'
            },
            time: 'Сегодня, 14:30',
            points: '+50'
        },
        {
            id: 2,
            type: 'game',
            title: {
                ru: 'Мини-игра "Буквы"',
                kz: 'Мини-ойын "Әріптер"',
                en: 'Mini-game "Letters"'
            },
            time: 'Вчера, 18:15',
            points: '+30'
        },
        {
            id: 3,
            type: 'streak',
            title: {
                ru: '7 дней подряд!',
                kz: '7 күн үздіксіз!',
                en: '7 days in a row!'
            },
            time: '2 дня назад',
            points: '+100'
        },
        {
            id: 4,
            type: 'word',
            title: {
                ru: 'Выучено 15 новых слов',
                kz: '15 жаңа сөз үйренілді',
                en: 'Learned 15 new words'
            },
            time: '3 дня назад',
            points: '+45'
        }
    ],
    calendar: {
        currentMonth: 2, // Март (0-январь, 1-февраль, 2-март)
        currentYear: 2024,
        passedDays: [1, 2, 3, 4, 5, 8, 9, 10, 12, 13, 15, 16, 19, 20, 22, 23, 26, 27]
    }
};

// ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
document.addEventListener('DOMContentLoaded', function() {
    // Загружаем тему
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.getElementById('theme-btn').querySelector('i').className = 'fas fa-sun';
    }
    appData.theme = savedTheme;
    
    // Загружаем язык
    const savedLang = localStorage.getItem('language') || 'ru';
    changeLanguage(savedLang);
    
    // Показываем главную страницу
    showPage('home');
    
    // Загружаем уроки
    loadLessons();
    
    // Загружаем активность
    loadActivity();
    
    // Генерируем календарь
    generateCalendar();
    
    // Обновляем хомячка
    updateHamster();
    
    // Обновляем статистику
    updateStats();
});

// ФУНКЦИЯ СМЕНЫ ТЕМЫ
function toggleTheme() {
    const body = document.body;
    const themeBtn = document.getElementById('theme-btn');
    const icon = themeBtn.querySelector('i');
    
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
        appData.theme = 'light';
    } else {
        body.classList.add('dark-theme');
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
        appData.theme = 'dark';
    }
}

// ФУНКЦИЯ СМЕНЫ ЯЗЫКА
function changeLanguage(lang) {
    appData.currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Обновляем активные кнопки языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.lang-btn[onclick="changeLanguage('${lang}')"]`).classList.add('active');
    
    // Обновляем все элементы с data-lang
    document.querySelectorAll('[data-lang]').forEach(element => {
        const langElements = element.querySelectorAll(`[data-lang="${lang}"]`);
        if (langElements.length > 0) {
            // Скрываем все языковые варианты
            element.querySelectorAll('[data-lang]').forEach(child => {
                child.style.display = 'none';
            });
            // Показываем нужный язык
            langElements.forEach(child => {
                child.style.display = 'inline';
            });
        }
    });
    
    // Обновляем контент, который зависит от языка
    updatePageContent();
}

// ФУНКЦИЯ ОБНОВЛЕНИЯ КОНТЕНТА ПО ЯЗЫКУ
function updatePageContent() {
    // Обновляем уроки
    loadLessons();
    
    // Обновляем активность
    loadActivity();
    
    // Обновляем календарь
    generateCalendar();
    
    // Обновляем приветствие хомячка
    updateHamsterMessage();
}

// ФУНКЦИЯ ПОКАЗА СТРАНИЦЫ
function showPage(pageId) {
    // Скрываем все страницы
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'none';
    });
    
    // Показываем выбранную страницу
    const pageElement = document.getElementById(`${pageId}-page`);
    if (pageElement) {
        pageElement.style.display = 'block';
    }
    
    // Обновляем активные кнопки навигации
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Активируем текущую кнопку
    const activeNav = document.querySelector(`.nav-item[onclick="showPage('${pageId}')"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }
    
    // Обновляем заголовок страницы
    updatePageTitle(pageId);
    
    // Если открываем календарь - обновляем его
    if (pageId === 'calendar') {
        generateCalendar();
    }
}

// ФУНКЦИЯ ОБНОВЛЕНИЯ ЗАГОЛОВКА СТРАНИЦЫ
function updatePageTitle(pageId) {
    const titleMap = {
        'home': { ru: 'Главная', kz: 'Басты', en: 'Home' },
        'calendar': { ru: 'Календарь', kz: 'Күнтізбе', en: 'Calendar' },
        'lessons': { ru: 'Уроки', kz: 'Сабақтар', en: 'Lessons' },
        'goals': { ru: 'Цели', kz: 'Мақсаттар', en: 'Goals' },
        'friends': { ru: 'Друзья', kz: 'Достар', en: 'Friends' },
        'rewards': { ru: 'Награды', kz: 'Марапаттар', en: 'Rewards' },
        'account': { ru: 'Аккаунт', kz: 'Аккаунт', en: 'Account' }
    };
    
    const pageTitle = document.getElementById('page-title');
    const titles = titleMap[pageId] || titleMap['home'];
    
    pageTitle.querySelectorAll('[data-lang]').forEach(span => {
        span.style.display = 'none';
    });
    
    const activeSpan = pageTitle.querySelector(`[data-lang="${appData.currentLanguage}"]`);
    if (activeSpan) {
        activeSpan.textContent = titles[appData.currentLanguage];
        activeSpan.style.display = 'inline';
    }
}

// ФУНКЦИЯ ОБНОВЛЕНИЯ ХОМЯЧКА
function updateHamster() {
    const hamster = document.getElementById('hamster');
    const lessonsDone = appData.user.lessonsDone;
    
    let hamsterEmoji = '🐹';
    let hamsterMessage = '';
    
    if (lessonsDone >= 20) {
        hamsterEmoji = '🐹✨🌟';
        hamsterMessage = {
            ru: 'Ты просто гений корейского! Продолжай в том же духе!',
            kz: 'Сен жай ғана корей тілінің данышпанысың! Осылай жалғастыр!',
            en: 'You are a Korean language genius! Keep it up!'
        };
    } else if (lessonsDone >= 10) {
        hamsterEmoji = '🐹🔥';
        hamsterMessage = {
            ru: 'Отличный прогресс! Ты на верном пути!',
            kz: 'Тамаша прогресс! Сен дұрыс жолдасың!',
            en: 'Great progress! You are on the right track!'
        };
    } else if (lessonsDone >= 5) {
        hamsterEmoji = '🐹😊';
        hamsterMessage = {
            ru: 'Хорошая работа! Продолжай учиться!',
            kz: 'Жақсы жұмыс! Оқуды жалғастыр!',
            en: 'Good job! Keep learning!'
        };
    } else if (appData.user.streakDays > 3) {
        hamsterEmoji = '🐹💪';
        hamsterMessage = {
            ru: 'Отличная серия! Не останавливайся!',
            kz: 'Керемет серия! Тоқтама!',
            en: 'Great streak! Don\'t stop!'
        };
    } else {
        hamsterEmoji = '🐹';
        hamsterMessage = {
            ru: 'Давай учить корейский, и сегодня отличный день для урока!',
            kz: 'Корей тілін үйренейік, бүгін сабақ үшін керемет күн!',
            en: 'Let\'s learn Korean, and today is a great day for a lesson!'
        };
    }
    
    hamster.textContent = hamsterEmoji;
    
    // Сохраняем сообщение для обновления при смене языка
    window.currentHamsterMessage = hamsterMessage;
    updateHamsterMessage();
}

// ФУНКЦИЯ ОБНОВЛЕНИЯ СООБЩЕНИЯ ХОМЯЧКА
function updateHamsterMessage() {
    const welcomeText = document.getElementById('welcome-text');
    if (window.currentHamsterMessage && welcomeText) {
        welcomeText.querySelectorAll('[data-lang]').forEach(span => {
            span.style.display = 'none';
        });
        
        const activeSpan = welcomeText.querySelector(`[data-lang="${appData.currentLanguage}"]`);
        if (activeSpan && window.currentHamsterMessage[appData.currentLanguage]) {
            activeSpan.textContent = window.currentHamsterMessage[appData.currentLanguage];
            activeSpan.style.display = 'inline';
        }
    }
}

// ФУНКЦИЯ ОБНОВЛЕНИЯ СТАТИСТИКИ
function updateStats() {
    document.getElementById('lessons-done').textContent = appData.user.lessonsDone;
    document.getElementById('streak-days').textContent = appData.user.streakDays;
    document.getElementById('total-points').textContent = appData.user.totalPoints;
    document.getElementById('study-time').textContent = appData.user.studyTime;
}

// ФУНКЦИЯ ЗАГРУЗКИ УРОКОВ
function loadLessons() {
    const container = document.querySelector('.lessons-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.lessons.forEach(lesson => {
        const lessonCard = document.createElement('div');
        lessonCard.className = 'lesson-card';
        lessonCard.innerHTML = `
            <div class="lesson-icon">
                <i class="${lesson.icon}"></i>
            </div>
            <h3 class="lesson-title">${lesson.title[appData.currentLanguage]}</h3>
            <p class="lesson-description">${lesson.description[appData.currentLanguage]}</p>
            <div class="lesson-progress">
                <div class="progress-bar" style="width: ${lesson.progress}%"></div>
            </div>
            <button class="lesson-button" onclick="startLesson('${lesson.id}')">
                <i class="fas fa-play-circle"></i>
                <span data-lang="ru">${lesson.progress > 0 ? 'Продолжить' : 'Начать урок'}</span>
                <span data-lang="kz" style="display: none;">${lesson.progress > 0 ? 'Жалғастыру' : 'Сабақты бастау'}</span>
                <span data-lang="en" style="display: none;">${lesson.progress > 0 ? 'Continue' : 'Start Lesson'}</span>
            </button>
        `;
        
        // Обновляем видимость языковых элементов
        const button = lessonCard.querySelector('.lesson-button');
        button.querySelectorAll('[data-lang]').forEach(span => {
            span.style.display = span.dataset.lang === appData.currentLanguage ? 'inline' : 'none';
        });
        
        container.appendChild(lessonCard);
    });
}

// ФУНКЦИЯ ЗАГРУЗКИ АКТИВНОСТИ
function loadActivity() {
    const container = document.getElementById('activity-feed');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        
        let icon = 'fas fa-book';
        if (activity.type === 'game') icon = 'fas fa-gamepad';
        if (activity.type === 'streak') icon = 'fas fa-fire';
        if (activity.type === 'word') icon = 'fas fa-font';
        
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="${icon}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title[appData.currentLanguage]}</div>
                <div class="activity-time">${activity.time} • <span style="color: var(--primary); font-weight: 600;">${activity.points} баллов</span></div>
            </div>
        `;
        
        container.appendChild(activityItem);
    });
}

// ФУНКЦИЯ ГЕНЕРАЦИИ КАЛЕНДАРЯ
function generateCalendar() {
    const container = document.getElementById('calendar');
    const monthYear = document.getElementById('current-month');
    if (!container || !monthYear) return;
    
    const monthNames = {
        ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
        kz: ['Қаңтар', 'Ақпан', 'Наурыз', 'Сәуір', 'Мамыр', 'Маусым', 'Шілде', 'Тамыз', 'Қыркүйек', 'Қазан', 'Қараша', 'Желтоқсан'],
        en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    };
    
    // Обновляем заголовок месяца
    monthYear.textContent = `${monthNames[appData.currentLanguage][appData.calendar.currentMonth]} ${appData.calendar.currentYear}`;
    
    // Очищаем календарь
    container.innerHTML = '';
    
    // Получаем первый день месяца и количество дней
    const firstDay = new Date(appData.calendar.currentYear, appData.calendar.currentMonth, 1);
    const lastDay = new Date(appData.calendar.currentYear, appData.calendar.currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay(); // 0 - воскресенье, 1 - понедельник и т.д.
    
    // Корректируем для отображения понедельника первым
    let adjustedStart = startingDay === 0 ? 6 : startingDay - 1;
    
    // Добавляем пустые ячейки для первых дней
    for (let i = 0; i < adjustedStart; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        container.appendChild(emptyDay);
    }
    
    // Добавляем дни месяца
    const today = new Date();
    const isCurrentMonth = today.getMonth() === appData.calendar.currentMonth && today.getFullYear() === appData.calendar.currentYear;
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        
        // Проверяем, пройден ли день
        const isPassed = appData.calendar.passedDays.includes(day);
        const isToday = isCurrentMonth && day === today.getDate();
        
        if (isPassed) {
            dayElement.classList.add('passed');
        } else if (isToday) {
            dayElement.classList.add('current');
        } else {
            dayElement.classList.add('future');
        }
        
        // Добавляем номер дня
        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = day;
        dayElement.appendChild(dayNumber);
        
        // Добавляем события, если есть
        if (isPassed) {
            const dayEvents = document.createElement('div');
            dayEvents.className = 'day-events';
            dayEvents.innerHTML = '✓';
            dayElement.appendChild(dayEvents);
        }
        
        // Добавляем обработчик клика
        dayElement.onclick = () => showDayDetails(day, isPassed);
        
        container.appendChild(dayElement);
    }
}

// ФУНКЦИЯ ПЕРЕКЛЮЧЕНИЯ МЕСЯЦА НАЗАД
function prevMonth() {
    appData.calendar.currentMonth--;
    if (appData.calendar.currentMonth < 0) {
        appData.calendar.currentMonth = 11;
        appData.calendar.currentYear--;
    }
    generateCalendar();
}

// ФУНКЦИЯ ПЕРЕКЛЮЧЕНИЯ МЕСЯЦА ВПЕРЁД
function nextMonth() {
    appData.calendar.currentMonth++;
    if (appData.calendar.currentMonth > 11) {
        appData.calendar.currentMonth = 0;
        appData.calendar.currentYear++;
    }
    generateCalendar();
}

// ФУНКЦИЯ ПОКАЗА ДЕТАЛЕЙ ДНЯ
function showDayDetails(day, isPassed) {
    const dayNames = {
        ru: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
        kz: ['Жексенбі', 'Дүйсенбі', 'Сейсенбі', 'Сәрсенбі', 'Бейсенбі', 'Жұма', 'Сенбі'],
        en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    };
    
    const date = new Date(appData.calendar.currentYear, appData.calendar.currentMonth, day);
    const dayName = dayNames[appData.currentLanguage][date.getDay()];
    
    let message = '';
    if (isPassed) {
        message = {
            ru: `🎉 ${day} ${getMonthName(appData.calendar.currentMonth, appData.currentLanguage)} - урок пройден!\nВы получили +50 баллов и продлили серию дней.`,
            kz: `🎉 ${day} ${getMonthName(appData.calendar.currentMonth, appData.currentLanguage)} - сабақ өтілді!\nСіз +50 ұпай алдыңыз және күндер сериясын ұзарттыңыз.`,
            en: `🎉 ${day} ${getMonthName(appData.calendar.currentMonth, 'en')} - lesson completed!\nYou received +50 points and extended your day streak.`
        }[appData.currentLanguage];
    } else {
        message = {
            ru: `📅 ${day} ${getMonthName(appData.calendar.currentMonth, appData.currentLanguage)} - урок не пройден.\nНе упустите возможность получить бонусные очки!`,
            kz: `📅 ${day} ${getMonthName(appData.calendar.currentMonth, appData.currentLanguage)} - сабақ өтілмеді.\nБонус ұпайлар алу мүмкіндігін жіберіп алмаңыз!`,
            en: `📅 ${day} ${getMonthName(appData.calendar.currentMonth, 'en')} - lesson not completed.\nDon't miss the chance to earn bonus points!`
        }[appData.currentLanguage];
    }
    
    alert(`${dayName}, ${day} ${getMonthName(appData.calendar.currentMonth, appData.currentLanguage)}\n\n${message}`);
}

// ФУНКЦИЯ ПОЛУЧЕНИЯ НАЗВАНИЯ МЕСЯЦА
function getMonthName(monthIndex, lang) {
    const months = {
        ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
        kz: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
        en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    };
    return months[lang][monthIndex];
}

// ФУНКЦИЯ ЗАПУСКА УРОКА
function startLesson(lessonId) {
    const lesson = appData.lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    const lessonTitle = lesson.title[appData.currentLanguage];
    
    // Показываем сообщение о начале урока
    alert({
        ru: `🎯 Начинаем урок: "${lessonTitle}"\n\nГотовы учиться? Нажмите ОК для начала!`,
        kz: `🎯 Сабақты бастаймыз: "${lessonTitle}"\n\nОқуға дайынсыз ба? Бастау үшін OK басыңыз!`,
        en: `🎯 Starting lesson: "${lessonTitle}"\n\nReady to learn? Press OK to start!`
    }[appData.currentLanguage]);
    
    // Увеличиваем счетчик уроков
    appData.user.lessonsDone++;
    appData.user.totalPoints += 50;
    
    // Обновляем прогресс урока
    lesson.progress = Math.min(lesson.progress + 30, 100);
    
    // Добавляем день в календарь, если его там нет
    const today = new Date().getDate();
    if (!appData.calendar.passedDays.includes(today)) {
        appData.calendar.passedDays.push(today);
    }
    
    // Добавляем активность
    const newActivity = {
        id: appData.activities.length + 1,
        type: 'lesson',
        title: {
            ru: `Урок "${lessonTitle}" завершён`,
            kz: `"${lessonTitle}" сабағы аяқталды`,
            en: `Lesson "${lessonTitle}" completed`
        },
        time: 'Только что',
        points: '+50'
    };
    appData.activities.unshift(newActivity);
    
    // Обновляем интерфейс
    updateStats();
    updateHamster();
    loadLessons();
    loadActivity();
    generateCalendar();
    
    // Показываем сообщение об успехе
    setTimeout(() => {
        alert({
            ru: `🎉 Поздравляем!\nУрок "${lessonTitle}" успешно пройден!\n\n+50 баллов\nПрогресс: ${lesson.progress}%\n\nПродолжайте в том же духе!`,
            kz: `🎉 Құттықтаймыз!\n"${lessonTitle}" сабағы сәтті өтілді!\n\n+50 ұпай\nПрогресс: ${lesson.progress}%\n\nОсылай жалғастырыңыз!`,
            en: `🎉 Congratulations!\nLesson "${lessonTitle}" successfully completed!\n\n+50 points\nProgress: ${lesson.progress}%\n\nKeep up the good work!`
        }[appData.currentLanguage]);
    }, 500);
}

// ФУНКЦИЯ СЛУЧАЙНОГО УРОКА
function startRandomLesson() {
    const availableLessons = appData.lessons.filter(lesson => lesson.progress < 100);
    if (availableLessons.length === 0) {
        alert({
            ru: '🎊 Все уроки пройдены! Вы настоящий мастер корейского языка!',
            kz: '🎊 Барлық сабақтар өтілді! Сен шынымен де корей тілінің шеберісің!',
            en: '🎊 All lessons completed! You are a true Korean language master!'
        }[appData.currentLanguage]);
        return;
    }
    
    const randomIndex = Math.floor(Math.random() * availableLessons.length);
    const randomLesson = availableLessons[randomIndex];
    startLesson(randomLesson.id);
}

// ФУНКЦИЯ ПЕРЕКЛЮЧЕНИЯ УВЕДОМЛЕНИЙ
function toggleNotifications() {
    const btn = document.querySelector('.notification-btn');
    const icon = btn.querySelector('i');
    
    if (icon.classList.contains('fa-bell')) {
        icon.className = 'fas fa-bell-slash';
        alert({
            ru: '🔕 Уведомления отключены',
            kz: '🔕 Хабарландырулар өшірілді',
            en: '🔕 Notifications disabled'
        }[appData.currentLanguage]);
    } else {
        icon.className = 'fas fa-bell';
        alert({
            ru: '🔔 Уведомления включены',
            kz: '🔔 Хабарландырулар қосылды',
            en: '🔔 Notifications enabled'
        }[appData.currentLanguage]);
    }
}

// ФУНКЦИЯ ПЕРЕКЛЮЧЕНИЯ БОКОВОГО МЕНЮ (ДЛЯ МОБИЛЬНЫХ)
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    
    sidebar.classList.toggle('active');
    
    if (sidebar.classList.contains('active')) {
        menuToggle.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
}

// ОБРАБОТЧИКИ ДЛЯ ЗАКРЫТИЯ МЕНЮ ПРИ КЛИКЕ ВНЕ ЕГО
document.addEventListener('click', function(event) {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    
    if (window.innerWidth <= 1024 && 
        sidebar.classList.contains('active') && 
        !sidebar.contains(event.target) && 
        !menuToggle.contains(event.target)) {
        sidebar.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// ФУНКЦИЯ ДОБАВЛЕНИЯ НОВОЙ АКТИВНОСТИ (ДЛЯ ТЕСТИРОВАНИЯ)
function addTestActivity() {
    const activities = [
        {
            type: 'game',
            title: {
                ru: 'Новая мини-игра "Слова"',
                kz: 'Жаңа мини-ойын "Сөздер"',
                en: 'New mini-game "Words"'
            },
            points: '+25'
        },
        {
            type: 'streak',
            title: {
                ru: 'Новый рекорд серии!',
                kz: 'Серияның жаңа рекорды!',
                en: 'New streak record!'
            },
            points: '+75'
        }
    ];
    
    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    const newActivity = {
        id: appData.activities.length + 1,
        type: randomActivity.type,
        title: randomActivity.title,
        time: 'Только что',
        points: randomActivity.points
    };
    
    appData.activities.unshift(newActivity);
    appData.user.totalPoints += parseInt(randomActivity.points);
    
    updateStats();
    loadActivity();
    updateHamster();
    
    // Показываем уведомление
    alert(`🎮 ${randomActivity.title[appData.currentLanguage]}\n\n${randomActivity.points} баллов!`);
}

// ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
window.onload = function() {
    // Автоматическое обновление времени активности каждые 10 секунд (для демо)
    setInterval(() => {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        
        if (appData.activities.length > 0) {
            appData.activities[0].time = `Сегодня, ${hours}:${minutes}`;
            loadActivity();
        }
    }, 10000);
};

// ДОБАВЛЯЕМ КНОПКУ ДЛЯ ТЕСТИРОВАНИЯ (ТОЛЬКО ДЛЯ РАЗРАБОТКИ)
if (window.location.href.includes('localhost') || window.location.href.includes('127.0.0.1')) {
    const testBtn = document.createElement('button');
    testBtn.innerHTML = '🎮 Тест активность';
    testBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        padding: 10px 15px;
        background: var(--primary);
        color: white;
        border: none;
        border-radius: 10px;
        cursor: pointer;
        z-index: 1000;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    testBtn.onclick = addTestActivity;
    document.body.appendChild(testBtn);
}