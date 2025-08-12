import type { AgentContext, AgentRequest, AgentResponse } from '@agentuity/sdk';
import { TeamsConversationBot } from '../../../../bots/teamsConversationBot';
import type { TurnContext } from 'botbuilder';

export default async function Agent(
  req: AgentRequest,
  resp: AgentResponse,
  agentuityCtx: AgentContext
) {

  if (req.trigger === 'webhook') {
    const bot = new TeamsConversationBot();
    const data = await req.data.json(); 
    const adapter = new AgentuityAdapter(req, resp, agentuityCtx);
    const res = await adapter.process(req, resp, agentuityCtx, (context: TurnContext) => bot.run(context));
    
    return resp.json(res);
  }
  return resp.json({ message: 'Hello, world!' });
}
