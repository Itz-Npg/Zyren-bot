import dotenv from "dotenv";
dotenv.config();

const config = {
    token: "MTMzNjcyODQwNTAyMTk1MDA3Ng.G4Uv3m.ULoWL26JHZ-2AU1m_cCyawijzGSlhKqziy6cb4" || process.env.TOKEN,
    clientId: "1336728405021950076" || process.env.CLIENT_ID,
    prefix: '-',
    color: 2829616,
    owners: [
        '1052620216443601076',
        '845882321382801439'
    ],
    links: {
        supportServer: "https://discord.gg/aq8BHc2Q",
    },
    webhooks: {
        error: "https://discordapp.com/api/webhooks/1406246759230869605/Hq81yIfQr3ApFOu77ZszhGxc9M3wTqB_lhoopS0p8a8x8-mu_3X7aO4e66aDrFyh6hrI",
    },
    spotify: {
        id: '55bcd0f038b849bd866ddf7319c5d637',
        secret: 'd461a94b021748d2baa8a84733c024a0'
    }
};

export default config;
