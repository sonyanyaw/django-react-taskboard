# TaskBoard — Личная доска задач

Простое, но функциональное fullstack-приложение для управления задачами с категориями, приоритетами и визуальным отображением статусов («To Do», «In Progress», «Done»).  
Проект представляет собой fullstack-приложение: бэкенд разработан на Python с использованием Django, фронтенд — на React и TypeScript, а их взаимодействие организовано через REST API.

---

## 🛠 Технологии

- **Бэкенд**: Python 3.12.5, Django 5.2.7, Django REST Framework, PostgreSQL
- **Фронтенд**: React 19.1.1, TypeScript, Axios, CSS Modules / Sass
- **Инструменты**: Git, REST API, CORS

---

## 🚀 Функционал

- Создание задач
- Категории задач («Работа», «Личное» и др.)
- Установка приоритета: низкий / средний / высокий
- Визуальное отображение задач по статусам (Kanban-доска)
- Полноценный REST API с валидацией

---

## 📦 Запуск проекта (локально)

### 1. Клонируйте репозиторий

```bash
git clone https://github.com/sonyanyaw/taskboard.git
cd taskboard
```

### 2. Настройка бэкенда (Django)

```bash
cd backend

# Создайте виртуальное окружение
python -m venv venv
source venv/bin/activate        # Linux/macOS
# или
venv\Scripts\activate          # Windows

# Установите зависимости
pip install -r requirements.txt

# Скопируйте пример .env и заполните своими значениями
cp .env.example .env

# Выполните миграции
python manage.py migrate

# Запустите сервер
python manage.py runserver
```

Бэкенд будет доступен по адресу: http://localhost:8000 
API: http://localhost:8000/api/tasks/ 


### 3. Настройка фронтенда (React + TypeScript)

```bash
cd ../frontend

# Установите зависимости
npm install

# Скопируйте пример .env
cp .env.example .env.local

# Запустите dev-сервер
npm start
```

Фронтенд будет доступен по адресу: http://localhost:3000 

---
## 📁 Структура проекта

```
taskboard/
├── backend/          # Django + DRF
│   ├── backend/    
│   ├── categories/ 
│   ├── tasks/        
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/         # React + TypeScript
│   ├── src/
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```