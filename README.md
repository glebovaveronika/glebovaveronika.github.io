# Veronika Glebova · IT Project Manager

Английская версия — `/`, русская — `/ru/`. Next.js и TypeScript генерируют статический сайт для GitHub Pages. Веб-серверу Node.js не нужен.

## Первая публикация на Mac

1. Распакуйте ZIP в «Загрузки». Откройте в папке `public/cv` оба PDF. Перед публикацией сверьте опыт, формулировки, ссылку на LinkedIn и возможность публично использовать изображения продуктов.
2. Выполните в Терминале команды ниже. При входе выберите в браузере аккаунт **glebovaveronika**. Если GitHub CLI уже подключён к этому аккаунту с правом `workflow`, команду входа можно пропустить.

```bash
cd ~/Downloads/glebovaveronika.github.io
gh auth login --hostname github.com --web --git-protocol https --scopes workflow
bash scripts/publish.sh
```

3. В GitHub откройте **Actions → Portfolio**. После успешного шага deploy сайт доступен на `https://glebovaveronika.github.io/` и `https://glebovaveronika.github.io/ru/`.

Скрипт проверяет логин, создаёт **публичный** репозиторий `glebovaveronika/glebovaveronika.github.io` или использует уже созданный пустой, включает Pages и отправляет `main` без принудительной перезаписи. Данные автора Git задаются только в папке проекта. При необходимости переключите GitHub CLI обратно командой `gh auth switch --hostname github.com`, если этот аккаунт ранее подключён.

Если Pages не включились автоматически, выберите **Settings → Pages → Build and deployment → Source → GitHub Actions**, затем **Actions → Portfolio → Run workflow → main**. При ручной отправке в корне репозитория должны находиться `package.json`, скрытая папка `.github` и остальные исходники. Вложенная папка с именем проекта не нужна. Файлы `out/` собираются в Actions, артефакт хранится один день.

## Локальный запуск и изменения

```bash
nvm install
nvm use
npm ci
npm run check
npm run preview
```

Откройте `http://127.0.0.1:4173/`. Для разработки есть `npm run dev`. После правок выполните `npm run check`, сделайте коммит и отправьте в `main` из-под аккаунта с доступом.

- В `src/data/profile.ts` находятся опыт, образование, навыки и тексты профиля на двух языках. Добавьте подтверждённые даты к полям `context`, когда они будут известны.
- В `src/data/projects.ts` хранятся кейсы. TheraNest — продукт. Рост команды и документация QA — отдельные рабочие задачи. Цифры в истории Therapy Brands относятся к группе компаний.
- В `src/data/site.ts` хранятся ссылки. В `src/data/labels.ts` — подписи интерфейса.
- Портрет из LinkedIn сохранён локально в `public/images/veronika-glebova.jpg` в доступном размере 240 × 240. Для более чёткого изображения замените его квадратным оригиналом с тем же именем.
- Резюме PDF и TXT, миниатюры, карточки ссылок, sitemap.xml, robots.txt и llms.txt пересобираются автоматически из тех же данных. Их копии в архиве можно просматривать сразу. Редактируйте исходники, поскольку пересборка перезапишет копии.

## Переход на glebovaveronika.com

После регистрации домена подтвердите его в GitHub и настройте DNS по инструкции `https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site`. В **Settings → Pages → Custom domain** укажите `glebovaveronika.com`. Включите HTTPS, когда сертификат будет готов. В **Settings → Secrets and variables → Actions → Variables** добавьте переменную `SITE_URL` со значением `https://glebovaveronika.com` и заново запустите **Actions → Portfolio**. Адреса страниц, CV и метаданные обновятся вместе. Файл CNAME для этого workflow не нужен.

## Источники и изображения

- История запуска и экран биллинга TheraNest — `https://www.paralect.com/portfolio/theranest`.
- Экран расписания — `https://ensorahealth.com/product/theranest-mental-health/features/scheduling/`.
- История группы — `https://greatersumventures.com/case-studies/rewiring-the-therapy-stack-one-platform-at-a-time`.
- Иллюстрации для управления командой и QA созданы для портфолио. Скриншоты TheraNest принадлежат соответствующим правообладателям.
- Лицензия шрифта Manrope для PDF находится в `assets/fonts/OFL.txt`. Веб-шрифты DM Sans и Manrope поставляются локально через Fontsource.
