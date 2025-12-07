const llmService = require('../services/llmService');

exports.handleChat = async (req, res, next) => {
  try {
    const { prompt, maxTokens } = req.body;
    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid prompt' });
    }

    const response = await llmService.callLLM(prompt, maxTokens);
    return res.json(response);
  } catch (err) {
    // verbose logging for debugging
    console.error('Controller caught error:', err && (err.stack || err));
    return res.status(500).json({ error: 'Internal Server Error', detail: err && err.message ? err.message : String(err) });
  }
};
