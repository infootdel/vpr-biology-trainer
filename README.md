# 🌿 ВПР Биология 7 класс — Интерактивный тренажёр

![Next.js](https://img.shields.io/badge/Next.js-16.1.3-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

Интерактивный тренажёр для подготовки к Всероссийской проверочной работе (ВПР) по биологии за 7 класс. Соответствует КИМ 2026 и ФГОС ООО.

![Скриншот приложения](./screenshots/preview.png)

## 🎯 Возможности

- **3 варианта** по 19 заданий (57 уникальных вопросов)
- **6 типов заданий**: одиночный выбор, множественный выбор, соответствие, вставка пропусков, последовательность, таблицы
- **Мгновенная проверка** с развёрнутыми объяснениями
- **Ссылки на учебник** для каждого задания
- **Автосохранение** прогресса в браузере
- **Детальная статистика** по темам
- **Адаптивный дизайн** для мобильных устройств
- **Тёмная тема** (автоматически)

## 📚 Структура заданий

| Блок | Задания | Тема |
|------|---------|------|
| Работа с изображениями | 1-2 | Строение биологических объектов |
| Систематика | 3-5 | Царства живой природы |
| Органы растений | 6-8 | Строение и функции |
| Процессы | 9-11 | Фотосинтез, дыхание, развитие |
| Практика | 12-15 | Микроскопия, расчёты, таблицы |
| Текст | 16-19 | Анализ информации |

## 🚀 Установка и запуск

### Предварительные требования

- Node.js 18+ или Bun
- Git

### Клонирование

```bash
git clone https://github.com/infootdel/vpr-biology-trainer.git
cd vpr-biology-trainer
```

### Установка зависимостей

```bash
# С помощью Bun (рекомендуется)
bun install

# Или с помощью npm
npm install
```

### Запуск в режиме разработки

```bash
bun run dev
# или
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### Сборка для продакшена

```bash
bun run build
bun run start
```

## 📊 Критерии оценивания

| Отметка | Процент | Баллы |
|---------|---------|-------|
| 5 | 86-100% | 29-33 |
| 4 | 66-85% | 22-28 |
| 3 | 46-65% | 15-21 |
| 2 | 0-45% | 0-14 |

## 🛠️ Технологии

- **[Next.js 16](https://nextjs.org/)** — React фреймворк
- **[TypeScript](https://www.typescriptlang.org/)** — типизация
- **[Tailwind CSS 4](https://tailwindcss.com/)** — стилизация
- **[shadcn/ui](https://ui.shadcn.com/)** — UI компоненты
- **[Lucide Icons](https://lucide.dev/)** — иконки

## 📁 Структура проекта

```
├── src/
│   ├── app/
│   │   ├── page.tsx          # Главная страница
│   │   ├── layout.tsx        # Layout
│   │   └── globals.css       # Глобальные стили
│   ├── components/
│   │   └── ui/               # UI компоненты shadcn
│   └── lib/
│       └── utils.ts          # Утилиты
├── prisma/
│   └── schema.prisma         # Схема базы данных
├── public/                   # Статические файлы
└── package.json
```

## 🎨 Кастомизация

### Добавление новых заданий

Отредактируйте массив `variants` в файле `src/app/page.tsx`:

```typescript
const variants: Variant[] = [
  {
    id: 1,
    title: "Вариант 1",
    questions: [
      // Добавьте свои вопросы здесь
    ]
  }
]
```

### Изменение критериев оценивания

Функция `getGrade()` в файле `src/app/page.tsx`:

```typescript
const getGrade = (score: number, maxScore: number) => {
  const percentage = Math.round((score / maxScore) * 100)
  if (percentage >= 86) return { grade: 5, percentage }
  if (percentage >= 66) return { grade: 4, percentage }
  if (percentage >= 46) return { grade: 3, percentage }
  return { grade: 2, percentage }
}
```

## 🤝 Вклад в проект

Приветствуются любые улучшения!

1. Форкните репозиторий
2. Создайте ветку: `git checkout -b feature/amazing-feature`
3. Зафиксируйте изменения: `git commit -m 'Add amazing feature'`
4. Отправьте в форк: `git push origin feature/amazing-feature`
5. Создайте Pull Request

## 📄 Лицензия

MIT License — используйте свободно для образовательных целей.

## 🙏 Благодарности

- Задания разработаны в соответствии с КИМ ВПР 2026
- Структура соответствует ФГОС ООО и ФАОП по биологии
- UI компоненты от [shadcn/ui](https://ui.shadcn.com/)

---

⭐ Если проект был полезен, поставьте звездочку!

Сделано с ❤️ для учителей и учеников
