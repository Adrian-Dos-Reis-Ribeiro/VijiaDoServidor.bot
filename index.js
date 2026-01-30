const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');

console.log('--- [INICIO] Sistema Iniciando... ---');

// 1. Verificação de Token (Sem mostrar o token no log)
const TOKEN = process.env.DISCORD_TOKEN;
if (!TOKEN) {
    console.error('--- [ERRO CRÍTICO] Variável DISCORD_TOKEN não existe no Render! ---');
} else {
    // Mostra só os 5 primeiros caracteres pra confirmar que não está vazio
    console.log(`--- [INFO] Token detectado: ${TOKEN.substring(0, 5)}... (Oculto) ---`);
}

// 2. Servidor Web (Impedir que o Render durma)
const app = express();
app.get('/', (req, res) => res.send('Bot Discord Operacional.'));
app.listen(3000, () => console.log('--- [INFO] Servidor HTTP pronto na porta 3000 ---'));

// 3. Cliente Discord
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

client.once('ready', () => {
    console.log('----------------------------------------------------');
    console.log(`--- [SUCESSO] 💀 Bot online como: ${client.user.tag} ---`);
    console.log('----------------------------------------------------');
});

// Tratamento de erros de login
client.on('error', error => console.error('--- [ERRO DISCORD] ---', error));

client.login(TOKEN).catch(err => {
    console.error('--- [FALHA NO LOGIN] O Token foi rejeitado pelo Discord! ---');
    console.error('Motivo:', err.message);
    console.error('Verifique se o token no Render está idêntico ao do Developer Portal.');
});
