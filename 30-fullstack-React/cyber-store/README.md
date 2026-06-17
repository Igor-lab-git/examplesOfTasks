## Запуск проекта
1. cp .env.example .env
2. docker-compose up -d
3. Открыть http://localhost:3000

Перед git push:
# 1. Останавливаешь контейнеры
docker-compose down

# 2. Делаешь дамп базы с продуктами
docker exec -t $(docker ps -qf "name=postgres") pg_dump -U postgres cyber_store > server/db-init/init.sql

# 3. Проверяешь, что файл не пустой
head -20 server/db-init/init.sql

# 4. Добавляешь в Git
git add server/db-init/init.sql
git add docker-compose.yaml
git commit -m "Add database seed with products"
git push

Что делает другой разработчик (или ты через месяц):
bash
# 1. Клонирует проект
git clone https://github.com/.../cyber-store.git
cd cyber-store

# 2. Запускает одной командой
docker-compose up -d

# 3. Открывает браузер
# Фронтенд: http://localhost:3000
# Бэкенд: http://localhost:5000
# Данные (продукты, которые ты добавил) — уже внутри! 🎉



После того как добавил продукты в админке:
bash
# Найти имя контейнера PostgreSQL
docker ps --format "table {{.Names}}\t{{.Image}}" | grep postgres

# Сделать дамп
docker exec -t название_контейнера_postgres pg_dump -U postgres cyber_store > server/db-init/init.sql

# Запушить
git add server/db-init/init.sql
git commit -m "Update database seed with new products"
git push