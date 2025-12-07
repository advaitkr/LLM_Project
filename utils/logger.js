const info = (...args) => console.log('[info]', ...args);
const error = (...args) => console.error('[error]', ...args);

module.exports = { info, error };
