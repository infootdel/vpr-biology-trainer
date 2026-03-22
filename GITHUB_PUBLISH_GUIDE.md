# 📖 ПОШАГОВАЯ ИНСТРУКЦИЯ: Публикация проекта на GitHub

## 📋 Подготовка

### Что уже готово:
- ✅ `README.md` — описание проекта
- ✅ `LICENSE` — лицензия MIT
- ✅ `.gitignore` — игнорируемые файлы
- ✅ Папка `screenshots/` — для скриншотов

---

## 🚀 ШАГ 1: Создание репозитория на GitHub

### 1.1 Перейдите на GitHub
1. Откройте браузер
2. Перейдите на **https://github.com**
3. Войдите в свой аккаунт (или зарегистрируйтесь)

### 1.2 Создайте новый репозиторий
1. Нажмите **"+"** в правом верхнем углу
2. Выберите **"New repository"**

### 1.3 Заполните форму
```
Repository name: vpr-biology-trainer
Description: Интерактивный тренажёр для подготовки к ВПР по биологии 7 класс
Visibility: ✅ Public (или Private, если хотите)

⚠️ ВАЖНО: НЕ ставьте галочки на:
[ ] Add a README file
[ ] Add .gitignore
[ ] Choose a license
```

3. Нажмите **"Create repository"**

---

## 💻 ШАГ 2: Инициализация Git (в терминале)

Откройте терминал в папке проекта и выполните команды:

```bash
# Переход в папку проекта (если не там)
cd /home/z/my-project

# Инициализация Git
git init

# Добавление удалённого репозитория
# ЗАМЕНИТЕ YOUR_USERNAME на ваш ник на GitHub!
git remote add origin https://github.com/YOUR_USERNAME/vpr-biology-trainer.git

# Проверка удалённого репозитория
git remote -v
```

---

## 📝 ШАГ 3: Добавление файлов

```bash
# Добавить все файлы
git add .

# Или добавлять по категориям:
git add README.md LICENSE package.json src/ prisma/ public/
```

---

## 💾 ШАГ 4: Первый коммит

```bash
# Создание коммита
git commit -m "🎉 Initial commit: VPR Biology 7th grade trainer

Features:
- 3 variants with 19 questions each (57 total)
- 6 question types: single/multiple choice, matching, fillblank, sequence, table
- Instant checking with explanations
- Progress auto-save in localStorage
- Detailed statistics by topics
- Adaptive design with dark theme
- КИМ 2026 and ФГОС compliant"
```

---

## 🌿 ШАГ 5: Создание ветки и推送

```bash
# Переименовать ветку в main (если нужно)
git branch -M main

# Отправка на GitHub
git push -u origin main
```

### Если нужна авторизация:

**Вариант A: Personal Access Token (рекомендуется)**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Выберите права: `repo` (все галочки в этом разделе)
4. Скопируйте токен
5. При push введите токен как пароль

**Вариант B: SSH ключ**
```bash
# Генерация SSH ключа
ssh-keygen -t ed25519 -C "your_email@example.com"

# Добавление ключа в агент
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Вывод публичного ключа (добавьте на GitHub)
cat ~/.ssh/id_ed25519.pub
# GitHub → Settings → SSH and GPG keys → New SSH key

# Изменить remote на SSH
git remote set-url origin git@github.com:YOUR_USERNAME/vpr-biology-trainer.git
```

---

## 🖼️ ШАГ 6: Добавление скриншотов

### 6.1 Создайте скриншоты
1. Запустите приложение: `bun run dev`
2. Откройте в браузере
3. Сделайте скриншоты:
   - Главная страница с выбором вариантов
   - Страница вопроса
   - Страница результатов

### 6.2 Сохраните в папку
```
screenshots/
├── preview.png       # Главное превью
├── intro.png         # Страница инструкций
├── quiz.png          # Страница теста
└── results.png       # Страница результатов
```

### 6.3 Загрузите на GitHub
```bash
git add screenshots/
git commit -m "📸 Add screenshots"
git push
```

---

## 🏷️ ШАГ 7: Создание релиза (опционально)

1. Перейдите в репозиторий на GitHub
2. Нажмите **"Releases"** → **"Create a new release"**
3. Заполните:
   ```
   Tag version: v1.0.0
   Release title: 🎉 First Release
   
   Description:
   ## ✨ Возможности
   - 3 варианта по 19 заданий
   - 6 типов вопросов
   - Мгновенная проверка
   - Статистика по темам
   - Адаптивный дизайн
   ```

---

## 🌐 ШАГ 8: Деплой на Vercel (бесплатно!)

### 8.1 Подключение
1. Перейдите на **https://vercel.com**
2. Нажмите **"Sign up"** → **"Continue with GitHub"**
3. Авторизуйте Vercel для доступа к GitHub

### 8.2 Импорт проекта
1. Нажмите **"Add New..."** → **"Project"**
2. Выберите репозиторий `vpr-biology-trainer`
3. Нажмите **"Import"**

### 8.3 Настройка
```
Framework Preset: Next.js
Root Directory: ./
Build Command: bun run build
Output Directory: .next
Install Command: bun install
```

4. Нажмите **"Deploy"**

### 8.4 Результат
- Ваше приложение будет доступно по адресу:
  `https://vpr-biology-trainer.vercel.app`
- Можно добавить свой домен

---

## 📊 Статус badges (для README)

Добавьте в начало README.md:

```markdown
![GitHub stars](https://img.shields.io/github/stars/YOUR_USERNAME/vpr-biology-trainer?style=social)
![GitHub forks](https://img.shields.io/github/forks/YOUR_USERNAME/vpr-biology-trainer?style=social)
![GitHub issues](https://img.shields.io/github/issues/YOUR_USERNAME/vpr-biology-trainer)
![GitHub license](https://img.shields.io/github/license/YOUR_USERNAME/vpr-biology-trainer)
```

---

## 🔄 Ежедневная работа

### Обновление кода:
```bash
# Посмотреть изменения
git status

# Добавить файлы
git add .

# Создать коммит
git commit -m "✨ Add new feature"

# Отправить на GitHub
git push
```

### Полезные команды:
```bash
# История коммитов
git log --oneline

# Разница с последним коммитом
git diff

# Отменить изменения в файле
git checkout -- filename

# Создать новую ветку
git checkout -b feature/new-feature
```

---

## 🆘 Решение проблем

### Ошибка: "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/vpr-biology-trainer.git
```

### Ошибка: "! [rejected] main -> main (fetch first)"
```bash
git pull origin main --rebase
git push -u origin main
```

### Ошибка авторизации:
```bash
# Используйте Personal Access Token вместо пароля
# Или настройте SSH ключи
```

---

## ✅ Чек-лист перед публикацией

- [ ] Проверьте, что все файлы на месте
- [ ] Замените `YOUR_USERNAME` на свой ник
- [ ] Добавьте скриншоты
- [ ] Проверьте работу: `bun run dev`
- [ ] Проверьте сборку: `bun run build`
- [ ] Создайте репозиторий на GitHub
- [ ] Отправьте код
- [ ] Задеплойте на Vercel (опционально)

---

## 🎉 Готово!

Ваш проект опубликован на GitHub!

**Ссылка на проект:**
`https://github.com/YOUR_USERNAME/vpr-biology-trainer`

**Онлайн-версия (Vercel):**
`https://vpr-biology-trainer.vercel.app`
