const { Bot } = require("grammy")

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN)

const getRandomItem = (items) => items[Math.floor(Math.random() * items.length)]

const successMantaPool = [
    "techies",
    "marci",
    "monkeyking",
    "lina",
    "lina2",
    "lion",
    "lion2",
    "slardar",
    "od",
    "magnus",
    "axe",
    "spiritbreaker",
    "dawnbreaker",
    "centaur",
    "kunkka",
    "sven",
    "eldertitan",
    "earthshaker",
]

const unsuccessfulMantaPool = [
    "axe_fail",
    "lina_fail",
    "lina2_fail",
    "magnus_fail",
    "lion_fail",
    "lion2_fail",
    "slardar_fail",
    "marci_fail",
    "monkeyking_fail",
    "od_fail",
    "spiritbreaker_fail",
    "dawnbreaker_fail",
    "centaur_fail",
    "kunkka_fail",
    "sven_fail",
    "eldertitan_fail",
    "earthshaker_fail",
]

const gifs = {
    // success
    techies: "CgACAgIAAxkBAANzayFXK6Ojy6qcOg-scpTMAnecOi0AAkytAAKiwhBJ51Ji2P6GEyI9BA",
    marci: "CgACAgIAAxkBAAN9ayFXLn9nV25WOCLi-qXjCWPKAAGOAAJRrQACosIQSYpviEvqHhgvPQQ",
    monkeyking: "CgACAgIAAxkBAAOSayFYGbFo_76QFLMXiDl4TA_xRMMAAmytAAKiwhBJdY-O3XWO8049BA",
    lina: "CgACAgIAAxkBAAN3ayFXLJHDvjGJi1LDjggc5qn0cv8AAk6tAAKiwhBJifFG8Eo3lHU9BA",
    lina2: "",
    lion: "CgACAgIAAxkBAAN5ayFXLTGnR7-hH1G7YSXsLqePVs8AAk-tAAKiwhBJsY_BmRkvw2g9BA",
    lion2: "",
    slardar: "CgACAgIAAxkBAANxayFXKwABYirqYPsJpEvxf1VHMpzvAAJLrQACosIQSRI98SWFrhcVPQQ",
    od: "CgACAgIAAxkBAANvayFXI1sZm4akqTrON98zVpHjRUgAAkqtAAKiwhBJW3Nia-UZZCs9BA",
    magnus: "CgACAgIAAxkBAAN7ayFXLQPYTbvlBNBXKyscAAFRiIHqAAJQrQACosIQSZDKw0nb7oHgPQQ",
    axe: "CgACAgIAAxkBAAN1ayFXLN58i5GkTHOMgSqYgXfLjqAAAk2tAAKiwhBJP-wCCrBUARk9BA",
    spiritbreaker: "",
    dawnbreaker: "",
    centaur: "",
    kunkka: "",
    sven: "",
    eldertitan: "",
    earthshaker: "",

    // unsuccess
    axe_fail: "CgACAgIAAxkBAAN_ayFXoJBjVmYXH3WRI6DmxUjQxucAAlqtAAKiwhBJ1ZjKusJL8Jo9BA",
    lina_fail: "CgACAgIAAxkBAAOBayFXr-Mx7_btFhlwdpUCEhFXtFUAAl2tAAKiwhBJ4-1_1cbhmtA9BA",
    lina2_fail: "",
    magnus_fail: "CgACAgIAAxkBAAOMayFX_S5VBSL1YeYrxiePi6aJ4QkAAmitAAKiwhBJOWjbNLuj5eM9BA",
    lion_fail: "CgACAgIAAxkBAAODayFXr1tEIGiOnJ-hvZriRVzFFRwAAl6tAAKiwhBJtnPug5surBI9BA",
    lion2_fail: "",
    slardar_fail: "CgACAgIAAxkBAAOHayFXsOjwbp2a400Ge78SCEMMx0cAAmCtAAKiwhBJe8NQiGU34E09BA",
    marci_fail: "CgACAgIAAxkBAAOOayFX_6x0RPwBisElgih7b1gV9GEAAmmtAAKiwhBJxnqiyPSQz9U9BA",
    monkeyking_fail: "CgACAgIAAxkBAAOQayFX_9LPjVvvgKwOwPSo-2C_0SkAAmqtAAKiwhBJqq7yuNbEaaQ9BA",
    od_fail: "CgACAgIAAxkBAAOFayFXsKYIWlhyJu6TTVRuIM9TIAADX60AAqLCEEmX961tqvQocj0E",
    spiritbreaker_fail: "",
    dawnbreaker_fail: "",
    centaur_fail: "",
    kunkka_fail: "",
    sven_fail: "",
    eldertitan_fail: "",
    earthshaker_fail: "",
}


bot.chatType("private").on(["message:animation", "message:video"], async (ctx) => {
    const media = ctx.message.animation || ctx.message.video
    await ctx.reply(`<code>${media.file_id}</code>`, { parse_mode: "HTML" })
})

bot.hears(/^\/(manta|mantadodge|манта|мантадодж)(@\w+)?$/i, async (ctx) => {
    const isGroup = ctx.chat.type === "group" || ctx.chat.type === "supergroup"
    if (!isGroup) {
        return ctx.reply("только в группах.")
    }

    const isSuccess = Math.random() < 0.5
    const pool = isSuccess ? successMantaPool : unsuccessfulMantaPool
    const chosenGif = getRandomItem(pool)
    const caption = isSuccess ? `🤑 мантадодж 🤑` : `💀 не задоджил 💀`

    await ctx.replyWithAnimation(gifs[chosenGif], {
        caption,
        reply_parameters: { message_id: ctx.msg.message_id },
    })
})

bot.catch((err) => {
    console.error("Ошибка бота:", err.message)
})

const http = require("http")

http.createServer((req, res) => {
    res.writeHead(200)
    res.end("Bot is alive")
}).listen(process.env.PORT || 3000, "0.0.0.0")

async function startBot() {
    try {
        await bot.start({
            onStart: () => console.log("Бот запущен..."),
        })
    } catch (err) {
        if (err.error_code === 409) {
            setTimeout(startBot, 5000)
        } else {
            console.error("Критическая ошибка:", err.message)
            process.exit(1)
        }
    }
}

startBot()
