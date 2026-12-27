const { Bot } = require("grammy")
const http = require("http")

const { updatePlayerStats } = require("./db")


const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN)
const getRandomItem = (items) => items[Math.floor(Math.random() * items.length)]

const cooldowns = new Map()
const COOLDOWN_SECONDS = 34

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
    techies: "CgACAgIAAxkBAANzayFXK6Ojy6qcOg-scpTMAnecOi0AAkytAAKiwhBJ51Ji2P6GEyI9BA",
    marci: "CgACAgIAAxkBAAN9ayFXLn9nV25WOCLi-qXjCWPKAAGOAAJRrQACosIQSYpviEvqHhgvPQQ",
    monkeyking: "CgACAgIAAxkBAAOSayFYGbFo_76QFLMXiDl4TA_xRMMAAmytAAKiwhBJdY-O3XWO8049BA",
    lina: "CgACAgIAAxkBAAN3ayFXLJHDvjGJi1LDjggc5qn0cv8AAk6tAAKiwhBJifFG8Eo3lHU9BA",
    lina2: "CgACAgIAAxkBAAIBe2sq4hOG6AABHjUP81lq48OH8oNd2gACFLQAAqKrWUlmkNJ2cTszdD0E",
    lion: "CgACAgIAAxkBAAN5ayFXLTGnR7-hH1G7YSXsLqePVs8AAk-tAAKiwhBJsY_BmRkvw2g9BA",
    lion2: "CgACAgIAAxkBAAIBh2sq4nDZ2Q7i4tavebtZqBIgmv50AAIctAACoqtZSd0PwpElW1_FPQQ",
    slardar: "CgACAgIAAxkBAANxayFXKwABYirqYPsJpEvxf1VHMpzvAAJLrQACosIQSRI98SWFrhcVPQQ",
    od: "CgACAgIAAxkBAANvayFXI1sZm4akqTrON98zVpHjRUgAAkqtAAKiwhBJW3Nia-UZZCs9BA",
    magnus: "CgACAgIAAxkBAAN7ayFXLQPYTbvlBNBXKyscAAFRiIHqAAJQrQACosIQSZDKw0nb7oHgPQQ",
    axe: "CgACAgIAAxkBAAN1ayFXLN58i5GkTHOMgSqYgXfLjqAAAk2tAAKiwhBJP-wCCrBUARk9BA",
    spiritbreaker: "CgACAgIAAxkBAAIBc2sq4g--z9DziMoIh7-7TPhLPl2iAAIQtAACoqtZSQ036M5exchrPQQ",
    dawnbreaker: "CgACAgIAAxkBAAIBdWsq4hAdsTigR7RhQCTPlwU8degrAAIRtAACoqtZSX1FzHKz6HCKPQQ",
    centaur: "CgACAgIAAxkBAAIBd2sq4hHWL7ikkMsAAfdDl3dyL-ZU_wACErQAAqKrWUmGG8QGQekkqT0E",
    kunkka: "CgACAgIAAxkBAAIBeWsq4hF1Pw77ObVxT4sqznO1Vn4WAAITtAACoqtZSf0FW0UVwVuIPQQ",
    sven: "CgACAgIAAxkBAAIBhWsq4k047cS8xOUtTkg5EU9lvbJQAAIbtAACoqtZSUIQVYx5wpWUPQQ",
    eldertitan: "CgACAgIAAxkBAAIBgWsq4hRuJsvf0zfLR3-fug99w7L3AAIXtAACoqtZSfzEwRv48dg4PQQ",
    earthshaker: "CgACAgIAAxkBAAIBg2sq4hSEz820txTRJZrAqgxhGomhAAIYtAACoqtZSUp9LMJ86QABYD0E",
    axe_fail: "CgACAgIAAxkBAAN_ayFXoJBjVmYXH3WRI6DmxUjQxucAAlqtAAKiwhBJ1ZjKusJL8Jo9BA",
    lina_fail: "CgACAgIAAxkBAAOBayFXr-Mx7_btFhlwdpUCEhFXtFUAAl2tAAKiwhBJ4-1_1cbhmtA9BA",
    lina2_fail: "CgACAgIAAxkBAAIBtWsq4qargdhjGvvceV1FDTLDydjAAAI2tAACoqtZSWWQqGNyS-l_PQQ",
    magnus_fail: "CgACAgIAAxkBAAOMayFX_S5VBSL1YeYrxiePi6aJ4QkAAmitAAKiwhBJOWjbNLuj5eM9BA",
    lion_fail: "CgACAgIAAxkBAAODayFXr1tEIGiOnJ-hvZriRVzFFRwAAl6tAAKiwhBJtnPug5surBI9BA",
    lion2_fail: "CgACAgIAAxkBAAIBt2sq4qfgmHZMUYfpXubcJ7MoWPftAAI4tAACoqtZSWJl-PD23cw9PQQ",
    slardar_fail: "CgACAgIAAxkBAAOHayFXsOjwbp2a400Ge78SCEMMx0cAAmCtAAKiwhBJe8NQiGU34E09BA",
    marci_fail: "CgACAgIAAxkBAAOOayFX_6x0RPwBisElgih7b1gV9GEAAmmtAAKiwhBJxnqiyPSQz9U9BA",
    monkeyking_fail: "CgACAgIAAxkBAAOQayFX_9LPjVvvgKwOwPSo-2C_0SkAAmqtAAKiwhBJqq7yuNbEaaQ9BA",
    od_fail: "CgACAgIAAxkBAAOFayFXsKYIWlhyJu6TTVRuIM9TIAADX60AAqLCEEmX961tqvQocj0E",
    spiritbreaker_fail: "CgACAgIAAxkBAAIBrWsq4qMIXqsLNXAyLexUFsa_69XkAAIytAACoqtZSUl5xzo7Y836PQQ",
    dawnbreaker_fail: "CgACAgIAAxkBAAIBr2sq4qQ9LlY1EWUTQoQpwXHqKSnKAAIztAACoqtZSc0ZswtjTlyOPQQ",
    centaur_fail: "CgACAgIAAxkBAAIBsWsq4qX9Pp8LM11CvoMpl3-Zj1rBAAI0tAACoqtZSTpkfeH6Y11HPQQ",
    kunkka_fail: "CgACAgIAAxkBAAIBs2sq4qWE7XnbyypvKGB7Rb0yjXEcAAI1tAACoqtZSX1OcO5kI11bPQQ",
    sven_fail: "CgACAgIAAxkBAAIBwWsq4t6brGqKPQTXpBbIokvP2PW4AAI9tAACoqtZSVReW3h0BW8iPQQ",
    eldertitan_fail: "CgACAgIAAxkBAAIBv2sq4tKIkMx8aoeOfQvqz9jhM7B2AAI8tAACoqtZSTWr_iapSQ9RPQQ",
    earthshaker_fail: "CgACAgIAAxkBAAIBvWsq4qj8TVakffS3GZALkQHhT0WmAAI7tAACoqtZSZv74l8WUSsePQQ",
}

bot.hears(/^\/(manta|mantadodge|манта|мантадодж)(@\w+)?$/i, async (ctx) => {
    const isGroup = ctx.chat.type === "group" || ctx.chat.type === "supergroup"
    if (!isGroup) {
        return ctx.reply("только в группах.")
    }

    const key = `${ctx.chat.id}_${ctx.from.id}`
    const now = Date.now()
    const lastUsed = cooldowns.get(key) || 0
    const timePassed = now - lastUsed

    if (timePassed < COOLDOWN_SECONDS * 1000) {
        const secondsLeft = ((COOLDOWN_SECONDS * 1000 - timePassed) / 1000).toFixed(1)
        return ctx.reply(`Recharging... ${secondsLeft}`, {
            reply_parameters: { message_id: ctx.msg.message_id },
        })
    }

    cooldowns.set(key, now)

    const isSuccess = Math.random() < 0.52
    const pool = isSuccess ? successMantaPool : unsuccessfulMantaPool
    const chosenGif = getRandomItem(pool)

    const playerName = ctx.from.first_name || ctx.from.username || "Игрок"
    const stats = await updatePlayerStats(ctx.chat.id, ctx.from.id, playerName, isSuccess)



    const caption = isSuccess
        ? `🤑 мантадодж 🤑\n${stats.mmr} ммр`
        : `💀 не задоджил 💀\n${stats.mmr} ммр`


    await ctx.replyWithAnimation(gifs[chosenGif], {
        caption,
        reply_parameters: { message_id: ctx.msg.message_id },
    })
})

bot.catch((err) => {
    console.error("Ошибка бота:", err.message)
})

http
    .createServer((req, res) => {
        res.writeHead(200)
        res.end("Bot is alive")
    })
    .listen(process.env.PORT || 3000, "0.0.0.0")

async function startBot() {
    try {
        await bot.start({
            onStart: () => console.log("Бот запущен..."),
        })
    } catch (err) {
        if (err.error_code === 409) {
            setTimeout(startBot, 5000)
        } else {
            console.error("ошибка:", err.message)
            process.exit(1)
        }
    }
}

startBot()
