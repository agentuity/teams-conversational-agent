import type { AgentContext, AgentRequest, AgentResponse } from '@agentuity/sdk';
import { createGroq } from '@ai-sdk/groq';
import { generateText } from 'ai';

export default async function Agent(
  req: AgentRequest,
  resp: AgentResponse,
   ctx: AgentContext
) {

  const teams = await req.data.teams();
  const message = await teams.message();
  const groq = createGroq();
  const model = groq('llama-3.1-8b-instant');
  const response = await generateText({
      model: model,
      prompt: message
  });
  teams.sendReply(response.text)
  return resp.json({ success: true });
}