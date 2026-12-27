import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App ({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`hellooooooo <@${event.user}> :D`)
        }
    });

    app.message(':coffee: :beans:', async ({ message, say, client }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say('beans are the best');
            await client.reactions.add({
                name: 'beans',
                timestamp: `${message.ts}`,
                channel: `${process.env.CHANNEL_ID}`
            });
        }
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('Bean is running!')
})();