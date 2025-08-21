import { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, SlashCommandBuilder } from 'discord.js';
import config from '../../../config/config.js';

export const data = {
    data: new SlashCommandBuilder()
        .setName('invite')
        .setDescription('Get the invite link for Cryptora.'),
    /**
     * @param {import('discord.js').CommandInteraction} interaction
     * @param {import('../../base/Cryptora').Cryptora} client
     */
    async execute(interaction, client) {
        const supportEmbed = new EmbedBuilder()
            .setColor(client.color)
            .setAuthor({ 
                name: `${client.user.username} Support`,
                iconURL: client.user.displayAvatarURL({ dynamic: true })
            })
            .setDescription(`If you need help, please visit our Support Server`)
            .setFooter({
                text: `Requested by ${interaction.user.tag}`,
                iconURL: interaction.user.displayAvatarURL({ dynamic: true })
            });

        const supportButton = new ButtonBuilder()
            .setLabel('Support Server')
            .setStyle(ButtonStyle.Link)
            .setURL(config.links.supportServer);

        const row = new ActionRowBuilder().addComponents(supportButton);

        await interaction.reply({ embeds: [supportEmbed], components: [row] });
    }
};
