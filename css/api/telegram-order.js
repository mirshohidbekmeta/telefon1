/**
 * Serverless Endpoint: /api/telegram-order
 * Sends validated customer order notifications directly to @alpha_a27's Telegram account
 * via Telegram Bot API using server-side environment variables.
 */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return res.status(500).json({
      ok: false,
      error: "Server configuration missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID."
    });
  }

  try {
    const {
      fullName,
      phone,
      product,
      productPrice,
      color,
      quantity,
      address,
      message
    } = req.body || {};

    if (!fullName || !phone || !product || !color || !quantity || !address) {
      return res.status(400).json({
        ok: false,
        error: "Missing required order fields."
      });
    }

    const orderDate = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tashkent",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).format(new Date());

    const productLabel = productPrice
      ? `${String(product).trim()} (${String(productPrice).trim()})`
      : String(product).trim();

    const text = [
      "🛍 NEW XIAOMI ORDER",
      `👤 Customer: ${String(fullName).trim()}`,
      `📞 Phone: ${String(phone).trim()}`,
      `📱 Product: ${productLabel}`,
      `🎨 Color: ${String(color).trim()}`,
      `🔢 Quantity: ${Number(quantity)}`,
      `📍 Delivery address: ${String(address).trim()}`,
      `📝 Additional message: ${message ? String(message).trim() : "-"}`,
      `🕒 Order date: ${orderDate} (Asia/Tashkent)`
    ].join("\n");

    const telegramApiUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const tgResponse = await fetch(telegramApiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text
      })
    });

    const tgData = await tgResponse.json();

    if (!tgResponse.ok || !tgData.ok) {
      return res.status(502).json({
        ok: false,
        error: tgData.description || "Failed to send message via Telegram Bot API."
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: "Internal server error while processing order."
    });
  }
}
