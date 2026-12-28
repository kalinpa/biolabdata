# BioLabData - Biostatistics Website

Професионален уебсайт за биостатистически услуги.

## 🚀 Quick Start (на хостинга)

### 1. Качване на файловете

Качи цялата папка `biolabdata` на хостинга чрез FTP/SFTP или git.

### 2. Инсталиране на dependencies

```bash
cd biolabdata
npm install
```

### 3. Настройка на .env

Копирай `.env.example` към `.env` и редактирай:

```bash
cp .env.example .env
nano .env
```

**Задължителни настройки:**

```env
# Database - PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/biolabdata"

# Email (опционално, за notifications) — Resend (https://resend.com)
RESEND_API_KEY="re_..."
EMAIL_FROM="BioLabData <noreply@biolabdata.com>"  # адрес от верифициран домейн в Resend
CONTACT_EMAIL="contact@biolabdata.com"            # къде пристигат запитванията

# Telegram известие за всяко ново запитване (опционално)
TELEGRAM_BOT_TOKEN="..."   # от @BotFather
TELEGRAM_CHAT_ID="..."     # вашият chat id
VIBER_NUMBER="359..."      # по избор: бутон/автоматично отваряне на Viber след изпращане на формата

# Публичен URL на сайта (за sitemap, canonical, OpenGraph)
NEXT_PUBLIC_SITE_URL="https://biolabdata.com"
```

> ⚠️ Никога не комитвай `.env` в git — файлът е в `.gitignore`.

### 4. Създаване на база данни

```bash
# Създай PostgreSQL база
createdb biolabdata

# Или в psql:
# CREATE DATABASE biolabdata;

# Инициализирай схемата
npx prisma db push
npx prisma generate
```

### 5. Блог

Статиите са файлове в `content/blog/<slug>/bg.md` и `en.md`. Как се добавя нова: `content/blog/README.md`.

### 6. Build и стартиране

```bash
# Production build
npm run build

# Стартиране
npm run start
```

За постоянна работа използвай PM2:

```bash
npm install -g pm2
pm2 start npm --name "biolabdata" -- start
pm2 save
pm2 startup
```

### 7. Настройка на Nginx (примерна конфигурация)

```nginx
server {
    listen 80;
    server_name biolabdata.com www.biolabdata.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name biolabdata.com www.biolabdata.com;

    ssl_certificate /etc/letsencrypt/live/biolabdata.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/biolabdata.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 8. SSL сертификат (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d biolabdata.com -d www.biolabdata.com
```

---

## 📁 Структура на проекта

```
biolabdata/
├── src/
│   ├── app/
│   │   ├── [locale]/     # Публични страници (bg/en)
│   │   └── api/          # API (контактна форма)
│   ├── components/       # React компоненти
│   ├── lib/              # Utilities и конфигурация
│   └── messages/         # Преводи (bg.json, en.json)
├── content/blog/         # Статии в Markdown (bg.md, en.md)
├── prisma/
│   └── schema.prisma     # Database schema (запитвания)
└── public/               # Статични файлове
```

---

## 📝 Често използвани команди

```bash
# Development
npm run dev

# Production build
npm run build
npm run start

# Database
npx prisma db push      # Sync schema
npx prisma generate     # Generate client
npx prisma studio       # GUI за базата

# PM2
pm2 status              # Статус
pm2 logs biolabdata     # Логове
pm2 restart biolabdata  # Рестарт
```

---

## 🛠 Технологии

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL + Prisma
- **Auth:** NextAuth.js
- **i18n:** next-intl (BG/EN)
- **Forms:** React Hook Form + Zod
- **Animations:** Framer Motion

---

## 📧 Поддръжка

За въпроси: contact@biolabdata.com

## Client reviews

1. Open `https://biolabdata.com/api/reviews/invite?key=<REVIEW_ADMIN_KEY>` (bookmark it). Each visit creates a new one-time link and offers to send it via Viber.
2. The client fills in `/bg/review?t=...` (rating, text, name, optional role and service, consent).
3. You get an email (and a Telegram message if configured) with a "Преглед и публикуване" button. Nothing is published until you approve it.
4. Approved reviews appear on the homepage with initials only. The `Review` table is created automatically on first use.
