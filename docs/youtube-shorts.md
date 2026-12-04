# YouTube Shorts «Цена недели» (@IntMA)

Раз в неделю (пятница, после weekly review) — короткий ролик 8–10 секунд из карточки сайта.

1. Карточка: `https://imaoils.vercel.app/api/shorts/weekly` (PNG 1080×1920; FCPO, изменение за 7 дней и за месяц, Brent, соя CBOT).
2. Ролик (ffmpeg, медленный наезд, без звука или с лицензионным треком):
   `curl -o card.png https://imaoils.vercel.app/api/shorts/weekly`
   `ffmpeg -loop 1 -i card.png -vf "scale=1080:1920,zoompan=z='min(zoom+0.0006,1.06)':d=250:s=1080x1920:fps=25" -t 10 -pix_fmt yuv420p -c:v libx264 -preset veryfast weekly.mp4`
3. Название: `Palm oil price of the week: FCPO <цена> MYR/t (<±X%> за неделю) #Shorts`
4. Описание (со ссылками с UTM):
   - сайт: `https://imaoils.vercel.app/market?utm_source=youtube&utm_medium=social&utm_campaign=weekly_short#prices`
   - Telegram: `https://t.me/oilpalm?utm_source=youtube&utm_medium=social&utm_campaign=weekly_short`
   - Хэштеги: #palmoil #vegoils #commodities
5. Публикация вручную в YouTube Studio или через Metricool. Автопубликация не настроена (нужен доступ YouTube API).
