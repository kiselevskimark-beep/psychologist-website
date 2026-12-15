# Сайт Валерии (EN / RU)

Статический сайт: без сервера, базы данных и сборки. Для просмотра у себя: `python3 -m http.server` в папке сайта и открыть `http://localhost:8000` (при двойном щелчке по `index.html` браузер может не загрузить шрифты).

## Что где менять
| Задача | Файл |
|---|---|
| Тексты | `content/en.js`, `content/ru.js` |
| Фото (`hero`, `about`, `contact`) | положить в `assets/images/`, путь вписать в `photos` в `content/config.js` |
| Скрыть «Материалы» или «Отзывы» | `content/config.js` → `sections` |
| Добавить продукт или отзыв | `content/config.js` → `products`, `testimonials` (пример в комментарии) |
| Дипломы и сертификаты | `content/config.js` → `diplomas`, `certificates` |
| Форма, email, соцсети, онлайн-запись | `content/config.js` → `formEndpoint`, `contactEmail`, `social`, `bookingUrl` |
| Личная история | `about.story` в `en.js` и `ru.js` |
| Юридические тексты | `footer.pages[].body` в `en.js` и `ru.js`; значения полей можно написать прямо в `body` и очистить `fields` |
| Будущая услуга «профессиональный образ» | `work.individual.career.future.visible: true` |

После правок выполните `node tools/build.js` (нужен Node.js). Посетители увидят изменения и без этого,
но команда обновляет копию текста для поисковиков в `index.html`. Сам `index.html` вручную не редактируйте.

Фото перед загрузкой: `python3 tools/optimize_images.py фото.jpg`.

## Публикация и домен
1. Загрузите всю папку на любой статический хостинг (Netlify, Cloudflare Pages, OVH и т. п.).
2. Подключите домен в панели хостинга.
3. Впишите адрес в `siteUrl` и выполните `node tools/build.js`: появятся canonical и `sitemap.xml`.

## Форма
Пока `formEndpoint` пуст, форма проверяет поля и честно сообщает, что сообщение не отправлено.
Подойдёт сервис, принимающий JSON методом POST (например, Formspree). После подключения
отправьте тестовую заявку и укажите сервис в Privacy Policy.

## Будущие подключения
- Платежи: ссылка на платёжную страницу в `buyUrl` продукта.
- Онлайн-запись: адрес сервиса записи в `bookingUrl`.

## Адрес на русском
`ваш-сайт/?lang=ru` открывает сразу русскую версию. Без него первое посещение всегда на английском.

Шрифты Literata и Manrope лежат локально (лицензии SIL OFL в `assets/fonts/`).
