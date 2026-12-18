# MINDEF Box Label: deploy to Vercel + Telegram alerts

1. Telegram: in Telegram open @BotFather -> /newbot -> copy the BOT TOKEN.
   Open your new bot and press Start / send "hi". Then open
   https://api.telegram.org/bot<TOKEN>/getUpdates and copy "chat":{"id": ...} = CHAT ID.
   (For a group: add the bot to the group, send a message, use the negative id.)
2. Put this folder on GitHub (or use the Vercel CLI), then import it in Vercel. No build settings needed.
3. Vercel -> Project -> Settings -> Environment Variables:
   TELEGRAM_BOT_TOKEN = <token>   TELEGRAM_CHAT_ID = <chat id>   -> then Redeploy.
4. Open the Vercel URL, upload your Excel files, trigger a warning: it arrives in Telegram.
