module.exports = ({ config }) => ({ ...config, ...(process.env.GROWA_PAGES === '1' ? { experiments: { ...config.experiments, baseUrl: '/growa-agro-mobile' } } : {}) });
