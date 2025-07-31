import React from 'react';
import './Content.css';

const Content = () => {
    return (
        <div className="content-container">
            <header className="content-section">
                Свидетели Чистого Кода
            </header>

            <section className="content-section">
                <h1>Святой Роберт из Мартина (Saint Robert of Martin)</h1>
                <div className="list-title">Священные писания:</div>
                <ul>
                    <li>«Евангелие от SOLID»</li>
                    <li>«Книга DRY»</li>
                    <li>«Притчи о KISS»</li>
                </ul>
            </section>

            <section className="content-section">
                <h2>📖 Устройство вероучения</h2>
                <div className="list-title">Основные догматы (заповеди):</div>
                <ol>
                    <li>Да не будет у тебя зависимостей циклических, кроме как через абстракцию.</li>
                    <li>Имя твоей переменной да будет правдой: отражай её суть.</li>
                    <li>Не повторяй код, ибо повторение ведёт к дублированию боли.</li>
                    <li>Упрощай, и очистишь путь к пониманию.</li>
                    <li>Сокрытие данных — есть проявление смирения.</li>
                    <li>Тестом своим докажи, что истинен твой код.</li>
                    <li>И пусть функции твои делают одно, но делают это хорошо.</li>
                    <li>Ибо без логирования не познаешь ты Истину в ошибке.</li>
                    <li>Комментарии пишутся для братьев твоих, а не от лени.</li>
                    <li>Бойся богов Регресса и Долга Технического, да не падёт проект твой.</li>
                </ol>
            </section>

            <section className="content-section">
                <h3>🧙 Символика и иерархия</h3>
                <h3>Священные символы: {'{};, //, λ, <>, ='}</h3>
                <h3>Священные языки: Python или Haskell (в зависимости от секты)</h3>
                <div className="list-title">Главы ордена:</div>
                <ul>
                    <li>Архитектор-первосвященник (High Architect)</li>
                    <li>Наставник Кодревью (CodeReview Elder)</li>
                    <li>Дьякон Unit-теста</li>
                    <li>Искушённый в CI/CD</li>
                    <li>Пророк Инкапсуляции</li>
                </ul>
            </section>

            <section className="content-section">
                <h3>📅 Культовые праздники</h3>
                <ol>
                    <li>День Первого Коммита — 4 января (день создания Git)</li>
                    <li>Патч-пасха — день, когда баг наконец найден</li>
                    <li>Refactor Ramadhan — месяц очищения старого кода</li>
                    <li>SOLID-суббота — еженедельное очищение архитектуры</li>
                </ol>
            </section>

            <section className="content-section">
                <h3>🏛️ Обряды</h3>
                <p>Причастие через Pull Request</p>
                <p>Исповедь на CodeReview</p>
                <p>Крещение через Stack Overflow</p>
                <p className="mantra">Ежедневная мантра:</p>
                <blockquote>
                    "И да будет код мой читаем, тестируем, и прост — ныне и в девопс наш."
                </blockquote>
            </section>
            
            <section className="content-section">
                <h3>🧠 Этика и мораль</h3>
                 <p>Не навреди следующему разработчику.</p>
                 <p>Если можешь — упростить, упрости.</p>
                 <p>Если баг найден — не вини брата своего, а помоги ему.</p>
                 <p>Наследие кода — это наследие духа.</p>
            </section>

            <section className="content-section">
                <h3>🔥 Еретики и враги веры</h3>
                <p>Дивелоперы Спагетти</p>
                <p>Почитатели глобальных переменных</p>
                <p>Пророки "на прод и так сойдёт"</p>
                <p>Апостолы «Продакшн без тестов»</p>
            </section>

            <section className="content-section">
                <h3>🔮 Пророчества</h3>
                <blockquote>
                    "И придёт время, когда проект без документации восстанет и пожрёт своих создателей. Только те, кто держится Принципов, устоят."
                </blockquote>
            </section>
        </div>
    );
};

export default Content;