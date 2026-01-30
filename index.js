const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');

// --- SISTEMA DE SUPORTE DE VIDA (EXPRESS) ---
const app = express();
app.get('/', (req, res) => res.send('Bot está vivo!'));
app.listen(3000, () => console.log('Servidor HTTP pronto.'));

// --- CÉREBRO DO BOT (DISCORD) ---
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

// Pega o token das "Environment Variables" do Render
const TOKEN = process.env.DISCORD_TOKEN; 

client.once('ready', () => {
    console.log(`💀 Bot online como: ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
    // Procura o canal
    const channel = member.guild.channels.cache.find(ch => 
        ch.name === 'boas-vindas' || ch.name === 'geral'
    );

    if (!channel) {
        console.log(`FALHA: Sem canal de boas-vindas em ${member.guild.name}.`);
        return;
    }

    const mensagem = `Olhem só quem chegou... ${member}. Sobreviva se puder.`;

    try {
        await channel.send(mensagem);
    } catch (error) {
        console.error(`Erro ao enviar: ${error}`);
    }
});

client.login(TOKEN);
