import { Guild, GuildManager } from "discord.js";
import { Cryptora } from "../base/Cryptora.js";

/**
 * 
 * @param {Guild} guild 
 * @param {GuildManager} member 
 * @param {Cryptora} client 
 */
export async function handleAutoRole(guild, member, client) {
    const autoroleData = await client.autoroleDB.get(`autoroleData_${guild.id}`) || {};

    const botAutoroles = autoroleData.bots || [];
    const humanAutoroles = autoroleData.humans || [];

    const isBot = member.user.bot;

    const rolesToAdd = isBot ? botAutoroles : humanAutoroles;
    if (!rolesToAdd || rolesToAdd.length === 0) return;

    rolesToAdd.forEach(r => {
        role = guild.roles.cache.get(r) || guild.roles.fetch(r).catch(() => {});
        if (role) {
            setTimeout(() => {
                member.roles.add(role).catch(() => {});
            }, 1000);
        }
    });
}