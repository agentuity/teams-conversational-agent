// Test Agentuity logging
console.log('🧪 Testing Agentuity Logging\n');

// Set some environment variables that might enable logging
process.env.DEBUG = '*';
process.env.NODE_DEBUG = '*';
process.env.AGENTUITY_DEBUG = 'true';
process.env.AGENTUITY_LOG_LEVEL = 'debug';

// Mock the Agentuity context
const mockAgentuityCtx = {
    logger: {
        debug: (...args) => console.log('[DEBUG]', ...args),
        info: (...args) => console.log('[INFO]', ...args),
        warn: (...args) => console.log('[WARN]', ...args),
        error: (...args) => console.log('[ERROR]', ...args)
    }
};

console.log('Testing mock logger:');
mockAgentuityCtx.logger.debug('debug message');
mockAgentuityCtx.logger.info('info message');
mockAgentuityCtx.logger.warn('warn message');
mockAgentuityCtx.logger.error('error message');

console.log('\n✅ Mock logger test complete');
