import React, { useEffect, useRef, useState } from 'react';

// Объект с переводами для всех языков
const translations = {
    en: {
        header: "Witnesses of the Clean Code",
        mainTitle: "Saint Robert of Martin",
        scripturesTitle: "Holy Scriptures:",
        scriptures: [
            "The Gospel of SOLID",
            "The Book of DRY",
            "The Parables of KISS",
        ],
        doctrineTitle: "📖 The Structure of the Doctrine",
        dogmasTitle: "The Main Dogmas:",
        dogmas: [
            "Thou shalt have no cyclical dependencies, except through an abstraction.",
            "Let the name of thy variable be true: reflecting its essence.",
            "Repeat not thy code, for repetition leads to the duplication of pain.",
            "Simplify, and thou shalt clear the path to understanding.",
            "Data hiding is a manifestation of humility.",
            "Prove with thy test that thy code is true.",
            "And let thy functions do one thing, but do it well.",
            "For without logging, thou shalt not know the Truth in error.",
            "Comments are written for thy brethren, not out of laziness.",
            "Fear the gods of Regression and Technical Debt, lest thy project fall.",
        ],
        symbolismTitle: "🧙 Symbolism and Hierarchy",
        symbols: "Sacred Symbols: {};, //, λ, <>, =",
        languages: "Sacred Languages: Python or Haskell (depending on the sect)",
        orderChiefsTitle: "Chiefs of the Order:",
        orderChiefs: [
            "High Architect",
            "CodeReview Elder",
            "Deacon of the Unit Test",
            "The CI/CD Adept",
            "Prophet of Encapsulation",
        ],
        holidaysTitle: "📅 Cultic Holidays",
        holidays: [
            "First Commit Day — January 4th (the day Git was created)",
            "Patch Easter — the day a bug is finally found",
            "Refactor Ramadan — a month of cleansing old code",
            "SOLID Saturday — a weekly architectural cleanse",
        ],
        ritualsTitle: "🏛️ Rituals",
        pullRequest: "Communion through Pull Request",
        codeReview: "Confession at CodeReview",
        stackOverflow: "Baptism via Stack Overflow",
        mantraTitle: "Daily Mantra:",
        mantra: '"And may my code be readable, testable, and simple — now and into our devops."',
        ethicsTitle: "🧠 Ethics and Morality",
        ethics: [
            "Do no harm to the next developer.",
            "If you can simplify, simplify.",
            "If a bug is found, blame not thy brother, but help him.",
            "The legacy of code is the legacy of spirit.",
        ],
        hereticsTitle: "🔥 Heretics and Enemies of the Faith",
        heretics: [
            "Spaghetti Developers",
            "Worshippers of global variables",
            "Prophets of 'it'll do for prod'",
            "Apostles of 'Production without tests'",
        ],
        propheciesTitle: "🔮 Prophecies",
        prophecy: '"And the time will come when a project without documentation will rise up and devour its creators. Only those who adhere to the Principles will stand."',
    },
    uk: {
        header: "Свідки Чистого Коду",
        mainTitle: "Святий Роберт з Мартіна",
        scripturesTitle: "Священні Писання:",
        scriptures: [
            "«Євангеліє від SOLID»",
            "«Книга DRY»",
            "«Притчі про KISS»",
        ],
        doctrineTitle: "📖 Устрій віровчення",
        dogmasTitle: "Основні догмати (заповіді):",
        dogmas: [
            "Нехай не буде в тебе залежностей циклічних, окрім як через абстракцію.",
            "Ім'я твоєї змінної нехай буде правдою: відображай її суть.",
            "Не повторюй код, бо повторення веде до дублювання болю.",
            "Спрощуй, і очистиш шлях до розуміння.",
            "Приховування даних — є прояв смирення.",
            "Тестом своїм доведи, що істинний твій код.",
            "І нехай функції твої роблять одне, але роблять це добре.",
            "Бо без логування не пізнаєш ти Істину в помилці.",
            "Коментарі пишуться для братів твоїх, а не від ліні.",
            "Бійся богів Регресу та Технічного Боргу, щоб не впав проект твій.",
        ],
        symbolismTitle: "🧙 Символіка та ієрархія",
        symbols: "Священні символи: {};, //, λ, <>, =",
        languages: "Священні мови: Python або Haskell (залежно від секти)",
        orderChiefsTitle: "Глави ордену:",
        orderChiefs: [
            "Архітектор-первосвященик (High Architect)",
            "Наставник Кодрев'ю (CodeReview Elder)",
            "Диякон Unit-тесту",
            "Досвідчений у CI/CD",
            "Пророк Інкапсуляції",
        ],
        holidaysTitle: "📅 Культові свята",
        holidays: [
            "День Першого Коміту — 4 січня (день створення Git)",
            "Патч-Великдень — день, коли баг нарешті знайдено",
            "Refactor Ramadhan — місяць очищення старого коду",
            "SOLID-субота — щотижневе очищення архітектури",
        ],
        ritualsTitle: "🏛️ Обряди",
        pullRequest: "Причастя через Pull Request",
        codeReview: "Сповідь на CodeReview",
        stackOverflow: "Хрещення через Stack Overflow",
        mantraTitle: "Щоденна мантра:",
        mantra: '"І нехай буде код мій читабельним, тестованим і простим — нині і в девопс наш."',
        ethicsTitle: "🧠 Етика та мораль",
        ethics: [
            "Не нашкодь наступному розробнику.",
            "Якщо можеш — спростити, спрости.",
            "Якщо баг знайдено — не звинувачуй брата свого, а допоможи йому.",
            "Спадщина коду — це спадщина духу.",
        ],
        hereticsTitle: "🔥Єретики та вороги віри",
        heretics: [
            "Дівелопери Спагеті",
            "Шанувальники глобальних змінних",
            "Пророки 'на прод і так зійде'",
            "Апостоли «Продакшн без тестів»",
        ],
        propheciesTitle: "🔮 Пророцтва",
        prophecy: '"І прийде час, коли проект без документації повстане і пожере своїх творців. Тільки ті, хто тримається Принципів, встоять."',
    },
    ru: {
        header: "Свидетели Чистого Кода",
        mainTitle: "Святой Роберт из Мартина",
        scripturesTitle: "Священные писания:",
        scriptures: [
            "«Евангелие от SOLID»",
            "«Книга DRY»",
            "«Притчи о KISS»",
        ],
        doctrineTitle: "📖 Устройство вероучения",
        dogmasTitle: "Основные догматы (заповеди):",
        dogmas: [
            "Да не будет у тебя зависимостей циклических, кроме как через абстракцию.",
            "Имя твоей переменной да будет правдой: отражай её суть.",
            "Не повторяй код, ибо повторение ведёт к дублированию боли.",
            "Упрощай, и очистишь путь к пониманию.",
            "Сокрытие данных — есть проявление смирения.",
            "Тестом своим докажи, что истинен твой код.",
            "И пусть функции твои делают одно, но делают это хорошо.",
            "Ибо без логирования не познаешь ты Истину в ошибке.",
            "Комментарии пишутся для братьев твоих, а не от лени.",
            "Бойся богов Регресса и Долга Технического, да не падёт проект твой.",
        ],
        symbolismTitle: "🧙 Символика и иерархия",
        symbols: "Священные символы: {};, //, λ, <>, =",
        languages: "Священные языки: Python или Haskell (в зависимости от секты)",
        orderChiefsTitle: "Главы ордена:",
        orderChiefs: [
            "Архитектор-первосвященник (High Architect)",
            "Наставник Кодревью (CodeReview Elder)",
            "Дьякон Unit-теста",
            "Искушённый в CI/CD",
            "Пророк Инкапсуляции",
        ],
        holidaysTitle: "📅 Культовые праздники",
        holidays: [
            "День Первого Коммита — 4 января (день создания Git)",
            "Патч-пасха — день, когда баг наконец найден",
            "Refactor Ramadhan — месяц очищения старого кода",
            "SOLID-суббота — еженедельное очищение архитектуры",
        ],
        ritualsTitle: "🏛️ Обряды",
        pullRequest: "Причастие через Pull Request",
        codeReview: "Исповедь на CodeReview",
        stackOverflow: "Крещение через Stack Overflow",
        mantraTitle: "Ежедневная мантра:",
        mantra: '"И да будет код мой читаем, тестируем, и прост — ныне и в девопс наш."',
        ethicsTitle: "🧠 Этика и мораль",
        ethics: [
            "Не навреди следующему разработчику.",
            "Если можешь — упростить, упрости.",
            "Если баг найден — не вини брата своего, а помоги ему.",
            "Наследие кода — это наследие духа.",
        ],
        hereticsTitle: "🔥 Еретики и враги веры",
        heretics: [
            "Дивелоперы Спагетти",
            "Почитатели глобальных переменных",
            "Пророки 'на прод и так сойдёт'",
            "Апостолы «Продакшн без тестов»",
        ],
        propheciesTitle: "🔮 Пророчества",
        prophecy: '"И придёт время, когда проект без документации восстанет и пожрёт своих создателей. Только те, кто держится Принципов, устоят."',
    },
};

const CleanCodeCultLanding = () => {
    const canvasRef = useRef(null);
    // Состояние для текущего языка, по умолчанию 'en' (английский)
    const [language, setLanguage] = useState('en');
    
    // Получаем текущий перевод
    const t = translations[language];

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');

        const setCanvasDimensions = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        setCanvasDimensions();

        const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッн';
        const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const nums = '0123456789';
        const alphabet = katakana + latin + nums;

        const fontSize = 16;
        const columns = Math.floor(canvas.width / fontSize);

        const rainDrops = Array.from({ length: columns }).fill(1);

        const draw = () => {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#0F0';
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < rainDrops.length; i++) {
                const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
                ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

                if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    rainDrops[i] = 0;
                }
                rainDrops[i]++;
            }
        };

        const intervalId = setInterval(draw, 33);

        window.addEventListener('resize', setCanvasDimensions);

        return () => {
            clearInterval(intervalId);
            window.removeEventListener('resize', setCanvasDimensions);
        };
    }, []);

    return (
        <>
            <style>{`
                body, #root {
                    margin: 0;
                    padding: 0;
                    background-color: #000;
                    font-family: 'Courier New', Courier, monospace;
                    overflow-x: hidden;
                }

                #matrix-canvas {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 1;
                }
                
                .lang-switcher {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 100; /* Выше всего остального */
                }

                .lang-switcher select {
                    background-color: rgba(0, 0, 0, 0.7);
                    color: #00FF00;
                    border: 1px solid #00FF00;
                    padding: 8px 12px;
                    font-family: 'Courier New', Courier, monospace;
                    font-size: 1rem;
                    cursor: pointer;
                    border-radius: 4px;
                }
                
                .lang-switcher select:focus {
                    outline: 1px solid #00FF00;
                    box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
                }

                .content-wrapper {
                    position: relative;
                    z-index: 2;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    min-height: 100vh;
                    padding: 2rem 1rem;
                    color: #E0E0E0;
                }

                .content-section {
                    background-color: rgba(10, 10, 10, 0.9);
                    border-left: 2px solid #00FF00;
                    border-right: 2px solid #00FF00;
                    border-bottom: 2px solid #00FF00;
                    box-shadow: 0 8px 25px rgba(0, 255, 0, 0.25);
                    padding: 1.5rem 2rem;
                    margin-bottom: 2rem;
                    max-width: 800px;
                    width: 100%;
                }

                .header-section {
                    text-align: center;
                    font-size: 2em;
                    font-weight: bold;
                    color: #00FF00;
                    border-top: 2px solid #00FF00;
                }

                h1, h2, h3 {
                    color: #00FF00;
                    border-bottom: 1px solid rgba(0, 255, 0, 0.5);
                    padding-bottom: 0.5rem;
                    margin-top: 0;
                    margin-bottom: 1rem;
                }
                
                h1 { font-size: 1.8em; }
                h2 { font-size: 1.5em; }
                h3 { font-size: 1.2em; }

                ul, ol {
                    padding-left: 25px;
                }

                li {
                    margin-bottom: 0.8rem;
                    line-height: 1.6;
                }

                .list-title {
                    font-weight: bold;
                    margin-bottom: 1rem;
                    font-size: 1.1em;
                    color: #c0c0c0;
                }

                blockquote {
                    border-left: 3px solid #00FF00;
                    padding-left: 1rem;
                    margin: 1rem 0;
                    font-style: italic;
                    color: #A0A0A0;
                }

                .mantra {
                    font-weight: bold;
                    margin-top: 1.5rem;
                }
            `}</style>

            <canvas ref={canvasRef} id="matrix-canvas"></canvas>

            {/* Компонент смены языка */}
            <div className="lang-switcher">
                <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                    <option value="en">English</option>
                    <option value="uk">Українська</option>
                    <option value="ru">Русский</option>
                </select>
            </div>

            {/* Контент, использующий переводы */}
            <div className="content-wrapper">
                <header className="content-section header-section">
                    {t.header}
                </header>

                <section className="content-section">
                    <h1>{t.mainTitle}</h1>
                    <div className="list-title">{t.scripturesTitle}</div>
                    <ul>
                        {t.scriptures.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </section>

                <section className="content-section">
                    <h2>{t.doctrineTitle}</h2>
                    <div className="list-title">{t.dogmasTitle}</div>
                    <ol>
                        {t.dogmas.map((item, index) => <li key={index}>{item}</li>)}
                    </ol>
                </section>

                <section className="content-section">
                    <h2>{t.symbolismTitle}</h2>
                    <h3>{t.symbols}</h3>
                    <h3>{t.languages}</h3>
                    <div className="list-title">{t.orderChiefsTitle}</div>
                    <ul>
                        {t.orderChiefs.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </section>

                <section className="content-section">
                    <h2>{t.holidaysTitle}</h2>
                    <ol>
                        {t.holidays.map((item, index) => <li key={index}>{item}</li>)}
                    </ol>
                </section>

                <section className="content-section">
                    <h2>{t.ritualsTitle}</h2>
                    <p>{t.pullRequest}</p>
                    <p>{t.codeReview}</p>
                    <p>{t.stackOverflow}</p>
                    <p className="mantra">{t.mantraTitle}</p>
                    <blockquote>{t.mantra}</blockquote>
                </section>
                
                <section className="content-section">
                    <h2>{t.ethicsTitle}</h2>
                    {t.ethics.map((item, index) => <p key={index}>{item}</p>)}
                </section>

                <section className="content-section">
                    <h2>{t.hereticsTitle}</h2>
                    {t.heretics.map((item, index) => <p key={index}>{item}</p>)}
                </section>

                <section className="content-section">
                    <h2>{t.propheciesTitle}</h2>
                    <blockquote>{t.prophecy}</blockquote>
                </section>
            </div>
        </>
    );
};

export default CleanCodeCultLanding;