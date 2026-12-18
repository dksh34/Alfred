import { App } from "@slack/bolt";
import "dotenv/config";

const token = process.env.SLACK_BOT_TOKEN!;
const signingSecret = process.env.SLACK_SIGNING_SECRET!;
