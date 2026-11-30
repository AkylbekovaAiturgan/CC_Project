# Разбор кода: Конвертер валют

Подробное описание каждого файла проекта: что делает каждая строка HTML, каждое правило CSS и каждая функция JavaScript.

**Содержание**

1. [Как файлы связаны между собой](#1-как-файлы-связаны-между-собой)
2. [index.html](#2-indexhtml)
3. [style.css](#3-stylecss)
4. [script.js](#4-scriptjs)
5. [Путь данных: что происходит при вводе](#5-путь-данных-что-происходит-при-вводе)
6. [Словарь терминов](#6-словарь-терминов)

---

## 1. Как файлы связаны между собой

```
index.html  ──подключает──▶  style.css   (как это выглядит)
     │
     └─────подключает──▶  script.js    (как это работает)
```

- `index.html` описывает, **что** есть на странице: поля, списки, кнопку, надписи.
- `style.css` описывает, **как** это выглядит: цвета, размеры, отступы.
- `script.js` описывает, **как** это работает: берёт курсы из API, считает и меняет надписи на странице.

Связь между HTML и JavaScript держится на атрибутах `id`. В HTML у элемента есть `id="amount"`, а в JS он находится по этому имени.

---

## 2. index.html

### 2.1. Начало документа

```html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Конвертер валют</title>
```

| Строка | Что делает |
|---|---|
| `<!DOCTYPE html>` | Сообщает браузеру, что это документ HTML5. Без неё браузер может включить режим совместимости со старыми страницами |
| `<html lang="ru">` | Корневой элемент. `lang="ru"` указывает язык страницы: это помогает скринридерам и переводчикам |
| `<head>` | Служебная часть: сюда идёт всё, что не показывается на странице |
| `<meta charset="UTF-8">` | Кодировка файла. Благодаря ей русские буквы читаются правильно |
| `<meta name="viewport" ...>` | Нужна для телефонов. `width=device-width` берёт ширину экрана устройства, `initial-scale=1` отключает автоматическое уменьшение страницы |
| `<title>` | Название во вкладке браузера |

### 2.2. Подключение шрифта и стилей

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
```

| Строка | Что делает |
|---|---|
| первая `preconnect` | Заранее открывает соединение с сервером, где лежит CSS шрифта, чтобы шрифт загрузился быстрее |
| вторая `preconnect` | То же для сервера, где лежат файлы шрифта. `crossorigin` нужен, потому что шрифты грузятся в особом режиме |
| `link ... css2?family=Inter...` | Подключает шрифт Inter с начертаниями 400 (обычный), 500, 600, 700 (жирный). `display=swap` показывает системный шрифт, пока Inter не загрузился |
| `link rel="stylesheet" href="style.css"` | Подключает наш файл со стилями |

### 2.3. Карточка и заголовок

```html
<body>
  <main class="card">
    <h1 class="title"><span class="title__icon" aria-hidden="true">💱</span> Конвертер валют</h1>
```

| Строка | Что делает |
|---|---|
| `<body>` | Всё, что видно на странице |
| `<main class="card">` | Главный контент страницы. Класс `card` оформляет его как белую карточку. Тег `main` подсказывает скринридерам, где основное содержимое |
| `<h1 class="title">` | Заголовок первого уровня, на странице он один |
| `<span class="title__icon">` | Обёртка для иконки, чтобы оформить её отдельно от текста |
| `aria-hidden="true"` | Скринридер пропускает иконку: она декоративная |
| `💱` | Эмодзи обмена валют |

### 2.4. Поле «Сумма» и выбор исходной валюты

```html
<label class="label" for="amount">Сумма</label>
<div class="row">
  <input class="field" id="amount" type="number" value="1" min="0" step="any" inputmode="decimal">
  <select class="select" id="from" aria-label="Из валюты"></select>
</div>
```

| Элемент и атрибут | Что делает |
|---|---|
| `<label for="amount">` | Подпись к полю. Атрибут `for` связывает её с элементом, у которого `id="amount"`. Клик по подписи ставит курсор в поле |
| `<div class="row">` | Контейнер, который ставит поле и список в одну строку |
| `type="number"` | Поле принимает только числа и показывает стрелки вверх-вниз |
| `id="amount"` | Имя, по которому JS находит это поле |
| `value="1"` | Начальное значение: 1 |
| `min="0"` | Нельзя вводить отрицательные числа стрелками |
| `step="any"` | Разрешает любые дробные значения. Без этого браузер принимал бы только целые |
| `inputmode="decimal"` | На телефоне открывает клавиатуру с цифрами и десятичным разделителем |
| `<select id="from">` | Выпадающий список. Он пустой: варианты добавляет JS (функция `fillSelects`) |
| `aria-label="Из валюты"` | Название списка для скринридеров, так как видимой подписи у него нет |

### 2.5. Кнопка обмена

```html
<button class="swap" id="swap" type="button" aria-label="Поменять валюты местами">
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 4v16M3 16l4 4 4-4"/>
    <path d="M17 20V4M13 8l4-4 4 4"/>
  </svg>
</button>
```

| Элемент и атрибут | Что делает |
|---|---|
| `<button type="button">` | Обычная кнопка. `type="button"` нужен, чтобы она не пыталась отправить форму |
| `aria-label` | У кнопки нет текста, только картинка, поэтому название задано отдельно |
| `<svg>` | Векторная иконка, которая не теряет чёткость при любом размере |
| `viewBox="0 0 24 24"` | Внутренняя система координат иконки: квадрат 24 на 24 |
| `width="26" height="26"` | Размер на странице |
| `fill="none"` | Внутри фигур нет заливки: рисуем только линии |
| `stroke="currentColor"` | Цвет линий берётся из CSS-свойства `color` кнопки (белый) |
| `stroke-width="1.8"` | Толщина линии |
| `stroke-linecap="round"`, `stroke-linejoin="round"` | Скруглённые концы и углы линий |
| первый `<path>` | Стрелка вниз. `M7 4` — начать в точке (7, 4); `v16` — линия вниз на 16; `M3 16` — перейти в (3, 16); `l4 4` — линия на (+4, +4); `4-4` — линия на (+4, −4). Получается ножка и наконечник |
| второй `<path>` | Стрелка вверх: `M17 20` — начало; `V4` — линия вверх до y = 4; `M13 8`, `l4-4`, `4 4` — наконечник |

### 2.6. Поле «Результат» и целевая валюта

```html
<label class="label" for="result">Результат</label>
<div class="row">
  <input class="field" id="result" type="number" min="0" step="any" inputmode="decimal">
  <select class="select" id="to" aria-label="В валюту"></select>
</div>
```

Устроено так же, как блок «Сумма», но у поля нет `value`: результат подставляет JS. Список `to` выбирает валюту, в которую конвертируем.

### 2.7. Блок с итогом

```html
<section class="summary" aria-live="polite">
  <div class="summary__value" id="summaryValue">—</div>
  <div class="summary__text" id="summaryText">&nbsp;</div>
</section>
```

| Элемент | Что делает |
|---|---|
| `<section class="summary">` | Серый блок с итогом |
| `aria-live="polite"` | Когда содержимое меняется, скринридер озвучивает новое значение, не перебивая текущую речь |
| `#summaryValue` | Крупная синяя цифра. Пока курсов нет, показывается «—» |
| `#summaryText` | Подпись вида «1 USD = 0,86 EUR». `&nbsp;` — неразрывный пробел, он держит высоту строки, пока текста нет |

### 2.8. Нижние надписи и подключение скрипта

```html
<p class="rate" id="rate">Загрузка курса…</p>
<p class="updated" id="updated"></p>
</main>

<script src="script.js"></script>
</body>
</html>
```

| Строка | Что делает |
|---|---|
| `#rate` | Строка «Курс: 1 USD = 0.8630 EUR». Пока курсы грузятся, показывает «Загрузка курса…», а при ошибке выводит сообщение |
| `#updated` | Дата и время последнего обновления курсов |
| `<script src="script.js">` | Подключает JavaScript. Он стоит в самом конце `body`, чтобы к моменту запуска все элементы уже существовали и находились по `id` |

---

## 3. style.css

### 3.1. Переменные

```css
:root {
  --accent: #8080ff;
  --blue: #4f80ff;
  --text: #555;
  --muted: #8a8a8a;
  --border: #cfcfcf;
  --panel: #f0f0f0;
}
```

`:root` — это корень документа. Свойства с `--` — **CSS-переменные**: цвет записывается один раз, а дальше используется как `var(--accent)`. Чтобы сменить цвет по всему сайту, достаточно поправить одну строку.

| Переменная | Где используется |
|---|---|
| `--accent` | Кнопка обмена, рамка поля в фокусе |
| `--blue` | Крупная цифра результата |
| `--text` | Заголовок, подписи, основной цвет текста |
| `--muted` | Серые мелкие надписи |
| `--border` | Рамка полей |
| `--panel` | Фон серого блока с итогом |

### 3.2. Общие правила

```css
*, *::before, *::after { box-sizing: border-box; }
html, body { height: 100%; margin: 0; }
```

- `*, *::before, *::after` — все элементы и их псевдоэлементы.
- `box-sizing: border-box` — указанная ширина и высота включают в себя отступы и рамку. Без этого поле шириной 100% с отступами вылезало бы за границы.
- `height: 100%` — страница занимает всю высоту окна, это нужно для центрирования карточки.
- `margin: 0` — убирает стандартный отступ браузера.

### 3.3. Фон страницы

```css
body {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  background: linear-gradient(135deg, #9aa0ff 0%, #8a7fdc 45%, #7b54b4 100%);
  background-attachment: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: var(--text);
}
```

| Свойство | Что делает |
|---|---|
| `font-family` | Список шрифтов по приоритету. Если Inter не загрузился, берётся системный: San Francisco на Apple, Segoe UI на Windows, Roboto на Android, потом Arial |
| `background: linear-gradient(135deg, ...)` | Линейный градиент по диагонали (угол 135°). Цвета: светло-фиолетовый в начале, средний на 45%, тёмно-фиолетовый в конце |
| `background-attachment: fixed` | Градиент не сдвигается при прокрутке |
| `display: flex` | Включает гибкую раскладку для центрирования |
| `align-items: center` | Центрирует карточку по вертикали |
| `justify-content: center` | Центрирует карточку по горизонтали |
| `padding: 24px` | Отступ от краёв экрана, чтобы на телефоне карточка не прилипала к краю |
| `color: var(--text)` | Цвет текста по умолчанию |

### 3.4. Карточка

```css
.card {
  width: 100%;
  max-width: 498px;
  background: #fff;
  border-radius: 28px;
  padding: 24px 38px 28px;
}
```

- `width: 100%` вместе с `max-width: 498px`: на большом экране карточка шириной 498 px, на маленьком сжимается по ширине экрана.
- `border-radius: 28px` — скругление углов.
- `padding: 24px 38px 28px` — отступы внутри: сверху 24, слева и справа 38, снизу 28.

### 3.5. Заголовок

```css
.title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 0 0 22px;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text);
}
.title__icon { font-size: 26px; filter: grayscale(1); opacity: .8; }
```

| Свойство | Что делает |
|---|---|
| `display: flex`, `align-items`, `justify-content: center` | Иконка и текст стоят в одну строку по центру |
| `gap: 10px` | Расстояние между иконкой и текстом |
| `margin: 0 0 22px` | Отступ только снизу (сверху, справа и слева 0). У заголовка по умолчанию есть свои отступы, поэтому их нужно сбросить |
| `font-size: 30px`, `font-weight: 600` | Размер и полужирное начертание |
| `letter-spacing: -0.01em` | Чуть сближает буквы: крупный текст так выглядит аккуратнее |
| `.title__icon` | `grayscale(1)` делает цветной эмодзи серым, `opacity: .8` слегка осветляет его |

### 3.6. Подписи и строки

```css
.label {
  display: block;
  margin: 0 0 8px 5px;
  font-size: 17px;
  font-weight: 500;
  color: var(--text);
}

.row {
  display: grid;
  grid-template-columns: 1fr 112px;
  gap: 20px;
}
```

- `.label`: `display: block` делает подпись отдельной строкой; отступ снизу 8 px, слева 5 px выравнивает её с текстом в поле.
- `.row`: сетка из двух колонок. `1fr 112px` — вторая колонка (список) ровно 112 px, а первая (поле) забирает всё оставшееся место. `gap: 20px` — промежуток между ними.

### 3.7. Поле ввода

```css
.field {
  width: 100%;
  height: 54px;
  padding: 0 18px 0 22px;
  font: 500 20px/1 "Inter", sans-serif;
  color: #000;
  background: #fff;
  border: 2px solid var(--border);
  border-radius: 14px;
  outline: none;
  transition: border-color .15s, box-shadow .15s;
}
.field:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 4px rgba(128, 128, 255, .18);
}
```

| Свойство | Что делает |
|---|---|
| `width: 100%` | Поле занимает всю свою колонку |
| `height: 54px` | Фиксированная высота |
| `padding: 0 18px 0 22px` | Отступ слева 22 (текст не прилипает к рамке), справа 18 (место для стрелок) |
| `font: 500 20px/1 "Inter", sans-serif` | Сокращённая запись: начертание 500, размер 20 px, высота строки 1 |
| `border: 2px solid var(--border)` | Серая рамка 2 px |
| `border-radius: 14px` | Скругление |
| `outline: none` | Убирает стандартную синюю обводку браузера. Вместо неё сделан свой стиль в `:focus` |
| `transition` | Цвет рамки и тень меняются плавно за 0,15 секунды |
| `:focus` | Когда в поле стоит курсор: рамка становится фиолетовой, вокруг появляется мягкая светлая тень. `box-shadow: 0 0 0 4px` — тень без смещения и размытия толщиной 4 px, то есть кольцо. `rgba(..., .18)` — цвет с прозрачностью 18% |

### 3.8. Список валют

```css
.select {
  width: 100%;
  height: 54px;
  padding: 0 34px 0 14px;
  font: 500 20px/1 "Inter", sans-serif;
  color: #000;
  border: 0;
  border-radius: 14px;
  outline: none;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  background-color: #ddd;
  background-image:
    url("data:image/svg+xml,...стрелки..."),
    linear-gradient(180deg, #d6d6d6 0%, #efefef 100%);
  background-repeat: no-repeat;
  background-position: right 14px center, 0 0;
  background-size: 12px 18px, 100% 100%;
  transition: box-shadow .15s;
}
.select:focus-visible { box-shadow: 0 0 0 4px rgba(128, 128, 255, .3); }
```

| Свойство | Что делает |
|---|---|
| `padding: 0 34px 0 14px` | Справа оставлено 34 px под стрелки, чтобы код валюты не наезжал на них |
| `border: 0` | У списка нет рамки |
| `cursor: pointer` | Курсор-«рука» при наведении |
| `appearance: none`, `-webkit-appearance: none` | Отключает стандартный вид списка в браузере. Это нужно, чтобы выглядел одинаково везде. Вторая запись для Safari и старых версий Chrome |
| `background-color: #ddd` | Запасной цвет, пока градиент не нарисован |
| `background-image` | Две картинки фона, перечисленные через запятую. Первая **выше**: стрелки (SVG прямо в CSS), вторая **ниже**: серый градиент сверху вниз от `#d6d6d6` до `#efefef` |
| `background-repeat: no-repeat` | Картинки не повторяются |
| `background-position` | Для каждой картинки своя позиция: стрелки справа с отступом 14 px по центру высоты, градиент с левого верхнего угла |
| `background-size` | Стрелки 12 на 18 px, градиент на всю площадь списка |
| `:focus-visible` | Фиолетовое кольцо появляется только при навигации с клавиатуры, а не при клике мышью |

Внутри SVG-стрелок записан путь `M6 0L11 7H1zM6 18L1 11h10z`: это два треугольника, один смотрит вверх, второй вниз, и закрашены они чёрным (`%23000` — закодированный `#000`).

### 3.9. Кнопка обмена

```css
.swap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  margin: 26px auto 14px;
  padding: 0;
  color: #fff;
  background: var(--accent);
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  transition: transform .3s ease, filter .15s;
}
.swap:hover { filter: brightness(1.06); }
.swap:active { transform: rotate(180deg); }
.swap:focus-visible { outline: 3px solid rgba(128, 128, 255, .45); outline-offset: 3px; }
```

| Свойство | Что делает |
|---|---|
| `display: flex` + центрирование | Иконка стоит ровно по центру кнопки |
| `width`, `height: 52px`, `border-radius: 50%` | Квадрат со скруглением 50% превращается в круг |
| `margin: 26px auto 14px` | Сверху 26, снизу 14; `auto` по бокам центрирует кнопку по горизонтали |
| `color: #fff` | Белый цвет иконки (она берёт его через `currentColor`) |
| `:hover` | При наведении кнопка становится на 6% ярче |
| `:active` | В момент нажатия кнопка поворачивается на 180°. Благодаря `transition` поворот плавный |
| `:focus-visible` | Обводка вокруг кнопки при навигации клавишей Tab. `outline-offset: 3px` отодвигает её от края |

### 3.10. Блок с итогом

```css
.summary {
  margin-top: 30px;
  padding: 18px 16px 20px;
  text-align: center;
  background: var(--panel);
  border-radius: 24px;
}
.summary__value {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--blue);
  overflow-wrap: anywhere;
}
.summary__text { margin-top: 4px; font-size: 15px; color: var(--muted); }
```

- `.summary` — серая плашка по центру, со скруглением 24 px и отступом 30 px от полей выше.
- `.summary__value` — крупная жирная синяя цифра. `overflow-wrap: anywhere` разрешает переносить очень длинное число на новую строку, чтобы оно не вылезало за блок.
- `.summary__text` — мелкая серая подпись под цифрой.

### 3.11. Нижние надписи

```css
.rate { margin: 16px 0 0; text-align: center; font-size: 15px; color: var(--muted); }
.updated { margin: 6px 0 0; text-align: center; font-size: 12.5px; color: #999; }
.rate.is-error { color: #d9534f; }
```

- `.rate` и `.updated` — две мелкие серые строки по центру. Отступ сверху 16 и 6 px.
- `.rate.is-error` — запись через точку без пробела означает «элемент с классом `rate` **и** классом `is-error`». Класс добавляет JS при ошибке, и текст становится красным.

### 3.12. Адаптивность

```css
@media (max-width: 480px) {
  .card { padding: 22px 20px 24px; border-radius: 24px; }
  .title { font-size: 25px; }
  .row { grid-template-columns: 1fr 104px; gap: 12px; }
  .summary__value { font-size: 28px; }
}
```

`@media (max-width: 480px)` — правила внутри действуют только на экранах шириной до 480 px, то есть на телефонах. Уменьшаются отступы карточки, заголовок, колонка списка (104 px) и промежуток между колонками (12 px), а также размер крупной цифры.

---

## 4. script.js

### 4.1. Обёртка и строгий режим

```js
(() => {
  "use strict";
  ...
})();
```

- `(() => { ... })();` — **самовызывающаяся функция**. Она создаётся и сразу запускается. Все переменные внутри остаются локальными и не загрязняют глобальное пространство страницы.
- `"use strict"` — строгий режим: JavaScript запрещает некоторые небезопасные конструкции и сообщает об очевидных ошибках, например об использовании необъявленной переменной.

### 4.2. Константы

```js
const API_URL = "https://open.er-api.com/v6/latest/USD";
const CACHE_KEY = "currency-converter:rates";
const CACHE_TTL = 60 * 60 * 1000; // 1 час

const CURRENCIES = [
  "USD", "EUR", "GBP", "JPY", "CNY", "CHF", "CAD", "AUD", "NZD", "RUB",
  "KGS", "KZT", "UZS", "TRY", "AED", "INR", "KRW", "PLN", "SEK", "NOK",
];
```

| Имя | Что означает |
|---|---|
| `API_URL` | Адрес, по которому запрашиваются курсы. `latest` — последние курсы, `USD` — базовая валюта |
| `CACHE_KEY` | Название, под которым курсы хранятся в `localStorage` |
| `CACHE_TTL` | Время жизни сохранённых курсов в миллисекундах: 60 минут × 60 секунд × 1000 = 3 600 000 |
| `CURRENCIES` | Список кодов валют для выпадающих списков |

`const` — переменная, которую нельзя переприсвоить.

### 4.3. Поиск элементов

```js
const $ = (id) => document.getElementById(id);
const el = {
  amount: $("amount"), result: $("result"),
  from: $("from"), to: $("to"), swap: $("swap"),
  summaryValue: $("summaryValue"), summaryText: $("summaryText"),
  rate: $("rate"), updated: $("updated"),
};
```

- `$` — короткое имя для `document.getElementById`, чтобы не писать длинную команду каждый раз. Принимает `id` и возвращает элемент страницы.
- `el` — объект, в котором собраны все нужные элементы. Дальше в коде пишем `el.amount` вместо повторного поиска по странице.

### 4.4. Состояние

```js
const state = { rates: null, updatedAt: null };
```

Объект, в котором хранятся данные приложения:
- `rates` — курсы валют к доллару (пока `null`, потому что не загружены);
- `updatedAt` — время обновления курсов в миллисекундах.

### 4.5. Форматирование чисел

```js
const nf = (n, min = 2, max = 2) =>
  new Intl.NumberFormat("ru-RU", { minimumFractionDigits: min, maximumFractionDigits: max }).format(n);

const digitsFor = (n) => (n !== 0 && Math.abs(n) < 0.01 ? 6 : 2);
const toInputValue = (n) => String(Number(n.toFixed(digitsFor(n))));
```

**`nf(n, min, max)`** — красивая запись числа для показа на странице.
- `Intl.NumberFormat("ru-RU", ...)` — встроенный в браузер форматировщик с правилами русского языка: десятичная запятая и пробелы между разрядами (например, `1 234,50`).
- `minimumFractionDigits` — минимальное число знаков после запятой, `maximumFractionDigits` — максимальное.
- `min = 2, max = 2` — значения по умолчанию: два знака.

**`digitsFor(n)`** — сколько знаков после запятой показывать.
- Если число не нуль и по модулю меньше 0,01 (очень маленькое, например курс японской иены к доллару), возвращается 6 знаков, иначе 2.
- `Math.abs(n)` — модуль числа, то есть без знака минус.
- Запись `условие ? 6 : 2` — короткий `if`: если условие верно, то 6, иначе 2.

**`toInputValue(n)`** — число в строку для вставки в поле.
- `n.toFixed(k)` округляет до `k` знаков и возвращает строку: `0.863` → `"0.86"`.
- `Number(...)` убирает лишние нули в конце: `"1.50"` → `1.5`.
- `String(...)` возвращает строку, чтобы записать её в поле.

### 4.6. Заполнение списков

```js
function fillSelects() {
  for (const select of [el.from, el.to]) {
    select.innerHTML = CURRENCIES.map((c) => `<option value="${c}">${c}</option>`).join("");
  }
  el.from.value = "USD";
  el.to.value = "EUR";
}
```

- `for (const select of [el.from, el.to])` — цикл по двум спискам.
- `CURRENCIES.map(...)` — превращает каждый код в строку HTML вида `<option value="USD">USD</option>`.
- `` `...${c}...` `` — **шаблонная строка**: в неё через `${}` вставляются значения переменных.
- `.join("")` — склеивает массив строк в одну без разделителя.
- `select.innerHTML = ...` — записывает получившийся HTML в список.
- В конце выбираются валюты по умолчанию: из USD в EUR.

### 4.7. Курс пары

```js
const getRate = (from, to) => state.rates[to] / state.rates[from];
```

API отдаёт курсы только к доллару: `rates.EUR` — сколько евро за 1 доллар. Чтобы получить курс любой пары, делим курс нужной валюты на курс исходной.

Пример: если `rates.EUR = 0.863`, а `rates.KGS = 87`, то 1 EUR = 87 / 0.863 сомов.

### 4.8. Главная функция: render

```js
function render(source = "amount") {
  if (!state.rates) return;
  const from = el.from.value, to = el.to.value;
  const rate = getRate(from, to);

  if (source === "result") {
    const value = parseFloat(el.result.value);
    el.amount.value = Number.isFinite(value) ? toInputValue(value / rate) : "";
  } else {
    const value = parseFloat(el.amount.value);
    el.result.value = Number.isFinite(value) ? toInputValue(value * rate) : "";
  }

  const amount = parseFloat(el.amount.value);
  const result = parseFloat(el.result.value);
  const d = digitsFor(result);

  if (Number.isFinite(amount) && Number.isFinite(result)) {
    el.summaryValue.textContent = nf(result, d, d);
    el.summaryText.textContent = `${nf(amount, 0, 6)} ${from} = ${nf(result, d, d)} ${to}`;
  } else {
    el.summaryValue.textContent = "—";
    el.summaryText.innerHTML = "&nbsp;";
  }

  el.rate.classList.remove("is-error");
  el.rate.textContent = `Курс: 1 ${from} = ${rate.toFixed(4)} ${to}`;
}
```

Функция вызывается при любом действии пользователя и обновляет весь интерфейс.

| Строка | Что делает |
|---|---|
| `source = "amount"` | Параметр: откуда пришло изменение. По умолчанию из поля суммы |
| `if (!state.rates) return;` | Если курсы ещё не загружены, функция сразу завершается |
| `from`, `to` | Выбранные коды валют |
| `rate` | Курс этой пары |
| `if (source === "result")` | Пользователь менял поле «Результат», значит, нужно пересчитать **сумму**: результат делим на курс |
| `else` | Иначе пересчитываем **результат**: сумму умножаем на курс |
| `parseFloat(...)` | Превращает строку из поля в число. Если там не число, получится `NaN` |
| `Number.isFinite(value)` | Проверка, что это настоящее число, а не `NaN`. Если поле пустое, в другое поле записывается пустая строка |
| `digitsFor(result)` | Сколько знаков показывать у результата |
| блок `if (isFinite && isFinite)` | Если оба числа корректны: крупная цифра и подпись заполняются. `textContent` вставляет обычный текст |
| `nf(amount, 0, 6)` | Сумма показывается без обязательных знаков после запятой, но допускается до шести |
| блок `else` | Если число некорректно: в итоге ставится «—», подпись очищается |
| `classList.remove("is-error")` | Убирает красный цвет, если он остался после прошлой ошибки |
| `rate.toFixed(4)` | Курс с четырьмя знаками после точки (например, `0.8630`) |

### 4.9. Время обновления

```js
function showUpdated() {
  if (!state.updatedAt) return;
  el.updated.textContent = "Последнее обновление " + new Date(state.updatedAt).toLocaleString("ru-RU");
}
```

- Если времени нет, функция ничего не делает.
- `new Date(state.updatedAt)` создаёт дату из миллисекунд.
- `.toLocaleString("ru-RU")` выводит её в русском формате: `29.11.2025, 11:52:32`.

### 4.10. Чтение кэша

```js
function readCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY));
  } catch {
    return null;
  }
}
```

- `localStorage` — хранилище внутри браузера, оно остаётся после закрытия страницы.
- `getItem(CACHE_KEY)` достаёт сохранённую строку, `JSON.parse` превращает её обратно в объект.
- `try ... catch` — если что-то пошло не так (хранилище недоступно или запись повреждена), вместо падения программы возвращается `null`.

### 4.11. Загрузка курсов

```js
async function loadRates() {
  const cached = readCache();
  if (cached && Date.now() - cached.savedAt < CACHE_TTL) {
    state.rates = cached.rates;
    state.updatedAt = cached.updatedAt;
    return;
  }
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (data.result !== "success") throw new Error("API error");
    state.rates = data.rates;
    state.updatedAt = data.time_last_update_unix * 1000;
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        rates: state.rates, updatedAt: state.updatedAt, savedAt: Date.now(),
      }));
    } catch {}
  } catch (err) {
    if (cached) {
      state.rates = cached.rates;
      state.updatedAt = cached.updatedAt;
      return;
    }
    throw err;
  }
}
```

| Блок | Что делает |
|---|---|
| `async function` | Функция умеет ждать. Внутри можно писать `await` |
| `const cached = readCache()` | Достаём сохранённые курсы |
| `Date.now() - cached.savedAt < CACHE_TTL` | Сколько времени прошло с сохранения. Если меньше часа, курсы свежие |
| внутри `if` | Берём курсы из кэша и выходим через `return`: запрос к API не нужен |
| `await fetch(API_URL)` | Отправляет запрос в интернет и ждёт ответ. Страница в это время не зависает |
| `res.ok` | `true`, если сервер ответил успешно (коды 200–299). Иначе выбрасываем ошибку |
| `await res.json()` | Читает тело ответа и превращает JSON в объект JavaScript |
| `data.result !== "success"` | Проверка статуса самого API |
| `state.rates = data.rates` | Запоминаем курсы |
| `time_last_update_unix * 1000` | API даёт секунды, а `Date` работает с миллисекундами |
| `localStorage.setItem(...)` | Сохраняет курсы, время обновления и время сохранения. `JSON.stringify` превращает объект в строку, потому что хранилище принимает только строки |
| пустой `catch {}` | Если сохранить не удалось (например, хранилище переполнено), игнорируем: приложение работает и без кэша |
| внешний `catch (err)` | Сработает, если запрос или проверка не прошли |
| `if (cached)` | Есть старые сохранённые курсы: используем их, лучше устаревшие, чем никаких |
| `throw err` | Курсов нет вообще: передаём ошибку выше, её обработает `init` |

### 4.12. Кнопка обмена

```js
function swapCurrencies() {
  [el.from.value, el.to.value] = [el.to.value, el.from.value];
  render("amount");
}
```

- `[a, b] = [b, a]` — **деструктурирующее присваивание**: меняет значения местами без временной переменной. Список «из» получает значение списка «в» и наоборот.
- После обмена вызывается `render("amount")`, и результат пересчитывается.

### 4.13. Запуск

```js
async function init() {
  fillSelects();
  try {
    await loadRates();
  } catch {
    el.rate.classList.add("is-error");
    el.rate.textContent = "Не удалось загрузить курсы. Проверьте интернет и обновите страницу.";
    return;
  }
  el.amount.addEventListener("input", () => render("amount"));
  el.result.addEventListener("input", () => render("result"));
  el.from.addEventListener("change", () => render("amount"));
  el.to.addEventListener("change", () => render("amount"));
  el.swap.addEventListener("click", swapCurrencies);
  render("amount");
  showUpdated();
}

init();
```

| Строка | Что делает |
|---|---|
| `fillSelects()` | Сначала заполняет списки валют |
| `await loadRates()` | Ждёт загрузки курсов |
| `catch` | Если курсов получить не удалось: строка курса становится красной, показывается сообщение и функция завершается. Обработчики не подключаются, поэтому поля не реагируют |
| `addEventListener("input", ...)` | Событие `input` срабатывает при каждом изменении текста в поле. Поле суммы запускает расчёт результата, поле результата — обратный расчёт |
| `addEventListener("change", ...)` | Событие `change` срабатывает при выборе другого значения в списке |
| `addEventListener("click", ...)` | Нажатие на кнопку обмена |
| `() => render("amount")` | **Стрелочная функция**: короткая запись функции без имени |
| `render("amount")` | Первый расчёт при открытии страницы |
| `showUpdated()` | Выводит время обновления |
| `init()` | Строка в самом конце: запускает приложение |

---

## 5. Путь данных: что происходит при вводе

**При открытии страницы**

1. Браузер читает `index.html`, подключает `style.css` и рисует страницу.
2. Запускается `script.js` и вызывает `init()`.
3. `fillSelects()` заполняет списки, выбрав USD и EUR.
4. `loadRates()` проверяет кэш. Если он свежий, берёт его, иначе отправляет `fetch` к API.
5. Подключаются обработчики, и `render("amount")` показывает первый результат: 1 USD → 0,86 EUR.

**Когда пользователь печатает сумму**

1. Срабатывает событие `input` у `#amount`.
2. Вызывается `render("amount")`.
3. `parseFloat` читает число, `getRate` считает курс, число умножается на курс.
4. Результат записывается в `#result`, а `#summaryValue`, `#summaryText` и `#rate` обновляются.

**Когда пользователь меняет валюту**

Срабатывает `change` у списка, вызывается `render("amount")`, результат пересчитывается по курсу новой пары.

**Когда пользователь нажимает кнопку обмена**

`swapCurrencies()` меняет значения списков местами и вызывает `render("amount")`.

---

## 6. Словарь терминов

| Термин | Простыми словами |
|---|---|
| **API** | Способ, которым программа запрашивает данные у другого сервиса |
| **JSON** | Текстовый формат данных, который легко превращается в объект JavaScript |
| **fetch** | Встроенная функция браузера для отправки запроса в интернет |
| **async / await** | Способ написать код, который ждёт ответа, но не блокирует страницу |
| **Promise** | «Обещание» результата, который придёт позже. `fetch` возвращает именно его |
| **localStorage** | Небольшое хранилище в браузере, данные остаются после закрытия страницы |
| **кэш** | Сохранённая копия данных, чтобы не запрашивать их заново |
| **IIFE** | Функция, которая создаётся и сразу запускается, прячет переменные от остального кода |
| **DOM** | Дерево элементов страницы, с которым работает JavaScript |
| **id и класс** | `id` уникален и нужен для поиска в JS, класс используется для оформления и может повторяться |
| **событие** | Действие пользователя: ввод, клик, выбор |
| **шаблонная строка** | Строка в обратных кавычках, в которую через `${}` вставляются значения |
| **деструктуризация** | Запись, которая раскладывает значения по переменным или меняет их местами |
| **CSS-переменная** | Значение, объявленное один раз через `--имя` и используемое через `var(--имя)` |
| **flex и grid** | Два способа раскладки элементов по строкам и колонкам |
| **адаптивность** | Страница подстраивается под размер экрана |
| **псевдокласс** | Состояние элемента в CSS: `:hover` — наведение, `:focus` — курсор в поле, `:active` — нажатие |
