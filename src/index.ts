import { App } from "@slack/bolt";
import { config } from "dotenv"
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
  receiver,
  deferInitialization: true,
});

  app.event('member_joined_channel', async ({event, say}) => {
    await say(`Hi <@${event.user}>, welcome to my channel :D`);
  });

  export default { fetch: receiver.fetch };


  app.message(/^(hi|hello|hey).*/, async ({ context, say }) => {
  // RegExp matches are inside of context.matches
  const greeting = context.matches[0];

  await say(`${greeting}, how are you?`);
});


app.message(/^(yo|sup).*/, async ({ context, say }) => {
  // RegExp matches are inside of context.matches
  const greeting = context.matches[0];

  await say(`sup dawg`);
});

app.command('/shout', async ({ command, ack, say }) => {
  // Acknowledge command request
  await ack();

  await say(`AAAAAAAAAAAAAHHHHHHHHHHHHHH`);
});