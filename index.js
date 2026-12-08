const { Bot } = require("grammy")

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN)


bot.command("mantadodge", async (ctx) => {

    if (ctx.chat.type === "group" || ctx.chat.type === "supergroup") {
        const userName = ctx.from.first_name


        await ctx.reply(`mantadodge`, {
            reply_to_message_id: ctx.message.message_id,
        })
    } else {
        await ctx.reply("только в группе")
    }
});


bot.catch((err) => {
    console.error("error:", err)
})


bot.start()
console.log("skok...")