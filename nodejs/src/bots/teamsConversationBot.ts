// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.

// @copilot-mode: agent
// @model: gpt-4o
// @tech-stack: nodejs, teams, bot-framework
// @analysis-type: code-quality, test-coverage

// import {
//     ActionTypes,
//     CardFactory,
//     MessageFactory,
//     TeamsInfo,
//     TurnContext,
//     ActivityTypes,
//     type ConversationParameters
// } from 'botbuilder';
import { AgentuityTeamsActivityHandler } from '@agentuity/sdk';
// import { TextEncoder } from 'util';
// import ACData from 'adaptivecards-templating';
// import AdaptiveCardTemplate from '../resources/UserMentionCardTemplate.json';
// import ImmersiveReaderCardTemplate from '../resources/ImmersiveReaderCard.json';
// import type { AgentContext, AgentRequest, AgentResponse } from '@agentuity/sdk';
// import { createGroq } from '@ai-sdk/groq';
// import { generateText } from 'ai';

interface MemberData {
    id: string;
    name: string;
    givenName?: string;
    surname?: string;
    aadObjectId: string;
    userPrincipalName?: string;
    messageId?: string;
}

interface CardActionData {
    count: number;
}

interface FeedbackActionValue {
    actionValue: {
        reaction: string;
        feedback: string;
    };
}

let counter = 0;
let users: string[] = [];
let teamMemberDetails: MemberData[] = [];

class TeamsConversationBot extends AgentuityTeamsActivityHandler {


    // constructor(req: AgentRequest, resp: AgentResponse, ctx: AgentContext) {

    //     super(req, resp, ctx);

    //     this.onMessage(async (context, next) => {
    //         ctx.logger.info('onMessage', context.activity);
    //         TurnContext.removeRecipientMention(context.activity);
    //         const text = context.activity.text.trim().toLocaleLowerCase();
    //         if (text.includes('mention me')) {
    //             await this.mentionAdaptiveCardActivityAsync(context);
    //         } else if (text.includes('mention')) {
    //             await this.mentionActivityAsync(context);
    //         } else if (text.includes('update')) {
    //             await this.cardActivityAsync(context, true);
    //         } else if (text.includes('delete')) {
    //             await this.deleteCardActivityAsync(context);
    //         } else if (text.includes('aadid')) {
    //             await this.messageAllMembersAsync(context, true);
    //         } else if (text.includes('message')) {
    //             await this.messageAllMembersAsync(context, false);
    //         } else if (text.includes('who')) {
    //             await this.getSingleMember(context);
    //         } else if (text.includes('joke')) {
    //             await this.tellJoke(context);
    //         } else if (text.includes('immersivereader')) {
    //             await this.getImmersivereaderCard(context);
    //         } else if (text.includes('check')) {
    //             await this.checkReadUserCount(context);
    //         } else if (text.includes('reset')) {
    //             await this.resetReadUserCount(context);
    //         } else if (text.includes('label')) {
    //             await this.addAILabel(context);
    //         } else if (text.includes('sensitivity')) {
    //             await this.addSensitivityLabel(context);
    //         } else if (text.includes('feedback')) {
    //             await this.addFeedbackButtons(context);
    //         } else if (text.includes('citation')) {
    //             await this.addCitations(context);
    //         } else if (text.includes('aitext')) {
    //             await this.sendAIMessage(context);
    //         } else {
    //             await this.cardActivityAsync(context, false);
    //         }
    //         await next();
    //     });

    //     this.onReactionsAdded(async (context) => {
    //         await Promise.all((context.activity.reactionsAdded || []).map(async (reaction) => {
    //             const newReaction = `You reacted with '${ reaction.type }' to the following message: '${ context.activity.replyToId }'`;
    //             await context.sendActivity(newReaction);
    //             // Save information about the sent message and its ID (resourceResponse.id).
    //         }));
    //     });

    //     this.onReactionsRemoved(async (context) => {
    //         await Promise.all((context.activity.reactionsRemoved || []).map(async (reaction) => {
    //             const newReaction = `You removed the reaction '${ reaction.type }' from the message: '${ context.activity.replyToId }'`;
    //             await context.sendActivity(newReaction);
    //             // Save information about the sent message and its ID (resourceResponse.id).
    //         }));
    //     });

    //     // Invoked when user read the message sent by bot in personal scope.
    //     this.onTeamsReadReceiptEvent(async (readReceiptInfo, turnContext, next) => {
    //         const memberDetails = teamMemberDetails.find(member => member.aadObjectId === turnContext.activity.from.aadObjectId);
    //         if (memberDetails && readReceiptInfo.isMessageRead(memberDetails.messageId!)) {
    //             users.push(memberDetails.name);
    //             counter++;
    //             teamMemberDetails = teamMemberDetails.filter(member => member.aadObjectId !== turnContext.activity.from.aadObjectId);
    //         }
    //     });

    //     // This method registers the lambda function, which will be invoked when message sent by user is updated in chat.
    //     this.onTeamsMessageEditEvent(async (context, next) => {
    //         const editedMessage = context.activity.text;
    //         await context.sendActivity(`The edited message is ${ editedMessage }"`);
    //         next();
    //     });

    //     // This method registers the lambda function, which will be invoked when message sent by user is undeleted in chat.
    //     this.onTeamsMessageUndeleteEvent(async (context, next) => {
    //         const undeletedMessage = context.activity.text;
    //         await context.sendActivity(`Previously the message was deleted. After undeleting, the message is now: "${ undeletedMessage }"`);
    //         next();
    //     });

    //     // This method registers the lambda function, which will be invoked when message sent by user is soft deleted in chat.
    //     this.onTeamsMessageSoftDeleteEvent(async (context, next) => {
    //         await context.sendActivity('Message is soft deleted');
    //         next();
    //     });
    // }

    // protected async onMembersAddedActivity(membersAdded: any[], context: TurnContext): Promise<void> {
    //     await Promise.all((membersAdded || []).map(async (member) => {
    //         if (member.id !== context.activity.recipient.id && context.activity.conversation.conversationType !== 'personal') {
    //             await context.sendActivity(
    //                 `Welcome to the team ${ member.givenName } ${ member.surname }`
    //             );
    //         }
    //     }));
    // }

    // async sendAIMessage(context: TurnContext): Promise<void> {
    //     await context.sendActivity({
    //         type: ActivityTypes.Message,
    //         text: 'Hey I\'m a friendly AI bot. This message is generated via AI [1]',
    //         channelData: {
    //             feedbackLoopEnabled: true
    //         },
    //         entities: [
    //             {
    //                 type: 'https://schema.org/Message',
    //                 '@type': 'Message',
    //                 '@context': 'https://schema.org',
    //                 usageInfo: {
    //                     '@type': 'CreativeWork',
    //                     '@id': 'sensitivity1'
    //                 },
    //                 additionalType: ['AIGeneratedContent'],
    //                 citation: [
    //                     {
    //                         '@type': 'Claim',
    //                         position: 1,
    //                         appearance: {
    //                             '@type': 'DigitalDocument',
    //                             name: 'Some secret citation',
    //                             url: 'https://example.com/claim-1',
    //                             abstract: 'Excerpt',
    //                             encodingFormat: 'docx',
    //                             keywords: ['Keyword1 - 1', 'Keyword1 - 2', 'Keyword1 - 3'], // These appear below the citation title
    //                             usageInfo: {
    //                                 '@type': 'CreativeWork',
    //                                 '@id': 'sensitivity1',
    //                                 name: 'Sensitivity title',
    //                                 description: 'Sensitivity description'
    //                             }
    //                         }
    //                     }
    //                 ]
    //             }
    //         ]
    //     });
    // }

    // async addAILabel(turnContext: TurnContext): Promise<void> {
    //     await turnContext.sendActivity({
    //         type: ActivityTypes.Message,
    //         text: 'Hey I\'m a friendly AI bot. This message is generated via AI',
    //         entities: [
    //             {
    //                 type: 'https://schema.org/Message',
    //                 '@type': 'Message',
    //                 '@context': 'https://schema.org',
    //                 additionalType: ['AIGeneratedContent'] // AI Generated label
    //             }
    //         ]
    //     });
    // }

    // async addSensitivityLabel(turnContext: TurnContext): Promise<void> {
    //     await turnContext.sendActivity({
    //         type: ActivityTypes.Message,
    //         text: 'This is an example for sensitivity label that help users identify the confidentiality of a message',
    //         entities: [
    //             {
    //                 type: 'https://schema.org/Message',
    //                 '@type': 'Message',
    //                 '@context': 'https://schema.org', // AI Generated label
    //                 usageInfo: {
    //                     '@type': 'CreativeWork',
    //                     description: 'Please be mindful of sharing outside of your team', // Sensitivity description
    //                     name: 'Confidential \\ Contoso FTE' // Sensitivity title
    //                 }
    //             }
    //         ]
    //     });
    // }

    // async addFeedbackButtons(turnContext: TurnContext): Promise<void> {
    //     await turnContext.sendActivity({
    //         type: ActivityTypes.Message,
    //         text: 'This is an example for Feedback buttons that helps to provide feedback for a bot message',
    //         channelData: {
    //             feedbackLoopEnabled: true // Enable feedback buttons
    //         }
    //     });
    // }

    // async addCitations(turnContext: TurnContext): Promise<void> {
    //     await turnContext.sendActivity({
    //         type: ActivityTypes.Message,
    //         text: 'Hey I\'m a friendly AI bot. This message is generated through AI [1]', // cite with [1],
    //         entities: [
    //             {
    //                 type: 'https://schema.org/Message',
    //                 '@type': 'Message',
    //                 '@context': 'https://schema.org',
    //                 citation: [
    //                     {
    //                         '@type': 'Claim',
    //                         position: 1, // Required. Must match the [1] in the text above
    //                         appearance: {
    //                             '@type': 'DigitalDocument',
    //                             name: 'AI bot', // Title
    //                             url: 'https://example.com/claim-1', // Hyperlink on the title
    //                             abstract: 'Excerpt description', // Appears in the citation pop-up window
    //                             text: '{"type":"AdaptiveCard","$schema":"http://adaptivecards.io/schemas/adaptive-card.json","version":"1.6","body":[{"type":"TextBlock","text":"Adaptive Card text"}]}', // Appears as a stringified Adaptive Card
    //                             keywords: ['keyword 1', 'keyword 2', 'keyword 3'], // Appears in the citation pop-up window
    //                             encodingFormat: 'application/vnd.microsoft.card.adaptive',
    //                             usageInfo: {
    //                                 '@type': 'CreativeWork',
    //                                 name: 'Confidential \\ Contoso FTE', // Sensitivity title
    //                                 description: 'Only accessible to Contoso FTE' // Sensitivity description
    //                             },
    //                             image: {
    //                                 '@type': 'ImageObject',
    //                                 name: 'Microsoft Word'
    //                             }
    //                         }
    //                     }
    //                 ]
    //             }
    //         ]
    //     });
    // }

    // // Checks the count of members who have read the message sent by MessageAllMembers command.
    // async checkReadUserCount(turnContext: TurnContext): Promise<void> {
    //     if (users.length !== 0 && users.length !== undefined) {
    //         const userList = Array.from(users).join(', ');
    //         await turnContext.sendActivity(`Number of members read the message: ${ counter }\n\nMembers: ${ userList }`);
    //     } else {
    //         await turnContext.sendActivity('Read count is zero. Please make sure to send a message to all members firstly to check the count of members who have read your message.');
    //     }
    // }

    // async onInvokeActivity(context: TurnContext): Promise<any> {
    //     try {
    //         switch (context.activity.name) {
    //         case 'message/submitAction':
    //             const actionValue = context.activity.value as FeedbackActionValue;
    //             return await context.sendActivity('Provided reaction : ' + actionValue.actionValue.reaction + '<br> Feedback : ' + JSON.parse(actionValue.actionValue.feedback).feedbackText);
    //         default:
    //             return {
    //                 status: 200,
    //                 body: `Unknown invoke activity handled as default- ${ context.activity.name }`
    //             };
    //         }
    //     } catch (err) {
    //         console.log(`Error in onInvokeActivity: ${ err }`);
    //         return {
    //             status: 500,
    //             body: `Invoke activity received- ${ context.activity.name }`
    //         };
    //     }
    // }

    // // Resets the check count of members who have read the message sent by MessageAllMembers command.
    // async resetReadUserCount(turnContext: TurnContext): Promise<void> {
    //     teamMemberDetails = [];
    //     counter = 0;
    //     users = [];
    // }

    // // We already have prompt starters so we don't need to do anything here.
    // /*
    // async onInstallationUpdateActivity(context) {
    //      if (context.activity.conversation.conversationType === 'channel') {
    //          await context.sendActivity(MessageFactory.text(`Welcome to Microsoft Teams conversationUpdate events demo bot. This bot is configured in ${context.activity.conversation.name}`));
    //      } else {
    //          await context.sendActivity(MessageFactory.text('Welcome to Microsoft Teams conversationUpdate events demo bot.'));
    //      }
    // } */

    // async cardActivityAsync(context: TurnContext, isUpdate: boolean): Promise<void> {
    //     const cardActions = [
    //         {
    //             type: ActionTypes.MessageBack,
    //             title: 'Message all members',
    //             value: null,
    //             text: 'MessageAllMembers'
    //         },
    //         {
    //             type: ActionTypes.MessageBack,
    //             title: 'Tell me a joke',
    //             value: null,
    //             text: 'joke'
    //         },
    //         {
    //             type: ActionTypes.MessageBack,
    //             title: 'Message all members using AADId',
    //             value: null,
    //             text: 'MessageAllMembersUsingAadId'
    //         },
    //         {
    //             type: ActionTypes.MessageBack,
    //             title: 'Who am I?',
    //             value: null,
    //             text: 'whoami'
    //         },
    //         {
    //             type: ActionTypes.MessageBack,
    //             title: 'Find me in Adaptive Card',
    //             value: null,
    //             text: 'mention me'
    //         },
    //         {
    //             type: ActionTypes.MessageBack,
    //             title: 'Delete card',
    //             value: null,
    //             text: 'Delete'
    //         },
    //         {
    //             type: ActionTypes.MessageBack,
    //             title: 'Send Immersive Reader Card',
    //             value: null,
    //             text: 'ImmersiveReader'
    //         },
    //         {
    //             Type: ActionTypes.MessageBack,
    //             Title: 'Check read count',
    //             value: null,
    //             Text: 'check'
    //         },
    //         {
    //             Type: ActionTypes.MessageBack,
    //             Title: 'Reset read count',
    //             value: null,
    //             Text: 'reset'
    //         },
    //         {
    //             Type: ActionTypes.MessageBack,
    //             Title: 'AI label',
    //             value: null,
    //             Text: 'label'
    //         },
    //         {
    //             Type: ActionTypes.MessageBack,
    //             Title: 'Sensitivity label',
    //             value: null,
    //             Text: 'sensitivity'
    //         },
    //         {
    //             Type: ActionTypes.MessageBack,
    //             Title: 'Feedback buttons',
    //             value: null,
    //             Text: 'feedback'
    //         },
    //         {
    //             Type: ActionTypes.MessageBack,
    //             Title: 'Citations',
    //             value: null,
    //             Text: 'citation'
    //         },
    //         {
    //             Type: ActionTypes.MessageBack,
    //             Title: 'Send AI message',
    //             value: null,
    //             Text: 'sendAItext'
    //         }
    //     ];

    //     if (isUpdate) {
    //         await this.sendUpdateCard(context, cardActions);
    //     } else {
    //         await this.sendWelcomeCard(context, cardActions);
    //     }
    // }

    // async sendUpdateCard(context: TurnContext, cardActions: any[]): Promise<void> {
    //     const data = context.activity.value as CardActionData;
    //     data.count += 1;
    //     cardActions.push({
    //         type: ActionTypes.MessageBack,
    //         title: 'Update Card',
    //         value: data,
    //         text: 'UpdateCardAction'
    //     });
    //     const card = CardFactory.heroCard(
    //         'Updated card',
    //         `Update count: ${ data.count }`,
    //         [],
    //         cardActions
    //     );
    //     const message = MessageFactory.attachment(card);
    //     message.id = context.activity.replyToId;
    //     await context.updateActivity(message);
    // }

    // async sendWelcomeCard(context: TurnContext, cardActions: any[]): Promise<void> {
    //     const initialValue: CardActionData = {
    //         count: 0
    //     };
    //     cardActions.push({
    //         type: ActionTypes.MessageBack,
    //         title: 'Update Card',
    //         value: initialValue,
    //         text: 'UpdateCardAction'
    //     });
    //     const card = CardFactory.heroCard(
    //         'Welcome card',
    //         '',
    //         [],
    //         cardActions
    //     );
    //     await context.sendActivity(MessageFactory.attachment(card));
    // }

    // async getSingleMember(context: TurnContext): Promise<void> {
    //     try {
    //         const member = await TeamsInfo.getMember(
    //             context,
    //             context.activity.from.id
    //         );
    //         const message = MessageFactory.text(`You are: ${ member.name }`);
    //         await context.sendActivity(message);
    //     } catch (e: any) {
    //         if (e.code === 'MemberNotFoundInConversation') {
    //             await context.sendActivity(MessageFactory.text('Member not found.'));
    //             return;
    //         } else {
    //             throw e;
    //         }
    //     }
    // }

    // // async mentionAdaptiveCardActivityAsync(context: TurnContext): Promise<void> {
    // //     var member;
    // //     try {
    // //         member = await TeamsInfo.getMember(
    // //             context,
    // //             context.activity.from.id
    // //         );
    // //     } catch (e: any) {
    // //         if (e.code === 'MemberNotFoundInConversation') {
    // //             await context.sendActivity(MessageFactory.text('Member not found.'));
    // //             return;
    // //         } else {
    // //             throw e;
    // //         }
    // //     }

    // //     const template = new ACData.Template(AdaptiveCardTemplate);
    // //     const memberData = {
    // //         userName: member.name,
    // //         userUPN: member.userPrincipalName,
    // //         userAAD: member.aadObjectId
    // //     };

    // //     const adaptiveCard = template.expand({
    // //         $root: memberData
    // //     });

    // //     await context.sendActivity({
    // //         attachments: [CardFactory.adaptiveCard(adaptiveCard)]
    // //     });
    // // }

    // async mentionActivityAsync(context: TurnContext): Promise<void> {
    //     const mention = {
    //         mentioned: context.activity.from,
    //         text: `<at>${ new TextEncoder().encode(
    //             context.activity.from.name
    //         ) }</at>`,
    //         type: 'mention'
    //     };

    //     const replyActivity = MessageFactory.text(`Hi ${ mention.text }`);
    //     replyActivity.entities = [mention];
    //     await context.sendActivity(replyActivity);
    // }

    // // async getImmersivereaderCard(context: TurnContext): Promise<void> {
    // //     await context.sendActivity({ attachments: [CardFactory.adaptiveCard(ImmersiveReaderCardTemplate)] });
    // // }

    // async deleteCardActivityAsync(context: TurnContext): Promise<void> {
    //     await context.deleteActivity(context.activity.replyToId || '');
    // }

    // async messageAllMembersAsync(context: TurnContext, isAadId: boolean): Promise<void> {
    //     const members = await this.getPagedMembers(context);
    //     await this.resetReadUserCount(context);

    //     await Promise.all(members.map(async (member) => {
    //         const message = MessageFactory.text(
    //             `Hello ${ member.givenName || 'User' } ${ member.surname || '' }. I'm a Teams conversation bot.`
    //         );

    //         const convoParams: ConversationParameters = {
    //             members: [isAadId ? { id: member.aadObjectId, name: member.name || 'User' } : { id: member.id, name: member.name || 'User' }],
    //             isGroup: false,
    //             bot: context.activity.recipient,
    //             tenantId: context.activity.conversation.tenantId,
    //             activity: context.activity,
    //             channelData: {}
    //         };

    //         await context.adapter.createConversationAsync(
    //             process.env.MicrosoftAppId!,
    //             context.activity.channelId,
    //             context.activity.serviceUrl,
    //             '',
    //             convoParams,
    //             async (context) => {
    //                 const ref = TurnContext.getConversationReference(context.activity);

    //                 await context.adapter.continueConversationAsync(
    //                     process.env.MicrosoftAppId!,
    //                     ref,
    //                     async (context) => {
    //                         var messageId = await context.sendActivity(message);
    //                         member.messageId = messageId?.id;
    //                         teamMemberDetails.push(member);
    //                     });
    //             });
    //     }));

    //     await context.sendActivity(MessageFactory.text('All messages have been sent.'));
    // }

    

    // async getPagedMembers(context: TurnContext): Promise<MemberData[]> {
    //     let continuationToken: string | undefined;
    //     const members: MemberData[] = [];

    //     do {
    //         const page = await TeamsInfo.getPagedMembers(
    //             context,
    //             100,
    //             continuationToken
    //         );

    //         continuationToken = page.continuationToken;

    //         members.push(...page.members.map(member => ({
    //             id: member.id,
    //             name: member.name,
    //             givenName: member.givenName,
    //             surname: member.surname,
    //             aadObjectId: member.aadObjectId || '',
    //             userPrincipalName: member.userPrincipalName
    //         })));
    //     } while (continuationToken !== undefined);

    //     return members;
    // }

    // async tellJoke(context: TurnContext): Promise<void> {
    //     this.ctx.logger.info('tellJoke', context);
    //     const groq = createGroq();
    //     const model = groq('llama-3.1-8b-instant');
    //     const prompt = 'Tell me a joke to ';
    //     const response = await generateText({
    //         model: model,
    //         prompt: prompt
    //     });
    //     this.ctx.logger.info('joke', response.text);
    //     await context.sendActivity(response.text);
    // }

    // async onTeamsChannelCreated(context: TurnContext): Promise<void> {
    //     const card = CardFactory.heroCard(
    //         'Channel Created',
    //         `${ context.activity.channelData.channel.name } is new the Channel created`
    //     );
    //     const message = MessageFactory.attachment(card);
    //     await context.sendActivity(message);
    // }

    // async onTeamsChannelRenamed(context: TurnContext): Promise<void> {
    //     const card = CardFactory.heroCard(
    //         'Channel Renamed',
    //         `${ context.activity.channelData.channel.name } is the new Channel name`
    //     );
    //     const message = MessageFactory.attachment(card);
    //     await context.sendActivity(message);
    // }

    // async onTeamsChannelDeleted(context: TurnContext): Promise<void> {
    //     const card = CardFactory.heroCard(
    //         'Channel Deleted',
    //         `${ context.activity.channelData.channel.name } is deleted`
    //     );
    //     const message = MessageFactory.attachment(card);
    //     await context.sendActivity(message);
    // }

    // async onTeamsChannelRestored(context: TurnContext): Promise<void> {
    //     const card = CardFactory.heroCard(
    //         'Channel Restored',
    //         `${ context.activity.channelData.channel.name } is the Channel restored`
    //     );
    //     const message = MessageFactory.attachment(card);
    //     await context.sendActivity(message);
    // }

    // async onTeamsTeamRenamed(context: TurnContext): Promise<void> {
    //     const card = CardFactory.heroCard(
    //         'Team Renamed',
    //         `${ (context.activity.channelData as any).team.name } is the new Team name`
    //     );
    //     const message = MessageFactory.attachment(card);
    //     await context.sendActivity(message);
    // }
}

export { TeamsConversationBot };
