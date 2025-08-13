// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.

// index.ts is used to setup and configure your bot

// @copilot-mode: agent
// @model: gpt-4o
// @tech-stack: nodejs, teams, bot-framework
// @analysis-type: code-quality, test-coverage

// Import required packages
import path from 'path';
import dotenv from 'dotenv';
import restify from 'restify';

// Read botFilePath and botFileSecret from .env file.
const ENV_FILE = path.join(__dirname, '.env');
dotenv.config({ path: ENV_FILE });

// Import required bot services.
// See https://aka.ms/bot-services to learn more about the different parts of a bot.
import {
    CloudAdapter,
    ConfigurationBotFrameworkAuthentication,
    TurnContext
} from 'botbuilder';

import { TeamsConversationBot } from './bots/teamsConversationBot';

const botFrameworkAuthentication = new ConfigurationBotFrameworkAuthentication(process.env as any);

// Create adapter.
// See https://aka.ms/about-bot-adapter to learn more about adapters.
const adapter = new CloudAdapter(botFrameworkAuthentication);

adapter.onTurnError = async (context: TurnContext, error: unknown) => {
    // This check writes out errors to console log .vs. app insights.
    // NOTE: In production environment, you should consider logging this to Azure
    //       application insights. See https://aka.ms/bottelemetry for telemetry
    //       configuration instructions.
    console.error(`\n [onTurnError] unhandled error: ${String(error)}`);

    // Send a trace activity, which will be displayed in Bot Framework Emulator
    await context.sendTraceActivity(
        'OnTurnError Trace',
        `${String(error)}`,
        'https://www.botframework.com/schemas/error',
        'TurnError'
    );

    // Uncomment below commented line for local debugging.
    // await context.sendActivity(`Sorry, it looks like something went wrong. Exception Caught: ${error}`);
};

// Create the bot that will handle incoming messages.
const bot = new TeamsConversationBot(mockAgentuityCtx);

// Create HTTP server.
const server = restify.createServer();
server.use(restify.plugins.bodyParser());

server.listen(process.env.port || process.env.PORT || 3978, function() {
    console.log(`\n${ server.name } listening to ${ server.url }`);
});

// Listen for incoming requests.
server.post('/api/messages', async (req, res) => {
    console.log('Received a request to adapter for processing');
    // Route received a request to adapter for processing
    await adapter.process(req, res, (context) => bot.run(context));
});
