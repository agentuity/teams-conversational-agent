<div align="center">
    <img src="https://raw.githubusercontent.com/agentuity/cli/refs/heads/main/.github/Agentuity.png" alt="Agentuity" width="100"/> <br/>
    <strong>Build Agents, Not Infrastructure</strong> <br/>
    <br/>
        <a target="_blank" href="https://app.agentuity.com/deploy" alt="Agentuity">
            <img src="https://app.agentuity.com/img/deploy.svg" /> 
        </a>
    <br />
</div>

# 🤖 Teams Conversation Bot on Agentuity

A Microsoft Teams conversation bot built with Bot Framework v4 and hosted on the Agentuity platform. This sample demonstrates bot conversation events, adaptive cards, and Teams-specific features while leveraging Agentuity's agent infrastructure.

![Conversation Bot](Images/Bot_Conversation.gif)

## 🌟 Features

- **Teams Integration**: Full Microsoft Teams bot functionality
- **Agentuity Platform**: Cloud-hosted agent infrastructure
- **Conversation Events**: Handle Teams-specific bot events
- **Adaptive Cards**: Rich interactive cards with immersive reading
- **AI Features**: AI labels, citations, feedback buttons, sensitivity labels
- **Multi-scope**: Works in personal, group chat, and team contexts

## 📋 Prerequisites
- **Agentuity Account**: Sign up at [agentuity.com](https://agentuity.com)
- **Runtime**: Bun 1.2.4+ or Node.js 18+ (Bun recommended for better performance)
- **Microsoft Teams**: Account with app upload permissions
- **Azure Account**: For Bot Service resources ([free account](https://azure.microsoft.com/free/))

## 🚀 Getting Started

### 1. Agentuity Setup

First, authenticate with Agentuity:

```bash
agentuity login
```

Clone this repository and navigate to the project:

```bash
git clone https://github.com/agentuity/teams-bot-conversational-agent
cd teams-bot-conversation
```

Import the project into Agentuity:

```bash
agentuity project import
```

This will set up your project configuration and prepare it for development.

### 2. Azure Bot Service Setup

While your agent runs on Agentuity, you need Azure resources for Teams integration.

#### Create Azure Bot Resource

1. Go to [Azure Portal](https://portal.azure.com)
2. Create an [Azure Bot resource](https://docs.microsoft.com/azure/bot-service/bot-service-quickstart-registration)
   - Choose a unique bot handle
   - Select "Use existing app registration" (create in Microsoft Entra ID first)
   - Enable the [Teams Channel](https://learn.microsoft.com/azure/bot-service/channel-connect-teams?view=azure-bot-service-4.0)
   


### 3. Configure Teams Integration in Agentuity Dashboard

First, gather your Azure Bot credentials:
- In Azure Portal, navigate to your Azure Bot resource
- Go to **Settings > Configuration** to find your App ID and generate an App Password

Now, add Teams as an IO in your Agentuity Dashboard:
1. Navigate to your project dashboard
2. Go to the **Agents** then `simple-agent` 
3. Click on the **+** icon and select **Teams**

![Add Teams Integration](assets/ag-fab.png)

4. Fill out the required fields as shown in the configuration modal with the information from Azure:

![Teams Integration Setup](assets/ag-teams-modal.png)

5. Take note of the URL at the bottom of the modal for use in the next step

#### Configure Messaging Endpoint

Back in your Azure Bot resource:
- Go to **Settings > Configuration**
- Set **Messaging endpoint** to the Agentuity endpoint URL (displayed at the bottom of the Teams integration modal) 



### 4. Teams App Manifest

Generate a unique Teams App ID:

```bash
# Linux/Mac
uuidgen

# Windows (PowerShell)
[System.Guid]::NewGuid().ToString()

# Windows (Command Prompt)
powershell -Command "[System.Guid]::NewGuid().ToString()"
```

Configure your Teams app manifest:

1. Edit `appManifest/manifest.json`:
   - Replace `${{BOT_ID}}` with your Microsoft App ID from **Azure Portal > Azure Bot Resource > Settings > Configuration**
   - Replace `${{TEAMS_APP_ID}}` with the UUID you generated above
   - Update `validDomains` with:
     - `*.agentuity.dev` - For development (remove before production)
     - `agentuity.ai` - Required for production deployments

2. Create app package:
   - Zip the contents of `appManifest/` folder (not the folder itself)
   - Upload to Teams: **Apps > Manage your apps > Upload an app**

## 5. Deployment

### Deploy to Agentuity Cloud

When ready for production:

```bash
agentuity deploy
```

Type `@TeamsConversationBot` in Teams to see all available commands.


## 🧪 Development Mode (Optional)

For testing and development, you can use Agentuity's development mode:

```bash
agentuity dev
```

This command starts development mode and provides you with a development URL for testing.

### Development Setup Steps

1. **Find your development URL**: After running `agentuity dev`, look for your development endpoint in the console output

2. **Update messaging endpoint**: 
   - Go to your Azure Bot resource
   - Update the messaging endpoint to your development URL
   - Alternatively, create a separate test bot for development

3. **Configure .env.development**:
   ```bash
   MicrosoftAppType=SingleTenant # should always be SingleTenant
   MicrosoftAppPassword=secret
   MicrosoftAppTenantId=uuid
   MicrosoftAppId=uuid 
   ```

4. **Agent endpoint**: Your agent URL will follow this pattern:
   ```
   https://dev-random-hash.agentuity.run/agent_1234
   ```
   
   The exact URL can be found in your `agentuity.yaml` configuration file under the agent name.

![Devmode CLI](assets/ag-cli-devmode.png)

Type `@TeamsConversationBot` in Teams to see all available commands. You can make live changes to your agent code and see them reflected immediately.


**Note**: Development mode provides real-time debugging capabilities through the Agentuity Console, making it ideal for testing bot interactions before production deployment. 



## 📚 Project Structure

```
├── src/
│   ├── agents/             # Agentuity agent implementations
│   │   ├── advanced-agent/
│   │   └── simple-agent/
│   ├── bots/               # Teams bot logic
│   │   └── teamsConversationBot.ts
│   └── resources/          # Adaptive card templates
├── appManifest/           # Teams app package
├── agentuity.yaml         # Agentuity configuration
├── package.json           # Dependencies
└── README.md             # This file
```

## 🤖 Simple vs Advanced Agent

This project includes two different agent implementations to demonstrate various approaches to Teams bot development:

### Simple Agent (`src/agents/simple-agent/`)
- **Purpose**: Basic AI chatbot functionality
- **Features**: Direct LLM integration using Groq's LLaMA model
- **Code Size**: ~20 lines
- **Best For**: 
  - Quick prototyping
  - Basic question-answering bots
  - Simple AI conversation flows
  - Learning agent fundamentals

### Advanced Agent (`src/agents/advanced-agent/`)
- **Purpose**: Full-featured Teams conversation bot
- **Features**: Comprehensive Teams integration with 15+ commands
  - Adaptive cards and immersive reader
  - User mentions and member management
  - AI labels, citations, and feedback buttons
  - Message reactions and edit tracking
  - Channel and team event handling
- **Code Size**: 600+ lines with robust error handling
- **Best For**:
  - Production deployments
  - Complex Teams workflows
  - Feature-rich conversation experiences
  - Enterprise-grade bots

**Quick Start**: Begin with the simple agent for basic AI chat, then switch to the advanced agent when you need Teams-specific features like adaptive cards, member management, or enterprise capabilities.

### Environment Management

```bash
# Set development variables
agentuity env set NODE_ENV development

# Manage secrets securely
agentuity env set --secret API_KEY your-secret-key

# View all environment variables
agentuity env list
```

### Creating Additional Agents

Add more agents to your project:

```bash
agentuity agent new
```

## 🛠️ Local Development Workflow

1. **Start development mode**: `agentuity dev`
2. **Configure development environment**: Set up `.env.development` with your Azure Bot credentials
3. **Update Azure messaging endpoint**: Point to your development URL
4. **Test in Teams**: Upload app package and interact with your bot
5. **Debug and iterate**: Use Agentuity Console for real-time debugging

**Note**: Development mode provides a live endpoint that works with Teams - no additional tunneling required!

## 🚀 Production Deployment

1. **Deploy to Agentuity**: `agentuity deploy`
2. **Update Azure Bot**: Point to production Agentuity URL
3. **Update Teams manifest**: Use production domain
4. **Publish Teams app**: Submit to Teams App Store or distribute privately

## 📖 Documentation & Resources

- **Agentuity SDK**: [https://agentuity.dev/SDKs/javascript](https://agentuity.dev/SDKs/javascript)
- **Bot Framework**: [https://docs.botframework.com](https://docs.botframework.com)
- **Teams Platform**: [https://learn.microsoft.com/microsoftteams/platform/](https://learn.microsoft.com/microsoftteams/platform/)
- **Azure Bot Service**: [https://docs.microsoft.com/azure/bot-service/](https://docs.microsoft.com/azure/bot-service/)

## 🆘 Troubleshooting

### Common Issues

1. **Bot not responding**: Check Azure Bot messaging endpoint and Agentuity deployment status
2. **Authentication errors**: Verify App ID, password, and tenant ID in environment variables
3. **Teams upload fails**: Ensure manifest.json has correct App ID and valid domains. **Note**: You must increment the version number in manifest.json each time you re-upload to Teams.

### Getting Help

1. **Agentuity Support**: [Discord community](https://discord.gg/agentuity)
2. **Teams Development**: [Microsoft Teams Developer Community](https://docs.microsoft.com/microsoftteams/platform/feedback)
3. **Documentation**: Check the links above for comprehensive guides

### Debug Mode

For enhanced local debugging:
1. Enable debug mode in your agent code by setting appropriate log levels
2. Use the Agentuity Console for real-time debugging during development
3. Leverage your IDE's debugger with the development server
4. Monitor bot interactions and responses in the Agentuity Dashboard
