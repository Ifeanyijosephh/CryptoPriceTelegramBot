const { Telegraf } = require('telegraf');
const { priceCommand } = require('./commands/price');



const TOKEN = '8042700266:AAGV_9NkkEUHm_rU8nHekkoMxTZiAzfJ8Q0';
const bot = new Telegraf(TOKEN);

console.log(TOKEN);

// /start — greet the user
bot.start((ctx) => {
  const name = ctx.from.first_name;
  ctx.reply(
    `👋 Welcome, ${name}!\n\nI can fetch live crypto prices for you.\n\nTry: /price btc`
  );
});

// /help — show available commands
bot.help((ctx) => {
  ctx.reply(
    `📖 *Available Commands:*\n\n` +
    `/price <symbol> — Get live price\n\n` +
    `*Supported coins:*\n` +
    `BTC, ETH, BNB, SOL, XRP, ADA, DOGE, USDT, TON\n\n` +
    `*Examples:*\n` +
    `/price btc\n` +
    `/price eth\n` +
    `/price sol`,
    { parse_mode: 'Markdown' }
  );
});

// /price — get crypto price
bot.command('price', priceCommand);

// Handle unknown commands
bot.on('text', (ctx) => {
  ctx.reply("🤔 I don't understand that. Try /help to see what I can do.");
});

// Start the bot
bot.launch();
console.log('🤖 Crypto bot is running...');

// Graceful shutdown on Ctrl+C
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));