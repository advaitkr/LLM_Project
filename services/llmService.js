let fetchImpl = null;

// Prefer global fetch (Node 18+). If not present, try to require node-fetch (v2).
if (typeof globalThis.fetch === 'function') {
  fetchImpl = globalThis.fetch;
} else {
  try {
    // try v2 style require (works if node-fetch@2 is installed)
    fetchImpl = require('node-fetch');
  } catch (e) {
    console.error('No fetch available. Install node-fetch@2 or use Node 18+. Error:', e && e.message);
    fetchImpl = null;
  }
}

const LLM_API_URL = process.env.LLM_API_URL;
const API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.MODEL || 'gpt-4o-mini';

async function callLLM(prompt, maxTokens = 400) {
  if (!fetchImpl) {
    throw new Error('fetch is not available. Install node-fetch@2 or run on Node 18+');
  }

  const payload = {
    model: MODEL,
    messages: [{ role: 'user', content: prompt }],
    max_tokens: maxTokens
  };

  const r = await fetchImpl(LLM_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + API_KEY
    },
    body: JSON.stringify(payload)
  });

  const text = await r.text();
  let json;
  try { json = JSON.parse(text); } catch (e) { json = null; }

  if (!r.ok) {
    return { error: 'LLM provider returned error', status: r.status, bodyText: text };
  }

  let assistantText = '';
  if (json && json.choices && json.choices.length > 0) {
    assistantText = json.choices.map(function(c){ return (c.message && c.message.content) || c.text || ''; }).join('\\n').trim();
  } else if (json && json.output) {
    assistantText = JSON.stringify(json.output);
  } else {
    assistantText = json ? JSON.stringify(json) : text;
  }

  return { reply: assistantText, raw: json || text };
}

module.exports = { callLLM };
