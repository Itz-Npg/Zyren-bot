import {
    AuditLogEvent,
    ChannelType,
    EmbedBuilder,
  } from 'discord.js';
  import { isBotOwner } from '../utils/isBotOwner.js';
  import emojis from '../config/emojis.js';
  import { sleep } from '../utils/soja.js';
  import { getAuditExecutor } from '../utils/getExecutor.js';
  
  export const data = {
    /**
     * @param {import('../base/Cryptora').Cryptora} client 
     */
    async execute(client) {
      client.on('channelDelete', async (channel) => {
        if (!channel.guild || channel.isThread()) return;
        const guild = channel.guild;
        const event = 'antiChannelDelete';
  
        const antinukeData = await client.antinukeDB.get(`antinukeData_${guild.id}`);
        if (!antinukeData?.enabled) return;
  
        const extraOwners = antinukeData.extraOwners || [];
        const whitelisted = antinukeData.whitelisted || {};
        const punishment = antinukeData.punishment || 'ban';
  
        await sleep(200);
  
        const executor = await getAuditExecutor(guild, AuditLogEvent.ChannelDelete, channel.id);
        if (!executor) return;
  
        if (
          executor.id === client.user.id ||
          executor.id === guild.ownerId ||
          isBotOwner(executor.id) ||
          extraOwners.includes(executor.id) ||
          whitelisted[executor.id]?.events?.includes(event)
        ) return;
  
        let actionTaken = '';
        try {
          const executorMember = await guild.members.fetch(executor.id).catch(() => null);
          if (executorMember) {
            switch (punishment) {
              case 'kick':
                if (executorMember.kickable) {
                  await executorMember.kick('Cryptora Antinuke System | Anti Channel Delete');
                  actionTaken = 'Kicked';
                }
                break;
              case 'ban':
              default:
                if (executorMember.bannable) {
                  await executorMember.ban({ reason: 'Cryptora Antinuke System | Anti Channel Delete' });
                  actionTaken = 'Banned';
                } else if (executorMember.manageable) {
                  await executorMember.roles.set([]);
                  await executorMember.timeout(1000 * 60 * 60 * 24 * 26, 'Cryptora Antinuke System | Anti Channel Delete');
                  actionTaken = 'Roles Removed (Fallback)';
                }
                break;
            }
          }
        } catch (err) {
        }
  
        let recreated = false;
        try {
            switch (channel.type) {
                case ChannelType.GuildText:
                  await guild.channels.create({
                    name: channel.name,
                    type: ChannelType.GuildText,
                    topic: channel.topic || undefined,
                    nsfw: channel.nsfw,
                    rateLimitPerUser: channel.rateLimitPerUser,
                    position: channel.rawPosition,
                    parent: channel.parentId,
                    permissionOverwrites: channel.permissionOverwrites.cache,
                    reason: 'Cryptora Antinuke System | Channel Recovered'
                  });
                  recreated = true;
                  break;
              
                case ChannelType.GuildVoice:
                  await guild.channels.create({
                    name: channel.name,
                    type: ChannelType.GuildVoice,
                    bitrate: channel.bitrate,
                    userLimit: channel.userLimit,
                    rtcRegion: channel.rtcRegion,
                    videoQualityMode: channel.videoQualityMode,
                    position: channel.rawPosition,
                    parent: channel.parentId,
                    permissionOverwrites: channel.permissionOverwrites.cache,
                    reason: 'Cryptora Antinuke System | Channel Recovered'
                  });
                  recreated = true;
                  break;
              
                case ChannelType.GuildForum:
                  await guild.channels.create({
                    name: channel.name,
                    type: ChannelType.GuildForum,
                    topic: channel.topic || undefined,
                    position: channel.rawPosition,
                    parent: channel.parentId,
                    permissionOverwrites: channel.permissionOverwrites.cache,
                    reason: 'Cryptora Antinuke System | Channel Recovered',
                    availableTags: channel.availableTags,
                    defaultReactionEmoji: channel.defaultReactionEmoji,
                    defaultThreadRateLimitPerUser: channel.defaultThreadRateLimitPerUser,
                    defaultSortOrder: channel.defaultSortOrder
                  });
                  recreated = true;
                  break;
              
                case ChannelType.GuildAnnouncement:
                  await guild.channels.create({
                    name: channel.name,
                    type: ChannelType.GuildAnnouncement,
                    topic: channel.topic || undefined,
                    nsfw: channel.nsfw,
                    position: channel.rawPosition,
                    parent: channel.parentId,
                    permissionOverwrites: channel.permissionOverwrites.cache,
                    reason: 'Cryptora Antinuke System | Channel Recovered'
                  });
                  recreated = true;
                  break;
              
                case ChannelType.GuildStageVoice:
                  await guild.channels.create({
                    name: channel.name,
                    type: ChannelType.GuildStageVoice,
                    bitrate: channel.bitrate,
                    userLimit: channel.userLimit,
                    rtcRegion: channel.rtcRegion,
                    position: channel.rawPosition,
                    parent: channel.parentId,
                    permissionOverwrites: channel.permissionOverwrites.cache,
                    reason: 'Cryptora Antinuke System | Channel Recovered'
                  });
                  recreated = true;
                  break;
              
                case ChannelType.GuildCategory:
                  await guild.channels.create({
                    name: channel.name,
                    type: ChannelType.GuildCategory,
                    position: channel.rawPosition,
                    permissionOverwrites: channel.permissionOverwrites.cache,
                    reason: 'Cryptora Antinuke System | Channel Recovered'
                  });
                  recreated = true;
                  break;
              
                default:
                  console.log('Unhandled channel type:', channel.type);
                  break;
            }
        } catch(err) {
            recreated = false;
          }
  
        const logChannelId = antinukeData.logsChannel;
        if (logChannelId) {
          const logChannel = guild.channels.cache.get(logChannelId) || await guild.channels.fetch(logChannelId).catch(() => null);
          if (logChannel) {
            const embed = new EmbedBuilder()
              .setColor(client.color)
              .setTitle('Anti-Channel Delete Triggered')
              .setDescription(
                `${emojis.user} **Executor**: <@${executor.id}> (${executor.tag})\n` +
                `${emojis.channel} **Channel**: \`${channel.name}\` (${channel.id})\n` +
                `${emojis.action} **Action Taken**: ${actionTaken || 'No Action'}\n` +
                `${emojis.gear} **Channel Recreated**: ${recreated ? emojis.tick : emojis.cross}`
              )
              .setTimestamp();
  
            await logChannel.send({ embeds: [embed] }).catch(() => null);
          }
        }
      });
    }
  };
  