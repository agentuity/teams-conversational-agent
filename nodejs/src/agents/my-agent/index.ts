import type { AgentContext, AgentRequest, AgentResponse } from '@agentuity/sdk';
import { AgentuityTeamsAdapter } from '@agentuity/sdk';
import { TeamsConversationBot } from '../../bots/teamsConversationBot';


export default async function Agent(
  req: AgentRequest,
  resp: AgentResponse,
  ctx: AgentContext
) {
  ctx.logger.info('bobby 1');
  // try {
  //   new AgentuityTeamsAdapter(req, resp, ctx, TeamsConversationBot).process()
  // } catch (error) {
  //   console.error(error);
  // }
}
