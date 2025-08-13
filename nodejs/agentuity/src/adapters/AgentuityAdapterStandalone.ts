// Standalone AgentuityAdapter - no imports that could cause TypeScript issues
import type { AgentContext, AgentRequest, AgentResponse } from '@agentuity/sdk';
import { CloudAdapter, ConfigurationBotFrameworkAuthentication, TeamsActivityHandler} from 'botbuilder';

export class AgentuityAdapterStandalone {
    private adapter: CloudAdapter;
    private bot: TeamsActivityHandler;
    private agentuityCtx: AgentContext;

    constructor(agentuityCtx: AgentContext, bot: TeamsActivityHandler) {
        agentuityCtx.logger.info('process.env', process.env);
        const auth = new ConfigurationBotFrameworkAuthentication(process.env as any);

        this.adapter = new CloudAdapter(auth);
        this.bot = bot;
        this.agentuityCtx = agentuityCtx;
    }


    async process(req: AgentRequest, resp: AgentResponse, _ctx: AgentContext): Promise<any> {
        try {
            
            const teamsPayload = await req.data.json() as any;
            this.agentuityCtx.logger.info('req.metadata', req.metadata.headers);
            this.agentuityCtx.logger.info('req.metadata type', typeof req.metadata.headers );
            this.agentuityCtx.logger.info('Teams payload received:', JSON.stringify(teamsPayload, null, 2));
            const mockRestifyReq: any = {
                method: 'POST',
                body: teamsPayload,
                headers: req.metadata.headers
            };
            
            this.agentuityCtx.logger.info('Mock request created:', mockRestifyReq);
            
            let responseStatus = 200;
            let responseBody: any = null;
            
            const mockRestifyRes: any = {
                status: (code: number) => {
                    responseStatus = code;
                    this.agentuityCtx.logger.info('adapter.process -> setting status', code);
                    return {
                        send: (body: any) => {
                            responseBody = body;
                            this.agentuityCtx.logger.info('adapter.process -> send body', body);
                        }
                    };
                },
                end: () => { this.agentuityCtx.logger.info('adapter.process -> end()'); },
                header: () => {},
                send: (body?: any) => { responseBody = body; this.agentuityCtx.logger.info('adapter.process -> send()', body); }
            };
            
            this.agentuityCtx.logger.info('About to call adapter.process');
            await this.adapter.process(mockRestifyReq, mockRestifyRes, async (context: any) => {
                this.agentuityCtx.logger.debug('we got here', context);
                this.agentuityCtx.logger.info('we got here', context);
                this.agentuityCtx.logger.warn('we got here', context);
                this.agentuityCtx.logger.error('we got here', context);
                const res = await this.bot.run(context);
                this.agentuityCtx.logger.debug('here', res);
                this.agentuityCtx.logger.info('here', res);
                this.agentuityCtx.logger.warn('here', res);
                this.agentuityCtx.logger.error('here', res);
                return res;
            });
            this.agentuityCtx.logger.info('adapter.process completed with status', responseStatus);
            this.agentuityCtx.logger.debug('here2');
            this.agentuityCtx.logger.info('here2');
            this.agentuityCtx.logger.warn('here2');
            this.agentuityCtx.logger.error('here2');
            
            return resp.json({
                status: responseStatus,
                body: responseBody,
                message: 'Teams webhook processed successfully through CloudAdapter'
            });

        } catch (error) {
            console.error('Error processing Teams webhook:', error);
            return resp.json({
                status: 500,
                body: `Error: ${error instanceof Error ? error.message : String(error)}`,
                message: 'Failed to process Teams webhook'
            });
        }
    }
} 