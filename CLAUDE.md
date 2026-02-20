CLAUDE.md
Этот файл содержит инструкции для Claude Code (claude.ai/code) при работе с кодом в данном репозитории.

Команды
npm run dev      # Сервер разработки: http://localhost:5173
npm run build    # Продакшен-сборка → папка dist/
npm run preview  # Локальный предпросмотр продакшен-сборки

Альтернатива через Docker:
docker-compose up  # Запуск через nginx на http://localhost:8080
Тестовый раннер и линтер не настроены.

Архитектура
React 18 SPA для проекта «Origin Trace Coffee» (溯源咖啡) — e-commerce сайт по продаже specialty кофе.

Стек: React 18 + React Router 7 + Vite + Tailwind CSS (без Redux/Zustand).

Точка входа:
index.html → src/main.jsx → src/App.jsx (маршруты + провайдеры контекста).

Управление состоянием
Два React Context оборачивают всё приложение:
- CartContext (src/contexts/CartContext.jsx)
Хранит товары в корзине, состояние оформления заказа (корзина → оформление → успех), историю заказов.
Сохраняется через useLocalStorage.
- LanguageContext (src/contexts/LanguageContext.jsx)
Хранит выбранный язык (zh / ru / en), предоставляет функцию перевода t().
Предпочтение сохраняется в localStorage.

Данные
Весь контент находится в src/data/translations.js — это большой статический объект, содержащий:
- UI-строки на 3 языках
- данные о происхождении кофе (3)
- товары (9)
- этапы обжарки (4)
- статьи журнала (2)
API или база данных отсутствуют.

Пользовательские хуки
- useLocalStorage(key, initialValue) — обёртка над localStorage с использованием React state
- useScrollReveal(ref, options) — анимации при прокрутке на основе IntersectionObserver
- useDocumentTitle(title) — обновляет document.title

Стилизация
Используется Tailwind CSS с кастомной палитрой в earth-tone стиле, заданной в tailwind.config.js:
- paper (#f5f0e6)
- soil (#2c2416)
- baked (#a67c52)
- moss (#2d4a3e)
CSS-переменные для темизации заданы в src/index.css.

Сложные взаимодействия компонентов (панель корзины, вкладки происхождения) реализованы через кастомные CSS-классы совместно с Tailwind-утилитами.

Маршрутизация
/               → MainPage (главная: hero + ключевые секции)
/shop           → AllProductsPage (фильтрация/сортировка товаров)
/shop/:id       → ProductDetailPage
/journal        → JournalPage
/journal/:slug  → JournalPostPage
/subscribe      → SubscribePage
*               → NotFoundPage