const { Bot } = require("grammy")

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN)


let randomCount = Math.floor(Math.random() * 10)

let randomIndex

const successManta = ['axe', 'techies', 'monkeyking', 'lina', 'slardar', 'magnus', 'lina2', 'lion', 'od', 'dw', 'marci']
const unsuccessfulManta = ['axe', 'techies', 'monkeyking', 'lina', 'slardar', 'magnus', 'lina2', 'lion', 'od', 'dw', 'marci']


bot.command(["mantadodge", 'manta'], async (ctx) => {
    randomIndex = 0
    randomCount = 0
    if (ctx.chat.type === "group" || ctx.chat.type === "supergroup") {
        const userName = ctx.from.first_name

        randomCount = Math.floor(Math.random() * 10)
        if (randomCount > 4) {
            let randomIndex = Math.floor(Math.random() * successManta.length)
            const gif = successManta[randomIndex]
            await ctx.reply(`мантадодж!`, {
                reply_to_message_id: ctx.message.message_id,
            })
        } else {
            let randomIndex = Math.floor(Math.random() * unsuccessfulManta.length)
            const gif = unsuccessfulManta[randomIndex]
            await ctx.reply(`неуспешный мантадодж!`, {
                reply_to_message_id: ctx.message.message_id,
            })
        }


    } else {
        await ctx.reply("только в группе")
    }





})


bot.catch((err) => {
    console.error("error:", err)
})


bot.start()
console.log("skok...")