const { Pool } = require("pg")

const globalForPg = global

const SUCCESS_MMR_CHANGE = 25
const UNSUCCESS_MMR_CHANGE = -20

const pool =
    globalForPg.pgPool ||
    new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false },
    })

if (process.env.NODE_ENV !== "production") {
    globalForPg.pgPool = pool
}


async function updatePlayerStats(chatId, userId, name, isSuccess) {
    const mmrChange = isSuccess ? SUCCESS_MMR_CHANGE : UNSUCCESS_MMR_CHANGE
    const winInc = isSuccess ? 1 : 0
    const lossInc = isSuccess ? 0 : 1

    const res = await pool.query(
        `
    INSERT INTO players (chat_id, user_id, name, mmr, wins, losses, updated_at)
    VALUES ($1, $2, $3, GREATEST(0, 1000 + $4), $5, $6, NOW())
    ON CONFLICT (chat_id, user_id)
    DO UPDATE SET
      name = EXCLUDED.name,
      mmr = GREATEST(0, players.mmr + $4),
      wins = players.wins + $5,
      losses = players.losses + $6,
      updated_at = NOW()
    RETURNING mmr, wins, losses
    `,
        [chatId, userId, name, mmrChange, winInc, lossInc]
    )

    return {
        mmrChange,
        ...res.rows[0],
    }
}
module.exports = {
    pool,
    updatePlayerStats,
}