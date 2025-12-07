# cloudify-llm

Simple LLM proxy server.

## Run locally

1. Copy `.env` with your keys:
\`\`\`
PORT=3000
OPENAI_API_KEY=sk-...
LLM_API_URL=https://api.openai.com/v1/chat/completions
MODEL=gpt-4o-mini
\`\`\`

2. Install & run:
\`\`\`
npm install
npm run dev   # uses nodemon
\`\`\`

3. Request:
\`\`\`
curl -X POST http://localhost:3000/chat \\
  -H "Content-Type: application/json" \\
  -d '{"prompt":"Explain REST vs GraphQL in two sentences."}'
\`\`\`
