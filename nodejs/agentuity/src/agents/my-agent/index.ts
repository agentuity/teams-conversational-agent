import type { AgentContext, AgentRequest, AgentResponse } from '@agentuity/sdk';
import { AgentuityTeamsAdapter,  } from '@agentuity/sdk';
import { TeamsConversationBot } from '../../teamsConversationBot';





export default async function Agent(
  req: AgentRequest,
  resp: AgentResponse,
  ctx: AgentContext
) {

  // if (req.trigger === 'webhook') {
    const bot = new TeamsConversationBot(req, resp, ctx);
    const adapter = new AgentuityTeamsAdapter(req, resp, ctx, bot);
    const res = await adapter.process();
    return resp.json(res);
  // }
  // return resp.json({ message: 'Hello, world!' });
}
