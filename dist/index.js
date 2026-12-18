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
const app = new App({
    token,
    signingSecret,
});
const buildChallenges = [
    "Build this: a tiny app that helps someone remember one useful daily habit.",
    "Build this: a tool that turns a week's tasks into a simple game.",
    "Build this: a web page that recommends a small creative project.",
    "Build this: a device that makes it easier to tell when a plant needs water.",
    "Build this: a simple way for a team to celebrate finishing small tasks.",
];
app.command("/daily", async ({ ack }) => {
    const challenge = buildChallenges[Math.floor(Math.random() * buildChallenges.length)];
    if (!challenge) {
        throw new Error("No build challenges are configured.");
    }
    await ack({ text: challenge });
});
app.action("ysws_vote_yes", async ({ ack, body, client }) => {
    await ack();
    const channelId = body.channel?.id;
    if (!channelId) {
        throw new Error("Cannot post the vote response without a channel ID.");
    }
    await client.chat.postMessage({
        channel: channelId,
        text: "That's a yes, Master Bruce! Your chances of choosing your successor just went up. :bat:",
    });
});
app.action("ysws_vote_no", async ({ ack, body, client }) => {
    await ack();
    const channelId = body.channel?.id;
    if (!channelId) {
        throw new Error("Cannot post the vote response without a channel ID.");
    }
    await client.chat.postMessage({
        channel: channelId,
        text: `I see <@${body.user.id}> voted no. I respect your vote, but if you change your mind, the Yes button is right there!`,
    });
});
app.event("member_joined_channel", async ({ event, say }) => {
    const welcomeText = `Welcome <@${event.user}> to the Batcave! :bat:\n` +
        "I'm Alfred, your project mentor. Build software or hardware projects, " +
        "stay curious, and finish what you start.\n" +
        "As you train to become Batman's successor, I'll set challenges and test your work.\n" +
        "What are you planning to build first?\n" +
        "Type `/daily` to get your daily challenge.\n" +
        "(to all of the people in here this is just a project for the advent day 4, please dont take this as a ysws) -dksh (channel manager)";
    const voteText = "*Should this become an actual YSWS? Vote using the buttons below!*";
    await say({
        text: `${welcomeText}\n\n${voteText} Yes or No`,
        blocks: [
            {
                type: "section",
                text: {
                    type: "mrkdwn",
                    text: welcomeText,
                },
            },
            {
                type: "section",
                text: {
                    type: "mrkdwn",
                    text: voteText,
                },
            },
            {
                type: "image",
                image_url: "https://github.com/dksh34/slack-asset/blob/main/batman.png?raw=true",
                alt_text: "Metallic silver Batman emblem on a dark black background",
            },
            {
                type: "actions",
                elements: [
                    {
                        type: "button",
                        action_id: "ysws_vote_yes",
                        text: {
                            type: "plain_text",
                            text: "Yes",
                            emoji: true,
                        },
                        style: "primary",
                        value: "yes",
                    },
                    {
                        type: "button",
                        action_id: "ysws_vote_no",
                        text: {
                            type: "plain_text",
                            text: "No",
                            emoji: true,
                        },
                        value: "no",
                    },
                ],
            },
        ],
    });
});
const port = process.env.PORT || 3000;
await app.start(port);
app.logger.info(`Alfred is now ready to serve on port ${port}, Master Bruce`);
//# sourceMappingURL=index.js.map