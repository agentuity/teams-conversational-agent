# AgentuityHttpAdapter Implementation Plan

## Overview
Create a custom adapter that bridges Teams webhooks with Agentuity agents, allowing existing Teams bots to work through Agentuity's HTTP interface.

## Architecture
```
Teams Webhook → AgentuityHttpAdapter → TurnContext → TeamsConversationBot → Teams Response
```

## Implementation Phases

### Phase 1: Foundation & Basic Structure (Week 1)
**Goal**: Set up basic adapter structure and Teams payload parsing

**Deliverables**:
- Create `AgentuityHttpAdapter` class with basic interface
- Implement Teams webhook payload parsing
- Create Teams type definitions
- Basic error handling and validation

**Files**:
- `src/adapters/AgentuityHttpAdapter.ts` - Basic class structure
- `src/types/teams-types.ts` - Teams activity and context types
- `src/utils/teams-parser.ts` - Basic payload parsing

**Success Criteria**:
- Can parse Teams webhook payloads
- Validates Teams activity structure
- Handles basic error cases

### Phase 2: TurnContext Creation (Week 2)
**Goal**: Convert Teams data to Bot Framework TurnContext

**Deliverables**:
- Implement Teams → Bot Framework Activity mapping
- Create TurnContext with proper Teams context
- Handle Teams-specific properties (channelData, teams, etc.)
- Basic message handling

**Files**:
- `src/utils/context-creator.ts` - TurnContext creation logic
- Enhance `AgentuityHttpAdapter.ts` with context creation

**Success Criteria**:
- Can create valid TurnContext from Teams data
- Preserves Teams-specific context information
- Handles basic message activities

### Phase 3: Response Translation (Week 3)
**Goal**: Convert bot responses back to Teams format

**Deliverables**:
- Implement Bot Framework → Teams response conversion
- Handle text messages, cards, mentions
- Maintain Teams message structure
- Test with simple bot responses

**Files**:
- `src/utils/response-translator.ts` - Response conversion utilities
- Enhance adapter with response handling

**Success Criteria**:
- Can convert bot responses to Teams format
- Maintains Teams message structure
- Handles basic response types

### Phase 4: Teams Features & Integration (Week 4)
**Goal**: Full Teams feature support and integration testing

**Deliverables**:
- Handle Teams-specific features (mentions, channel data)
- Support for adaptive cards and rich content
- Integration with TeamsConversationBot
- End-to-end testing

**Files**:
- Enhance all utility files with Teams features
- Integration tests
- Documentation updates

**Success Criteria**:
- Full Teams feature compatibility
- Successful integration with existing bot
- End-to-end functionality working

### Phase 5: Production Readiness (Week 5)
**Goal**: Production deployment and optimization

**Deliverables**:
- Performance optimization
- Comprehensive error handling
- Logging and monitoring
- Production deployment
- Final testing and validation

**Files**:
- Performance optimizations
- Production configuration
- Monitoring and logging setup

**Success Criteria**:
- Production-ready adapter
- Performance meets requirements
- Comprehensive error handling
- Monitoring in place

## 1. Adapter Interface Design

```typescript
class AgentuityHttpAdapter {
  constructor(
    private req: AgentRequest, 
    private resp: AgentResponse, 
    private ctx: AgentContext
  ) {}

  async process(
    req: AgentRequest, 
    resp: AgentResponse, 
    ctx: AgentContext, 
    logic: (context: TurnContext) => Promise<void>
  ): Promise<any>
}
```

## 2. Core Translation Logic

### Teams → Agentuity
- Extract Teams activity data from `req.data.json()`
- Parse Teams webhook payload structure
- Validate Teams activity format

### Agentuity → Bot Framework  
- Convert Teams data to Bot Framework `TurnContext` format
- Map Teams properties to Bot Framework `Activity` objects
- Handle Teams-specific context (channelData, teams, etc.)

### Bot Framework → Teams
- Convert bot responses back to Teams format
- Handle different response types (text, cards, mentions)
- Maintain Teams message structure

## 3. Key Components to Build

### A. Teams Data Parser
- Parse Teams webhook payload from `req.data.json()`
- Extract: message text, user info, channel context, mentions
- Validate Teams activity structure (similar to Bot Framework's `validateAndFixActivity`)

### B. TurnContext Creator
- Create Bot Framework `TurnContext` object
- Map Teams data to Bot Framework `Activity` format
- Handle Teams-specific properties (channelData, teams, etc.)

### C. Response Translator
- Convert bot responses back to Teams format
- Handle different response types (text, cards, mentions)
- Maintain Teams message structure

## 4. Implementation Steps

1. **Create adapter class** with Teams protocol handling
2. **Implement Teams payload parsing** (similar to Bot Framework's `validateAndFixActivity`)
3. **Build TurnContext creation** (map Teams data to Bot Framework format)
4. **Add response translation** (convert bot outputs back to Teams)
5. **Handle Teams-specific features** (mentions, channel data, etc.)
6. **Integrate with existing TeamsConversationBot**

## 5. Key Differences from Bot Framework Adapter

- **Simpler**: No authentication, streaming, or complex protocol handling
- **Direct**: Teams → Agentuity → Bot Framework → Teams
- **Focused**: Just HTTP translation, not full Bot Framework runtime

## 6. Expected Flow

1. Teams sends webhook to Agentuity agent
2. Agentuity agent calls `AgentuityHttpAdapter.process()`
3. Adapter parses Teams payload and creates `TurnContext`
4. Adapter calls bot logic with `TurnContext`
5. Bot responds through adapter
6. Adapter converts response back to Teams format
7. Agentuity returns Teams-compatible response

## 7. Files to Create/Modify

- `src/adapters/AgentuityHttpAdapter.ts` - Main adapter class
- `src/types/teams-types.ts` - Teams-specific type definitions
- `src/utils/teams-parser.ts` - Teams payload parsing utilities
- `src/utils/response-translator.ts` - Response conversion utilities

## 8. Testing Strategy

- Unit tests for Teams payload parsing
- Integration tests with mock Teams webhooks
- End-to-end tests with TeamsConversationBot
- Validation of Teams message format compliance 