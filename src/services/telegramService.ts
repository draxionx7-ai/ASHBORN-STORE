/// <reference types="vite/client" />
export const sendTelegramAlert = async (text: string) => {
  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

  // 1. Safety check
  if (!BOT_TOKEN || !CHAT_ID) {
    console.warn("Telegram credentials missing, skipping alert.");
    return;
  }

  try {
    // 2. Main execution with Error Handler
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        chat_id: CHAT_ID, 
        text: text, 
        parse_mode: 'HTML' 
      }),
    });

    // 3. Status check
    if (!response.ok) {
      throw new Error(`Telegram API Error: ${response.status}`);
    }

    console.log("Alert sent successfully!");
  } catch (error) {
    // 4. Silent Error Fix (Website-ta hang korbe na)
    console.error("Failed to send Telegram alert, but system is still running:", error);
  }
};
