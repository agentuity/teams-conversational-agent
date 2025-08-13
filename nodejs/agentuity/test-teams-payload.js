// Test Teams payload structure
console.log('🧪 Testing Teams Payload Structure\n');

// This is what a proper Teams message activity should look like
const properTeamsActivity = {
    type: 'message',
    id: 'test-message-id',
    timestamp: new Date().toISOString(),
    serviceUrl: 'https://smba.trafficmanager.net/amer/',
    channelId: 'msteams',
    from: {
        id: 'user-id-1',
        name: 'Test User',
        aadObjectId: 'aad-object-id-1',
        userPrincipalName: 'test@example.com'
    },
    conversation: {
        id: 'conversation-id-1',
        conversationType: 'personal',
        tenantId: 'tenant-id-1'
    },
    recipient: {
        id: 'bot-id-1',
        name: 'Test Bot',
        aadObjectId: 'bot-aad-object-id-1'
    },
    text: 'hello',
    channelData: {
        teamsChannelId: '19:test-channel-id',
        teamsTeamId: 'test-team-id',
        tenant: {
            id: 'tenant-id-1'
        }
    }
};

console.log('Proper Teams Activity Structure:');
console.log(JSON.stringify(properTeamsActivity, null, 2));

console.log('\n✅ Test complete - compare this with your actual payload'); 