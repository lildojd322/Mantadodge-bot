const { Bot } = require("grammy")

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN)


const getRandomItem = (items) => items[Math.floor(Math.random() * items.length)]



const successMantaPool = [
    { name: "techies", weight: 50 },
    { name: "marci", weight: 25 },
    { name: "monkeyking", weight: 10 },
    { name: "lina", weight: 5 },
    { name: "lion", weight: 4 },
    { name: "slardar", weight: 3 },
    { name: "od", weight: 1.5 },
    { name: "magnus", weight: 1 },
    { name: "axe", weight: 0.5 },
]

const unsuccessfulMantaPool = [
    "axe_fail",
    "lina_fail",
    "magnus_fail",
    "lion_fail",
    "slardar_fail",
    "marci_fail",
    "techies_fail",
    "monkeyking_fail",
    "od_fail",
]



function getWeightedRandom(pool) {
    const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0)
    let random = Math.random() * totalWeight

    for (const item of pool) {
        if (random < item.weight) {
            return item.name
        }
        random -= item.weight
    }
}

bot.hears(/^\/(manta|mantadodge|манта|мантадодж)(@\w+)?$/i, async (ctx) => {

    const isGroup = ctx.chat.type === "group" || ctx.chat.type === "supergroup"
    if (!isGroup) {
        return ctx.reply("только в группах.")
    }

    const replyOptions = {
        reply_parameters: { message_id: ctx.msg.message_id },
    }

    const isSuccess = Math.random() < 0.5

    if (isSuccess) {

        const heroGif = getWeightedRandom(successMantaPool)
        await ctx.reply(
            ` мантадодж (${heroGif})`,
            replyOptions
        )
    } else {
        const failGif = getRandomItem(unsuccessfulMantaPool);
        await ctx.reply(
            `не задоджил (${failGif})`,
            replyOptions
        )
    }
})

bot.catch((err) => {
    console.error("Ошибка бота:", err)
})

bot.start()
console.log("Бот запущен...")