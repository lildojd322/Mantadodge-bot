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
    lina2: "CgACAgIAAxkBAAMwayrbjhvoIPjRuH9a3vhIKlK6QioAAqqmAAIZ31hJChyXJSO27m49BA",
    lion: "CgACAgIAAxkBAAN5ayFXLTGnR7-hH1G7YSXsLqePVs8AAk-tAAKiwhBJsY_BmRkvw2g9BA",
    lion2: "CgACAgIAAxkBAAM6ayrclYI4ZT-yJvrkLb-QEoh7eeUAArKmAAIZ31hJ5rkm8-aI3P89BA",
    slardar: "CgACAgIAAxkBAANxayFXKwABYirqYPsJpEvxf1VHMpzvAAJLrQACosIQSRI98SWFrhcVPQQ",
    od: "CgACAgIAAxkBAANvayFXI1sZm4akqTrON98zVpHjRUgAAkqtAAKiwhBJW3Nia-UZZCs9BA",
    magnus: "CgACAgIAAxkBAAN7ayFXLQPYTbvlBNBXKyscAAFRiIHqAAJQrQACosIQSZDKw0nb7oHgPQQ",
    axe: "CgACAgIAAxkBAAN1ayFXLN58i5GkTHOMgSqYgXfLjqAAAk2tAAKiwhBJP-wCCrBUARk9BA",
    spiritbreaker: "CgACAgIAAxkBAANCayrfZCY6R_UoxvQUEAwhjka0P2AAAsymAAIZ31hJX0z_YAd_EO89BA",
    dawnbreaker: "CgACAgIAAxkBAAMqayrbgc0_2KF6GaXdlUklvcjlH6sAAqamAAIZ31hJH9GyOHH860c9BA",
    centaur: "CgACAgIAAxkBAAMsayrbhJN4bZhrv0qyzBzW5_JKnR8AAqemAAIZ31hJCWXL7Ozn_KU9BA",
    kunkka: "CgACAgIAAxkBAANEayrfZK5hxPLMYnECPggBr_pg9KwAAs2mAAIZ31hJrHocUUMScl49BA",
    sven: "CgACAgIAAxkBAAMyayrbkqNGGZ1A8CRV26JRD6gq8tYAAqumAAIZ31hJ3Qec0W5T5089BA",
    eldertitan: "CgACAgIAAxkBAAM0ayrblVlTfHb3Hyfzt5AYYJW-750AAq2mAAIZ31hJ45OcIlzNHzE9BA",
    earthshaker: "CgACAgIAAxkBAAM2ayrbmyCCRuReFnvn-LORzAjGquAAAq6mAAIZ31hJoaXoIWILWvk9BA",

    // unsuccess
    axe_fail: "CgACAgIAAxkBAAN_ayFXoJBjVmYXH3WRI6DmxUjQxucAAlqtAAKiwhBJ1ZjKusJL8Jo9BA",
    lina_fail: "CgACAgIAAxkBAAOBayFXr-Mx7_btFhlwdpUCEhFXtFUAAl2tAAKiwhBJ4-1_1cbhmtA9BA",
    lina2_fail: "CgACAgIAAxkBAAMeayra-e22CDkvo6azVIJl42rlkAADm6YAAhnfWEmZltNaTm02HD0E",
    magnus_fail: "CgACAgIAAxkBAAOMayFX_S5VBSL1YeYrxiePi6aJ4QkAAmitAAKiwhBJOWjbNLuj5eM9BA",
    lion_fail: "CgACAgIAAxkBAAODayFXr1tEIGiOnJ-hvZriRVzFFRwAAl6tAAKiwhBJtnPug5surBI9BA",
    lion2_fail: "CgACAgIAAxkBAAMgayra_HGN6as_PZdqrggTUBpI0g4AApymAAIZ31hJrhGk7ZiV_dc9BA",
    slardar_fail: "CgACAgIAAxkBAAOHayFXsOjwbp2a400Ge78SCEMMx0cAAmCtAAKiwhBJe8NQiGU34E09BA",
    marci_fail: "CgACAgIAAxkBAAOOayFX_6x0RPwBisElgih7b1gV9GEAAmmtAAKiwhBJxnqiyPSQz9U9BA",
    monkeyking_fail: "CgACAgIAAxkBAAOQayFX_9LPjVvvgKwOwPSo-2C_0SkAAmqtAAKiwhBJqq7yuNbEaaQ9BA",
    od_fail: "CgACAgIAAxkBAAOFayFXsKYIWlhyJu6TTVRuIM9TIAADX60AAqLCEEmX961tqvQocj0E",
    spiritbreaker_fail: "CgACAgIAAxkBAAMWayra5SpttmPOKDT5gSidJqOW_AIAApamAAIZ31hJJp7S1YcpfTY9BA",
    dawnbreaker_fail: "CgACAgIAAxkBAAMYayra61b5yGES4x5YuSVxWwNavswAApemAAIZ31hJ5mQH_VFwM9s9BA",
    centaur_fail: "CgACAgIAAxkBAAMaayra78q0ohgmdZ-J3Fs-bFz6F5QAApimAAIZ31hJmi-wJdyy2BY9BA",
    kunkka_fail: "CgACAgIAAxkBAAMcayra8zy85IuUCRn0GFW-gLqhmGYAApqmAAIZ31hJqFaH35oWNlE9BA",
    sven_fail: "CgACAgIAAxkBAAMiayra_2l3z4Ec-1qiRcNQTtHq9oUAAp6mAAIZ31hJ3ilbiz8CPeM9BA",
    eldertitan_fail: "CgACAgIAAxkBAAMkayrbBCOdaZJRqYgFqODIrJ5zS8MAAp-mAAIZ31hJMImwiepdb9k9BA",
    earthshaker_fail: "CgACAgIAAxkBAAMmayrbCkGAyX4QuddWAAE6j4HdlqCsAAKgpgACGd9YSaiDIdHpGpG-PQQ",
}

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
    console.error("Ошибка бота:", err)
})

bot.start()
console.log("Бот запущен...")



const http = require("http")

http.createServer((req, res) => {
    res.writeHead(200)
    res.end("Bot is alive")
}).listen(process.env.PORT || 3000, "0.0.0.0")
