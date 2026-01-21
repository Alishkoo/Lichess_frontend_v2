## Возможности

- Вход через Lichess (OAuth2, cookie-based)
- Просмотр профиля пользователя (аватар, рейтинги, даты)
- История партий с фильтрацией по типу игры
- Отображение способа завершения партии и контроля времени
- Мобильная адаптивность

### 1. Клонируйте репозиторий

```bash
git clone https://github.com/Alishkoo/Lichess_frontend.git
cd Lichess_frontend
```

### Запуск через Docker

1. Соберите образ:

```bash
docker build -t lichess-stats-frontend .

```

2. Запустите контейнер:

```bash
docker run --rm -it -p 5173:5173 lichess-stats-frontend
```

- По умолчанию будет доступен на http://localhost:5173

- Откройте [http://localhost:5173](http://localhost:5173) в браузере

- Для работы авторизации backend и frontend должны быть запущены на одном домене или с настроенным CORS и cookie (credentials: 'include')
- После входа через Lichess происходит редирект обратно на главную страницу фронта
