import type { AgentRequest, AgentResponse } from '@agentuity/sdk';
import { TeamsConversationBot } from '../../bots/teamsConversationBot';

export default async function Agent(
  req: AgentRequest,
  resp: AgentResponse
) {
  try {
    await req.data.teams(TeamsConversationBot)
    return resp.json({success: true});
  } catch (error) {
    console.error(error);
    return resp.json({
      error: 'Agent error: ' + error,
    });
  }
}
