# Подключение Google Таблиц к форме заявки

Форма отправляет заявку POST-запросом на URL веб-приложения Google Apps Script.
Скрипт принимает JSON и добавляет новую строку в Google Таблицу.

Схема:

```text
Форма на сайте
   → Google Apps Script (веб-приложение)
      → Google Таблица «Заявки»
```

## 1. Создайте таблицу

1. Откройте [Google Таблицы](https://sheets.google.com/) и создайте новую таблицу.
2. Назовите лист `Заявки` — если такого листа не будет, скрипт создаст его сам.
3. Заполните первую строку заголовками (скрипт тоже добавит их автоматически):

| A | B | C | D |
|---|---|---|---|
| Дата и время | Фамилия и имя | Способ связи | Контакт |

Название листа можно изменить, но тогда его нужно поменять и в скрипте ниже.

## 2. Добавьте Apps Script

1. В таблице откройте **Расширения → Apps Script**.
2. Удалите стандартный код и вставьте:

```javascript
// Название листа с заявками. Если такого листа нет, скрипт создаст его сам.
const SHEET_NAME = 'Заявки';
const HEADERS = ['Дата и время', 'Фамилия и имя', 'Способ связи', 'Контакт'];

function doGet() {
  return json({ ok: true, message: 'Сервис заявок работает' });
}

function doPost(event) {
  try {
    if (!event.postData || !event.postData.contents) {
      throw new Error('Пустой запрос');
    }

    const data = JSON.parse(event.postData.contents);
    const fullName = String(data.fullName || '').trim();
    const contact = String(data.contact || '').trim();
    const method = data.contactMethod === 'phone' ? 'Телефон' : 'Email';

    if (!fullName || !contact) {
      throw new Error('Не заполнены обязательные поля');
    }

    const sheet = getSheet();

    sheet.appendRow([new Date(), fullName, method, contact]);

    return json({ ok: true });
  } catch (error) {
    return json({ ok: false, error: String(error) });
  }
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error('Скрипт не привязан к таблице');
  }

  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function json(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Сохраните проект.

## 3. Разверните веб-приложение

1. Нажмите **Развернуть → Новое развёртывание**.
2. Выберите тип **Веб-приложение**.
3. Заполните поля:
   - **Описание** — например, `Форма заявки`;
   - **Запуск от имени** — `Я`;
   - **У кого есть доступ** — `Все` (именно `Все`, не `Все, у кого есть аккаунт Google`).
4. Нажмите **Развернуть** и разрешите скрипту доступ к таблице.
5. Скопируйте URL веб-приложения. Он заканчивается на `/exec`:

```text
https://script.google.com/macros/s/.../exec
```

## 4. Укажите URL в проекте

Откройте `src/config/leadForm.ts`:

```ts
export const leadForm = {
  endpoint: 'https://script.google.com/macros/s/.../exec',
  email: '',
};
```

После этого заявки из формы будут добавляться в таблицу.

Форма автоматически определяет адрес `script.google.com` и отправляет данные с
`Content-Type: text/plain`. Это нужно, потому что Apps Script не обрабатывает
CORS preflight-запросы, которые браузер делает для `application/json`.

## 5. Проверьте отправку

1. Запустите сайт: `npm run dev`.
2. Откройте форму «Обсудить мой компьютер».
3. Введите фамилию и имя, телефон или email.
4. Отправьте заявку.
5. Обновите таблицу — должна появиться новая строка.

Если заявка не появляется:

- проверьте, что URL заканчивается на `/exec`;
- проверьте доступ веб-приложения: должно быть **Все**;
- после изменения скрипта создайте **новое развёртывание** или новую версию
  существующего — старая версия продолжит работать со старым кодом;
- откройте **Выполнения** в Apps Script и посмотрите текст ошибки;
- откройте адрес веб-приложения в браузере. Исправный скрипт вернёт
  `{"ok":true,"message":"Сервис заявок работает"}`.

Типичные ответы скрипта:

| Ответ | Причина |
|---|---|
| `{"ok":false,"error":"…Лист «…» не найден"}` | имя листа в `SHEET_NAME` не совпадает с вкладкой; обновите скрипт — он создаст лист сам |
| `{"ok":false,"error":"…Не заполнены обязательные поля"}` | в запросе нет `fullName` или `contact` |
| `Не удалось найти функцию скрипта: doGet` | у скрипта нет `doGet` — это не мешает отправке заявок |
| HTML-страница входа Google | у веб-приложения доступ не **Все** |

## Что приходит в таблицу

Форма отправляет такой JSON:

```json
{
  "fullName": "Иванов Иван",
  "contactMethod": "phone",
  "contact": "+7 (999) 123-45-67"
}
```

Скрипт записывает:

- дату и время;
- «Иванов Иван»;
- «Телефон» или «Email»;
- сам номер телефона или email.

## Важно

- URL веб-приложения фактически публичный. Не добавляйте в скрипт пароли и
  секретные ключи.
- Скрипт только добавляет строки и не отдаёт содержимое таблицы.
- У Apps Script есть лимиты на количество запусков. Для обычной формы заявок
  их достаточно, но при массовой рассылке лучше подключить отдельный backend.
- Если нужна дополнительная защита от спама, добавьте в форму скрытое поле-honeypot
  и проверяйте его в `doPost` перед записью строки.
