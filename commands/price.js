const { getCryptoPrice } = require('../services/cryptoService');

async function priceCommand(ctx) {
  // Extract the coin symbol from the message e.g "/price btc"
  const args = ctx.message.text.split(' ');
  const symbol = args[1];

  if (!symbol) {
    return ctx.reply(
      '❌ Please provide a coin symbol.\n\nExample: /price btc'
    );
  }

  // Let user know we are fetching
  const loadingMsg = await ctx.reply('Getting Price... ⏳');

  try {
    const coin = await getCryptoPrice(symbol);

    if (!coin) {
      return ctx.telegram.editMessageText(
        ctx.chat.id,
        loadingMsg.message_id,
        null,
        `❌ Coin "${symbol.toUpperCase()}" not found. Try: btc, eth, sol, bnb, doge`
      );
    }

    // Format the 24h change with an arrow
    const changeIcon = coin.change24h >= 0 ? '🟢' : '🔴';
    const changeFormatted = coin.change24h.toFixed(2);

    // Format large numbers nicely
    const formatNumber = (num) => num.toLocaleString('en-US');

    const message = `
💰 *${coin.name} (${coin.symbol})*

💵 Price: *$${formatNumber(coin.price)}*
${changeIcon} 24h Change: *${changeFormatted}%*
📊 Market Cap: *$${formatNumber(Math.round(coin.marketCap))}*

🕐 _Updated just now_
    `;

    // Edit the "fetching" message with the actual result
    ctx.telegram.editMessageText(
      ctx.chat.id,
      loadingMsg.message_id,
      null,
      message,
      { parse_mode: 'Markdown' }
    );

  } catch (error) {
    console.error('Error fetching price:', error.message);
    ctx.telegram.editMessageText(
      ctx.chat.id,
      loadingMsg.message_id,
      null,
      '❌ Something went wrong fetching the price. Please try again.'
    );
  }
}

module.exports = { priceCommand };