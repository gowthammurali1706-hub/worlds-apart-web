import { ApplicationRecord } from './types';

/**
 * Sends a rich Discord notification embed to the configured staff webhook for channel 1541427034805370930.
 */
export async function sendDiscordNotification(app: ApplicationRecord): Promise<boolean> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl || webhookUrl.trim() === '' || webhookUrl.includes('YOUR_DISCORD_WEBHOOK')) {
    console.log(
      `[Discord Integration] Webhook URL not set. Application ${app.id} (${app.minecraftUsername}) saved to database. Add DISCORD_WEBHOOK_URL to .env.local to enable instant channel notification (Target Channel: 1541427034805370930).`
    );
    return false;
  }

  const avatarUrl = `https://mc-heads.net/avatar/${encodeURIComponent(app.minecraftUsername)}/100.png`;

  const embed = {
    title: `📜 NEW CITIZENSHIP APPLICATION: ${app.id}`,
    description: `A new candidate has filed their citizenship dossier for **Worlds Apart**.\nTarget Channel: <#1541427034805370930>`,
    color: 0x0284c7, // Electric Cyan/Blue
    thumbnail: {
      url: avatarUrl,
    },
    fields: [
      {
        name: '🎮 Minecraft User',
        value: `\`${app.minecraftUsername}\``,
        inline: true,
      },
      {
        name: '💬 Discord Handle',
        value: `\`${app.discordUsername}\``,
        inline: true,
      },
      {
        name: '📧 Email Address',
        value: `\`${app.email || 'Not provided'}\``,
        inline: true,
      },
      {
        name: '🎂 Age',
        value: `${app.age} years old`,
        inline: true,
      },
      {
        name: '🌍 Timezone / Location',
        value: app.countryTimeZone,
        inline: true,
      },
      {
        name: '⏱️ Playtime Commitment',
        value: `${app.hoursPerWeek} hrs/week`,
        inline: true,
      },
      {
        name: '🏷️ Status',
        value: `\`${app.status}\``,
        inline: true,
      },
      {
        name: '👑 Favored Civ / Role',
        value: (app.answers.q12_favored_civilization_type || app.answers.q11_civilization_contribution || 'N/A').slice(0, 250),
        inline: false,
      },
      {
        name: '🎤 Mic & Proximity Voice',
        value: `Mic: **${app.answers.q20_working_mic || 'YES'}** | Proximity Voice: **${app.answers.q21_proximity_voice || 'YES'}**`,
        inline: false,
      },
      {
        name: '🔥 Closing Statement',
        value: `*"${(app.answers.q24_why_accept_you || 'N/A').slice(0, 350)}..."*`,
        inline: false,
      },
    ],
    footer: {
      text: `Worlds Apart Citizenship Board • Target Channel: 1541427034805370930`,
    },
    timestamp: new Date().toISOString(),
  };

  const payload = {
    username: 'Worlds Apart Citizenship Bot',
    avatar_url: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/ender-eye.png',
    embeds: [embed],
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error(`[Discord Integration] Failed to send webhook: HTTP ${response.status}`);
      return false;
    }

    console.log(`[Discord Integration] Webhook dispatched successfully for ${app.id} to channel 1541427034805370930`);
    return true;
  } catch (error) {
    console.error('[Discord Integration] Error dispatching webhook:', error);
    return false;
  }
}
