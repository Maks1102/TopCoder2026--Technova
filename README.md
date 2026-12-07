# TECHNOVA

Образовательный портал для учащихся 13–17 лет: естественные и математические
науки, программирование, робототехника и искусственный интеллект.

Проект создаётся в рамках номинации TopCoder № 5 «Образовательный портал».

Сайт полностью статический (HTML5, CSS3, JavaScript ES6+, SVG), без серверной
части и сборки. Он раздаётся готовым образом nginx в Docker — контейнер собирается
из исходников репозитория и не требует Node.js, npm или других инструментов.

## Быстрый старт

Нужен только [Docker](https://docs.docker.com/get-docker/) с плагином Compose.

```bash
docker compose up -d --build
```

Сайт откроется по адресу <http://localhost:8080>.

Остановить:

```bash
docker compose down
```

Посмотреть логи и состояние контейнера:

```bash
docker compose logs -f
docker compose ps
```

## Порт

По умолчанию внешний порт — `8080`. Он задаётся переменной окружения `PORT`:

```bash
# Linux / macOS
PORT=80 docker compose up -d

# Windows (PowerShell)
$env:PORT = "80"; docker compose up -d
```

Либо создайте файл `.env` рядом с `docker-compose.yml`:

```dotenv
PORT=80
```

Внутри контейнера nginx всегда слушает порт `80`.

## Сборка и запуск без Compose

```bash
docker build -t technova:latest .
docker run -d --name technova -p 8080:80 --restart unless-stopped technova:latest
```

Остановить и удалить контейнер:

```bash
docker rm -f technova
```

## Как устроен образ

| Файл                 | Назначение                                                       |
| -------------------- | ---------------------------------------------------------------- |
| `Dockerfile`         | Образ на базе `nginx:1.27-alpine`, копирование статики            |
| `nginx.conf`         | Конфиг сервера: `try_files`, `charset utf-8`, gzip                |
| `docker-compose.yml` | Сервис `technova`, порт из `PORT`, healthcheck                    |
| `.dockerignore`      | Исключает `.git`, `README.md`, служебные файлы из контекста сборки |

Что важно знать:

- В образ попадают только `*.html`, `*.svg`, `*.txt`, `*.xml` из корня и папки
  `assets/`, `css/`, `js/`, `data/`.
- Адреса работают как с расширением, так и без него: `/programming.html`
  и `/programming` отдают одну и ту же страницу.
- `charset utf-8` и gzip включены для HTML, CSS, JS, JSON и SVG.
- Healthcheck раз в 30 секунд запрашивает главную страницу (`wget --spider`);
  при трёх неудачных попытках контейнер помечается как `unhealthy`.
- Политика перезапуска — `unless-stopped`: контейнер поднимается после
  перезагрузки хоста.

## Обновление сайта

После правок в исходниках пересоберите образ и перезапустите контейнер:

```bash
docker compose up -d --build
```

Compose заменит контейнер на новый, данные на диске не нужны — сайт целиком
лежит в образе.

## Публикация

Образ не привязан к конкретному хостингу. Достаточно собрать его и запушить
в реестр, а на сервере запустить с нужным портом:

```bash
docker build -t <registry>/technova:latest .
docker push <registry>/technova:latest

# на сервере
docker run -d --name technova -p 80:80 --restart unless-stopped \
  <registry>/technova:latest
```

Если сайт стоит за reverse proxy (Traefik, Caddy, nginx), пробрасывать порт
наружу не обязательно — достаточно подключить контейнер к общей сети и
направить трафик на `technova:80`.

> Перед публикацией замените placeholder-домен `technova.example.org`
> в `sitemap.xml` и `robots.txt` на реальный адрес сайта.

## Структура репозитория

```text
technova/
├── index.html, programming.html, robotics.html, ai.html,
│   mathematics.html, practice.html, about.html   страницы верхнего уровня
├── pages/        внутренние учебные страницы
├── assets/       изображения, иконки, иллюстрации
├── css/          дизайн-система, layout, компоненты, адаптивность
├── js/           компоненты, навигация, темы, поиск, хранилище, практикум
├── data/         данные уроков, вопросов и заданий
├── favicon.svg, robots.txt, sitemap.xml
├── Dockerfile, docker-compose.yml, nginx.conf, .dockerignore
```

## Проверка работоспособности

```bash
# контейнер запущен и healthy
docker compose ps

# главная страница отвечает 200
curl -I http://localhost:8080/

# страница без расширения тоже доступна
curl -I http://localhost:8080/programming
```

Если порт занят, измените `PORT` и перезапустите `docker compose up -d`.
