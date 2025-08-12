## Convert the main entrypoint to TypeScript (index.js → index.ts)

### Scope
- Convert only `index.js` to `index.ts` with minimal disruption.
- Keep `bots/teamsConversationBot.js` in JavaScript; ensure interop.

### Steps
1) Dev deps
   - Install TypeScript + types and a fast dev runner.
   
```bash
npm i -D typescript tsx @types/node @types/restify @types/dotenv
```

2) tsconfig
   - Add `tsconfig.json` configured for Node + CommonJS, allowing JS interop so we can keep the bot in JS for now.

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "moduleResolution": "Node",
    "outDir": "dist",
    "rootDir": ".",
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "allowJs": true,
    "skipLibCheck": true,
    "strict": false
  },
  "include": ["**/*.ts", "**/*.js"],
  "exclude": ["node_modules", "dist"]
}
```

3) Rename and minimally type `index`
   - Rename `index.js` → `index.ts`.
   - Keep `require` for the bot import to avoid changing `bots/teamsConversationBot.js` yet.
   - Prefer ESM imports for platform libs, but it’s OK to keep `require` everywhere for a no-risk pass. Either is fine because of `esModuleInterop`.
   - Optional: add lightweight types for the error handler if using ESM imports.

Example (safe interop style):

```ts
// index.ts (interoperable; keeps CommonJS-style bot import)
import path from 'path';
import dotenv from 'dotenv';
import restify from 'restify';
import { CloudAdapter, ConfigurationBotFrameworkAuthentication, TurnContext } from 'botbuilder';

// Read .env
dotenv.config({ path: path.join(__dirname, '.env') });

// CommonJS export from JS file; keep require here
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { TeamsConversationBot } = require('./bots/teamsConversationBot');

const botFrameworkAuthentication = new ConfigurationBotFrameworkAuthentication(process.env);
const adapter = new CloudAdapter(botFrameworkAuthentication);

adapter.onTurnError = async (context: TurnContext, error: unknown) => {
  console.error(`\n [onTurnError] unhandled error: ${String(error)}`);
  await context.sendTraceActivity('OnTurnError Trace', String(error), 'https://www.botframework.com/schemas/error', 'TurnError');
};

const bot = new TeamsConversationBot();
const server = restify.createServer();
server.use(restify.plugins.bodyParser());
server.listen(process.env.port || process.env.PORT || 3978, () => {
  console.log(`\n${server.name} listening to ${server.url}`);
});
server.post('/api/messages', async (req, res) => {
  await adapter.process(req, res, (context) => bot.run(context));
});
```

4) Scripts
   - Add TypeScript dev/start/build without breaking existing flows.
   - Keep `esbuild` for bundling (it natively understands `.ts`). Update its entry to `index.ts`.

package.json changes:

```diff
   "main": "index.js",
   "scripts": {
-    "dev": "nodemon --inspect=9239 --signal SIGINT ./index.js",
-    "start": "node ./index.js",
-    "watch": "nodemon ./index.js",
-    "build": "node build.js",
+    "dev": "tsx watch --inspect=9239 ./index.ts",
+    "start": "node ./dist/index.js",
+    "watch": "tsx watch ./index.ts",
+    "build": "node build.js && tsc --noEmit"
   }
```

5) Update `build.js` entry
   - Switch esbuild entry to `index.ts` and keep output target the same.

```diff
-  entryPoints: ['index.js'],
+  entryPoints: ['index.ts'],
```

6) Verify
   - Local dev: `npm run dev` → hit `http://localhost:3978` via tunnel.
   - Type-check only: `npm run build` ensures types are OK (`tsc --noEmit`).
   - Production: `npm run build` then `npm start` runs `dist/index.js`.

7) Rollback plan
   - If anything breaks, temporarily switch scripts back to JS (`dev`, `start`) and investigate TS import interop. Common culprits: missing `@types/*`, missing `esModuleInterop`.

### Notes / Future work
- Consider migrating `bots/teamsConversationBot.js` next to leverage full typing and ES module imports.
- Once everything is TS, drop `allowJs` and enable `strict: true`.
- Optionally replace `build.js` with one `tsc`-only build if bundling isn’t required.

### Acceptance criteria
- `index.ts` compiles and runs locally.
- `npm run build` produces `dist/index.js` and passes type-checks.
- Existing bot behaviors are unchanged.

