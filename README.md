# CYBERTURA

CYBERTURA es un sitio web production-ready para vender servicios de creación de páginas web.

Stack:

- Next.js App Router
- TypeScript
- Tailwind CSS
- API Routes de Next.js
- Telegram Bot API
- Preparado para Vercel

## Instalación local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre:

```text
http://localhost:3000
```

## Telegram

Crea un bot con BotFather y agrega el token en `.env.local`:

```env
TELEGRAM_BOT_TOKEN=123456789:ABCDEF...
TELEGRAM_CHAT_ID=@zurzulu
```

Si Telegram no entrega mensajes al username, usa el `chat_id` numérico del usuario después de iniciar una conversación con el bot.

## Rutas

- `/` Home
- `/services` Paquetes
- `/order` Formulario de solicitud
- `/api/telegram` Endpoint que envía la solicitud a Telegram

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Deploy en Vercel

1. Sube el proyecto a GitHub.
2. Importa el repositorio en Vercel.
3. Agrega las variables de entorno:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
4. Deploy.

Vercel detectará automáticamente Next.js y ejecutará `npm run build`.
