import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;

if (!token) {
  throw new Error("SLACK_BOT_TOKEN is not set");
}

if (!signingSecret) {
  throw new Error("SLACK_SIGNING_SECRET is not set");
}

const channel = process.env.CHANNEL_ID;

if (!channel) {
  throw new Error("CHANNEL_ID is not set");
}

const app = new App({
  token,
  signingSecret,
});

app.command("/alfred", async ({ ack, respond }) => {
  await ack();
  await respond("How can I help, Master Bruce?");
});

app.event("member_joined_channel", async ({ event, say }) => {
  await say(
    `Welcome <@${event.user}> to the Batcave! :bat:\n` +
      "I'm Alfred, your project mentor. Build software or hardware projects, " +
      "stay curious, and finish what you start.\n" +
      "As you train to become Batman's successor, I'll set challenges and test your work.\n" +
      "What are you planning to build first?\n" +
      "(to all of the people in here this is just a project for the advent day 4, please dont take this as a ysws) -dksh (channel manager)",
  );
});

await app.start(process.env.PORT || 8000);

app.logger.info("Alfred is now ready to serve, Master Bruce");

await app.client.chat.postMessage({
  channel,
  text: 'Should this become an actual YSWS?? If yes then VOTE!!!!',
  blocks: [
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Should this become an actual YSWS?? If yes then VOTE!!!!*\n\nReact with :white_check_mark: for *yesss!!!* or :x: for *no*',
      },
    },
    {
      type: 'image',
      image_url: 'https://github.com/dksh34/slack-asset/blob/main/batman.png?raw=true',
      alt_text: 'Metallic silver Batman emblem on a dark black background',
    },
  ],
});

