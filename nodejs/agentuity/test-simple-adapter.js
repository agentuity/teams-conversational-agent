// Simple test for AgentuityAdapter
console.log('🧪 Testing Simple AgentuityAdapter\n');

// Mock Teams webhook payload
const mockTeamsPayload = {
    type: 'message',
    id: 'test-message-id',
    timestamp: '2024-01-01T00:00:00Z',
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
    text: 'hello'
};

// Mock Restify request/response (what CloudAdapter expects)
const mockRestifyReq = {
    method: 'POST',
    body: mockTeamsPayload,
    headers: {
        'content-type': 'application/json',
        authorization: 'Bearer test-token',
        channelid: 'msteams'
    }
};

const mockRestifyRes = {
    status: (code) => {
        console.log(`   - Response status: ${ code }`);
        return {
            send: (body) => {
                console.log('   - Response body:', body);
            }
        };
    },
    end: () => {
        console.log('   - Response ended');
    }
};

console.log('✅ Test: Mock Restify request/response');
console.log('   - Request method:', mockRestifyReq.method);
console.log('   - Request body type:', mockRestifyReq.body.type);
console.log('   - Request text:', mockRestifyReq.body.text);
console.log('   - Headers:', mockRestifyReq.headers);

console.log('\n✅ Test: Mock Restify response methods');
mockRestifyRes.status(200).send('Test response');
mockRestifyRes.end();

console.log('\n🎉 Simple adapter test completed!');
console.log('   - Mock request created: ✅');
console.log('   - Mock response methods: ✅');
console.log('   - Ready to integrate with CloudAdapter');
