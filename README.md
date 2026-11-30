# Xiaomi Phone Store — Buyurtmalar @alpha_a27 Telegram akkauntiga yuboriladigan versiya

## Nimalar o'zgartirildi?
1. **Saytda `@alpha_a27` "Admin" sifatida ommaviy ko'rsatilmaydi** — mijozlar sahifasidagi aloqa bo'limidan olib tashlandi.
2. **Har bir buyurtma to'g'ridan-to'g'ri `@alpha_a27` Telegram akkauntingizga SMS (xabar) bo'lib boradi**:
   - **Server (Vercel) ulangan bo'lsa:** `/api/telegram-order` orqali Telegram Bot avtomatik ravishda sizning `@alpha_a27` raqamli `TELEGRAM_CHAT_ID` manzilingizga barcha ma'lumotlarni (ism, telefon, smartfon nomi va narxi, rangi, soni, yetkazib berish manzili, qo'shimcha izoh va `Asia/Tashkent` vaqti) yuboradi.
   - **Oddiy brauzerda (lokal fayl sifatida) ochilganda ham:** Avtomatik tarzda `https://t.me/alpha_a27?text=...` orqali tayyor buyurtma xabarini ochib, `@alpha_a27` akkauntingizga yuborish imkonini beradi.

## Telegram Botni `@alpha_a27` uchun sozlash (Avtomatik fon rejimida SMS kelishi uchun)
1. Telegramda `@BotFather` ga kiring, `/newbot` buyrug'ini yuboring va olingan tokenni `TELEGRAM_BOT_TOKEN` ga yozing.
2. O'zingizning `@alpha_a27` akkauntingizdan yangi yaratilgan botga kirib **Start** (`/start`) bosing *(botga birinchi bo'lib start bosmasangiz, bot sizga xabar yubora olmaydi)*.
3. Botga biror xabar yozing va brauzerda `https://api.telegram.org/bot<TOKEN>/getUpdates` sahifasini ochib `"chat":{"id":...}` ichidagi raqamli ID ni oling va `TELEGRAM_CHAT_ID` ga joylang.
4. Loyihani Vercel'ga yuklab, **Environment Variables** bo'limiga `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` ni kiriting.
